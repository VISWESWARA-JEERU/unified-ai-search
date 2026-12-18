import { buildDemoResponse } from '../data/mockData'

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
export function createSearchRequest(query, agents, sources) {
  return {
    query,
    agents: [...agents],
    sources: [...sources],
  }
}

/**
 * Placeholder for the future FastAPI search call.
 * Resolves with demonstration content. No model provider is selected here.
 */
export async function runSearch(request) {
  await new Promise((resolve) => {
    setTimeout(resolve, DEMO_DELAY_MS)
  })

  return {
    request,
    result: buildDemoResponse(request.query, request.agents, request.sources),
  }
}
