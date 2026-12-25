import { useRef, useState } from 'react'
import {
  BASE_SEARCH_COUNT,
  INITIAL_CONVERSATIONS,
  INTEGRATIONS,
  defaultSourcesForAgent,
} from '../data/mockData'
import { createSearchRequest, runSearch } from '../services/api'
import { isIntegrationAvailable } from '../utils/integrationStatus'

function uid(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}

function normalizeConversationAgent(conversation) {
  const agents = Array.isArray(conversation?.agents) ? conversation.agents : []
  if (agents.includes('internal')) return 'internal'
  if (agents.includes('external')) return 'external'
  return null
}

function historicalAgents(conversation) {
  return Array.isArray(conversation?.agents) ? [...conversation.agents] : []
}

function historicalSources(conversation) {
  return Array.isArray(conversation?.sources) ? [...conversation.sources] : []
}

function conversationProvenance(conversation) {
  if (!conversation) return null
  const agents = Array.isArray(conversation.historicalAgents)
    ? [...conversation.historicalAgents]
    : conversation.legacy
      ? historicalAgents(conversation)
      : null
  const sources = Array.isArray(conversation.historicalSources)
    ? [...conversation.historicalSources]
    : conversation.legacy
      ? historicalSources(conversation)
      : null
  return agents && sources ? { agents, sources } : null
}

