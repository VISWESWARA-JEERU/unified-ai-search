import { apiRequest } from './apiClient'

export async function submitSearch(request) {
  return apiRequest('/search', {
    method: 'POST',
    body: JSON.stringify(request),
  })
}

export async function submitFollowUp(conversationId, request) {
  return submitSearch({
    ...request,
    conversation_id: conversationId,
  })
}
