import { useEffect, useRef, useState } from 'react'
import {
  BASE_SEARCH_COUNT,
  INITIAL_CONVERSATIONS,
  INTEGRATIONS,
  defaultSourcesForAgent,
  detectRouting,
} from '../data/mockData'
import { createSearchRequest, runSearch } from '../services/api'

function uid(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}

export function useWorkspace() {
  const [integrations, setIntegrations] = useState(INTEGRATIONS)
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS)
  const [activeId, setActiveId] = useState(null)
  const [searchCount, setSearchCount] = useState(BASE_SEARCH_COUNT)
  const [session, setSession] = useState({ mode: 'new', id: null, nonce: 0 })

  const [phase, setPhase] = useState('welcome')
  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState([])
  const [routing, setRouting] = useState(null)
  const [detected, setDetected] = useState(null)
  const [error, setError] = useState('')

  const messagesRef = useRef([])
  const requestToken = useRef(0)
  const conversationIdRef = useRef(null)
  const titleRef = useRef('')
  const conversationsRef = useRef(conversations)
  conversationsRef.current = conversations

  function setThread(next) {
    messagesRef.current = next
    setMessages(next)
  }

  useEffect(() => {
    requestToken.current += 1
    setError('')
    setDraft('')

    if (session.mode === 'open') {
      const convo = conversationsRef.current.find((item) => item.id === session.id)
      if (!convo) return
      conversationIdRef.current = convo.id
      titleRef.current = convo.title
      setThread(convo.messages)
      setRouting({ query: convo.title, agents: convo.agents, sources: convo.sources })
      setDetected({ agents: convo.agents, sources: convo.sources })
      setPhase('ready')
      return
    }

    conversationIdRef.current = null
    titleRef.current = ''
    setThread([])
    setRouting(null)
    setDetected(null)
    setPhase('welcome')
  }, [session])

  useEffect(() => {
    setRouting((current) => {
      if (!current) return current
      const available = new Set(
        integrations.filter((item) => item.connected).map((item) => item.id),
      )
      const sources = current.sources.filter((id) => available.has(id))
      if (sources.length === current.sources.length) return current
      return { ...current, sources }
    })
  }, [integrations])

  function startNewSearch() {
    setActiveId(null)
    setSession((current) => ({ mode: 'new', id: null, nonce: current.nonce + 1 }))
  }

  function openConversation(id) {
    setActiveId(id)
    setSession((current) => ({ mode: 'open', id, nonce: current.nonce + 1 }))
  }

  function saveConversation(record) {
    setConversations((prev) => [record, ...prev.filter((item) => item.id !== record.id)])
    setActiveId(record.id)
  }

  function setIntegrationConnected(id, connected) {
    setIntegrations((prev) =>
      prev.map((item) => (item.id === id ? { ...item, connected } : item)),
    )
  }

  function submitQuery(text) {
    const query = text.trim()
    if (!query || phase === 'searching') return
    const nextDetected = detectRouting(query, integrations)
    if (!titleRef.current) titleRef.current = query
    setThread([...messagesRef.current, { id: uid('user'), role: 'user', content: query }])
    setRouting({ query, ...nextDetected })
    setDetected(nextDetected)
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
    setPhase('welcome')
  }

  function toggleAgent(agentId) {
    setRouting((current) => {
      if (!current) return current
      const selected = current.agents.includes(agentId)
      const agents = selected
        ? current.agents.filter((id) => id !== agentId)
        : [...current.agents, agentId]
      const owned = new Set(
        integrations.filter((item) => item.group === agentId).map((item) => item.id),
      )
      const sources = selected
        ? current.sources.filter((id) => !owned.has(id))
        : [
            ...new Set([
              ...current.sources,
              ...defaultSourcesForAgent(agentId, current.query, integrations),
            ]),
          ]
      return { ...current, agents, sources }
    })
  }

  function toggleSource(sourceId) {
    setRouting((current) => {
      if (!current) return current
      const sources = current.sources.includes(sourceId)
        ? current.sources.filter((id) => id !== sourceId)
        : [...current.sources, sourceId]
      return { ...current, sources }
    })
  }

  function resetRouting() {
    if (!routing) return
    const next = detectRouting(routing.query, integrations)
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
      const request = createSearchRequest(query, agents, sources)
      const { result } = await runSearch(request)
      if (token !== requestToken.current) return

      const next = withLoading.map((message) =>
        message.id === loadingId
          ? { ...message, status: 'complete', response: result }
          : message,
      )
      setThread(next)
      setPhase('ready')
      setRouting({ query, agents, sources })

      const id = conversationIdRef.current || uid('convo')
      conversationIdRef.current = id
      saveConversation({
        id,
        title: titleRef.current || query,
        updatedAt: Date.now(),
        agents,
        sources,
        messages: next,
      })
      setSearchCount((count) => count + 1)
    } catch {
      if (token !== requestToken.current) return
      setThread(thread)
      setPhase(thread.some((message) => message.role === 'assistant') ? 'ready' : 'routing')
      setError('The sample search could not be completed.')
    }
  }

  function confirmSearch() {
    if (!routing || phase === 'searching') return
    if (routing.agents.length === 0 || routing.sources.length === 0) return
    execute(routing.query, routing.agents, routing.sources, messagesRef.current)
  }

  function submitFollowUp() {
    const query = draft.trim()
    if (!query || phase === 'searching' || !routing) return
    const user = { id: uid('user'), role: 'user', content: query }
    const thread = [...messagesRef.current, user]
    setThread(thread)
    setDraft('')
    execute(query, routing.agents, routing.sources, thread)
  }

  return {
    integrations,
    conversations,
    activeId,
    searchCount,
    session,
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
    submitQuery,
    editQuestion,
    toggleAgent,
    toggleSource,
    resetRouting,
    confirmSearch,
    submitFollowUp,
  }
}