export function useWorkspace() {
  const [integrations, setIntegrations] = useState(INTEGRATIONS)
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS)
  const [activeId, setActiveId] = useState(null)
  const [searchCount, setSearchCount] = useState(BASE_SEARCH_COUNT)

  const [phase, setPhase] = useState('welcome')
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState([])
  const [routing, setRouting] = useState(null)
  const [detected, setDetected] = useState(null)
  const [selectedAgent, setSelectedAgent] = useState(null)
  const [error, setError] = useState('')

  const messagesRef = useRef([])
  const requestToken = useRef(0)
  const conversationIdRef = useRef(null)
  const titleRef = useRef('')

  function setThread(next) {
    messagesRef.current = next
    setMessages(next)
  }

  function startNewSearch() {
    requestToken.current += 1
    setActiveId(null)
    setSelectedAgent(null)
    setError('')
    setDraft('')
    conversationIdRef.current = null
    titleRef.current = ''
    setThread([])
    setRouting(null)
    setDetected(null)
    setPhase('welcome')
  }

  function openConversation(id) {
    requestToken.current += 1
    setActiveId(id)
    setError('')
    setDraft('')
    const convo = conversations.find((item) => item.id === id)
    if (!convo) return
    const agentId = normalizeConversationAgent(convo)
    const legacyAgents = historicalAgents(convo)
    const legacySources = historicalSources(convo)
    const provenance = conversationProvenance(convo)
    const isLegacy = Boolean(convo.legacy || provenance)
    const retainedAgents = provenance?.agents || legacyAgents
    const retainedSources = provenance?.sources || legacySources
    const allowedSourceIds = new Set(
      integrations
        .filter((item) => isIntegrationAvailable(item) && item.group === agentId)
        .map((item) => item.id),
    )
    const sources = retainedSources.filter((id) => allowedSourceIds.has(id))
    conversationIdRef.current = convo.id
    titleRef.current = convo.title
    setThread(
      (Array.isArray(convo.messages) ? convo.messages : []).map((message) => {
        if (message.role !== 'assistant') return message
        if (message.legacy || message.historicalAgents || message.historicalSources) {
          return {
            ...message,
            legacy: isLegacy,
            historicalAgents: retainedAgents,
            historicalSources: retainedSources,
          }
        }
        return message
      }),
    )
    setRouting({
      query: convo.title,
      agents: agentId ? [agentId] : [],
      sources,
      legacy: isLegacy,
      historicalAgents: retainedAgents,
      historicalSources: retainedSources,
    })
    setDetected({
      agents: agentId ? [agentId] : [],
      sources,
      legacy: isLegacy,
      historicalAgents: retainedAgents,
      historicalSources: retainedSources,
    })
    setSelectedAgent(agentId)
    setPhase('ready')
  }

  function selectAgent(agentId) {
    if (!['internal', 'external'].includes(agentId)) return
    setSelectedAgent(agentId)
  }

  function saveConversation(record) {
    setConversations((prev) => [record, ...prev.filter((item) => item.id !== record.id)])
    setActiveId(record.id)
  }

  function setIntegrationConnected(id, connected) {
    setIntegrations((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              connected,
              status: connected ? 'demo_connected' : 'disconnected',
            }
          : item,
      ),
    )
    setRouting((current) => {
      if (!current) return current
      const agentId = current.agents[0]
      const available = new Set(
        integrations
          .map((item) => item.id === id
            ? {
                ...item,
                connected,
                status: connected ? 'demo_connected' : 'disconnected',
              }
            : item)
          .filter((item) => item.group === agentId)
          .filter((item) => isIntegrationAvailable(item))
          .map((item) => item.id),
      )
      const sources = current.sources.filter((sourceId) => available.has(sourceId))
      return { ...current, sources }
    })
  }

  function submitQuery(text) {
    const query = text.trim()
    if (!query || !selectedAgent || phase === 'searching') return
    const eligibleSources = defaultSourcesForAgent(selectedAgent, query, integrations)
    const nextRouting = {
      agents: [selectedAgent],
      sources: eligibleSources,
    }
    if (!titleRef.current) titleRef.current = query
    setThread([...messagesRef.current, { id: uid('user'), role: 'user', content: query }])
    setRouting({ query, ...nextRouting })
    setDetected(nextRouting)
    setPhase('routing')
    setDraft('')
    setError('')
  }

  function editQuestion() {
    const query = routing?.query || ''
    conversationIdRef.current = null
    titleRef.current = ''
    setActiveId(null)
    setDraft(query)
    setThread([])
    setRouting(null)
    setDetected(null)
    setSelectedAgent(null)
    setPhase('welcome')
  }

  function toggleSource(sourceId) {
    setRouting((current) => {
      if (!current) return current
      const source = integrations.find((item) => item.id === sourceId)
      if (!isIntegrationAvailable(source)) return current
      if (!current.agents.includes(source.group)) return current
      const sources = current.sources.includes(sourceId)
        ? current.sources.filter((id) => id !== sourceId)
        : [...current.sources, sourceId]
      return { ...current, sources }
    })
  }

  function resetRouting() {
    if (!routing) return
    const agentId = selectedAgent || routing.agents[0]
    if (!agentId) return
    const next = {
      agents: [agentId],
      sources: defaultSourcesForAgent(agentId, routing.query, integrations),
    }
    setDetected(next)
    setRouting({ query: routing.query, ...next })
  }

  async function execute(query, agents, sources, thread) {
    const token = ++requestToken.current
    const loadingId = uid('assistant')
    const withLoading = [
      ...thread,
      { id: loadingId, role: 'assistant', status: 'loading', agents, sources },
    ]
    setThread(withLoading)
    setPhase('searching')
    setError('')

    try {
      const request = createSearchRequest(
        query,
        agents,
        sources,
        conversationIdRef.current,
      )
      const { result } = await runSearch(request)
      if (token !== requestToken.current) return

      const next = withLoading.map((message) =>
        message.id === loadingId
          ? { ...message, status: 'complete', response: result }
          : message,
      )
      setThread(next)
      setPhase('ready')
      setRouting((current) => ({
        ...(current || {}),
        query,
        agents,
        sources,
      }))

      const id = conversationIdRef.current || uid('convo')
      conversationIdRef.current = id
      const existing = conversations.find((conversation) => conversation.id === id)
      const existingProvenance = conversationProvenance(existing)
      const isLegacyConversation = Boolean(existing?.legacy || existingProvenance)
      const originalAgents = existingProvenance?.agents || (isLegacyConversation ? historicalAgents(existing) : undefined)
      const originalSources = existingProvenance?.sources || (isLegacyConversation ? historicalSources(existing) : undefined)
      saveConversation({
        id,
        title: titleRef.current || query,
        updatedAt: Date.now(),
        agents,
        sources,
        messages: next,
        legacy: isLegacyConversation,
        historicalAgents: isLegacyConversation ? originalAgents : undefined,
        historicalSources: isLegacyConversation ? originalSources : undefined,
      })
      setSearchCount((count) => count + 1)
    } catch (error) {
      if (token !== requestToken.current) return
      setThread(thread)
      setPhase(thread.some((message) => message.role === 'assistant') ? 'ready' : 'routing')
      setError(error instanceof Error ? error.message : 'The search could not be completed.')
    }
  }

  function confirmSearch() {
    if (!routing || phase === 'searching') return
    const agentId = selectedAgent
    if (!agentId) {
      setError('Select an agent before confirming the search.')
      return
    }
    const agentIds = [agentId]
    const allowedSourceIds = new Set(
      integrations
        .filter((item) => isIntegrationAvailable(item) && item.group === agentIds[0])
        .map((item) => item.id),
    )
    const sourceIds = routing.sources.filter((id) => allowedSourceIds.has(id))
    if (sourceIds.length === 0) {
      setError('Select at least one connected source for this agent.')
      return
    }
    execute(routing.query, agentIds, sourceIds, messagesRef.current)
  }

  function submitFollowUp() {
    const query = draft.trim()
    if (!query || phase === 'searching' || !routing) return
    const agentId = selectedAgent || routing.agents[0]
    if (!['internal', 'external'].includes(agentId)) {
      setError('Select an agent before submitting a follow-up.')
      return
    }
    const allowedSourceIds = new Set(
      integrations
        .filter((item) => isIntegrationAvailable(item) && item.group === agentId)
        .map((item) => item.id),
    )
    const sourceIds = routing.sources.filter((id) => allowedSourceIds.has(id))
    if (sourceIds.length === 0) {
      setError('No connected sources are available for this agent.')
      return
    }
    const user = { id: uid('user'), role: 'user', content: query }
    const thread = [...messagesRef.current, user]
    setThread(thread)
    setDraft('')
    const agentIds = [agentId]
    execute(query, agentIds, sourceIds, thread)
  }

  return {
    integrations,
    conversations,
    activeId,
    searchCount,
    phase,
    draft,
    setDraft,
    messages,
    routing,
    detected,
    error,
    startNewSearch,
    openConversation,
    setIntegrationConnected,
    selectAgent,
    selectedAgent,
    submitQuery,
    editQuestion,
    toggleSource,
    resetRouting,
    confirmSearch,
    submitFollowUp,
  }
}
