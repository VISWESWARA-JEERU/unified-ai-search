import { buildDemoResponse } from '../data/mockData'
import { isDemoMode } from './apiClient'
import { submitSearch } from './searchService'

const DEMO_DELAY_MS = 1600

/**
 * Shape the body the search orchestrator is expected to accept.
 * The contract is not final. The UI only depends on this placeholder.
 *
 * {
 *   query: string,
 *   agents: string[],
 *   sources: string[]
 * }
 */
export function createSearchRequest(query, agents, sources, conversationId = null) {
  const agent = Array.isArray(agents) ? agents[0] : agents
  const agentIds = Array.isArray(agents) ? [...agents] : [agents]
  return {
    query,
    agent,
    agents: agentIds,
    sources: [...sources],
    conversation_id: conversationId,
  }
}

/**
 * Placeholder for the future FastAPI search call.
 * Resolves with demonstration content. No model provider is selected here.
 */
export async function runSearch(request) {
  if (!isDemoMode()) {
    const response = await submitSearch(request)
    if (!response) return { request, result: null }
    return { request, result: response.result || response }
  }

  await new Promise((resolve) => {
    setTimeout(resolve, DEMO_DELAY_MS)
  })

  return {
    request,
    result: buildDemoResponse(request.query, request.agents, request.sources),
  }
}
