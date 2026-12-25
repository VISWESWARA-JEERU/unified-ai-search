import { ArrowRight } from 'lucide-react'
import { Link, useOutletContext } from 'react-router-dom'
import { historyGroup } from '../utils/format'
import { isIntegrationAvailable } from '../utils/integrationStatus'

function conversationAgentLabel(conversation) {
  const agents = Array.isArray(conversation?.historicalAgents)
    ? conversation.historicalAgents
    : Array.isArray(conversation?.agents)
      ? conversation.agents
      : []
  if (
    conversation?.legacy
    || (agents.includes('internal') && agents.includes('external'))
  ) {
    return 'Legacy: Internal + External'
  }
  if (agents.includes('internal')) return 'Internal Agent'
  if (agents.includes('external')) return 'External Agent'
  return 'Agent unavailable'
}

function conversationStatus(conversation) {
  const messages = Array.isArray(conversation?.messages) ? conversation.messages : []
  if (messages.some((message) => message.status === 'loading')) return 'Searching'
  if (messages.some((message) => message.status === 'failed' || message.status === 'error')) return 'Failed'
  if (messages.some((message) => message.role === 'assistant' && message.status === 'complete')) {
    return 'Completed'
  }
  if (messages.some((message) => message.role === 'assistant')) return 'In progress'
  return 'Not started'
}

export default function Dashboard() {
  const { integrations, conversations, startNewSearch, openConversation } =
    useOutletContext()
  const connected = integrations.filter(isIntegrationAvailable).length
  const recent = conversations.slice(0, 5)
  const internalCount = conversations.filter((item) => item.agents?.includes('internal')).length
  const externalCount = conversations.filter((item) => item.agents?.includes('external')).length
  const completedCount = conversations.reduce(
    (count, item) =>
      count +
      (item.messages || []).filter(
        (message) => message.role === 'assistant' && message.status === 'complete',
      ).length,
    0,
  )

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Welcome back</h2>
            <p className="mt-1 text-sm text-slate-500">
              Start a search or return to a recent conversation.
            </p>
          </div>
          <button
            type="button"
            onClick={startNewSearch}
            className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            Start New Search
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <article className="rounded-[14px] border border-slate-200 bg-white px-4 py-4">
            <p className="text-sm text-slate-500">Total conversations</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{conversations.length}</p>
            <p className="mt-1 text-xs text-slate-400">Conversations with search history</p>
          </article>
          <article className="rounded-[14px] border border-slate-200 bg-white px-4 py-4">
            <p className="text-sm text-slate-500">Completed searches</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{completedCount}</p>
            <p className="mt-1 text-xs text-slate-400">Completed assistant responses</p>
          </article>
          <article className="rounded-[14px] border border-slate-200 bg-white px-4 py-4">
            <p className="text-sm text-slate-500">Available integrations</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              {connected}
              <span className="ml-1 text-lg font-medium text-slate-400">/ {integrations.length}</span>
            </p>
            <p className="mt-1 text-xs text-slate-400">Demo or backend-confirmed sources available</p>
          </article>
        </div>

        <div className="mt-6 grid gap-3 lg:grid-cols-5">
          <section className="rounded-[14px] border border-slate-200 bg-white p-4 lg:col-span-3">
            <h3 className="text-sm font-semibold text-slate-900">Recent search conversations</h3>
            <div className="mt-3 divide-y divide-slate-100">
              {recent.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openConversation(item.id)}
                  className="flex w-full items-center justify-between gap-3 py-3 text-left"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm text-slate-800">{item.title}</span>
                    <span className="mt-1 block text-xs text-slate-400">
                      {conversationAgentLabel(item)} · {conversationStatus(item)}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs text-slate-400">{historyGroup(item.updatedAt)}</span>
                </button>
              ))}
              {recent.length === 0 && (
                <p className="py-6 text-sm text-slate-500">No conversations yet.</p>
              )}
            </div>
          </section>

          <section className="rounded-[14px] border border-slate-200 bg-white p-4 lg:col-span-2">
            <h3 className="text-sm font-semibold text-slate-900">Agent usage</h3>
            <p className="mt-1 text-xs text-slate-400">Derived from workspace conversations</p>
            <div className="mt-4 space-y-4">
              {[
                { label: 'Internal Agent', count: internalCount, color: 'bg-[#2563EB]' },
                { label: 'External Agent', count: externalCount, color: 'bg-slate-700' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="text-slate-600">{item.label}</span>
                    <span className="font-medium text-slate-900 tabular-nums">{item.count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${conversations.length ? (item.count / conversations.length) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Link
            to="/"
            className="rounded-[14px] border border-slate-200 bg-white p-4 hover:border-blue-200"
          >
            <p className="text-sm font-semibold text-slate-900">AI Search</p>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              Ask across company information and public sources.
            </p>
          </Link>
          <Link
            to="/sources"
            className="rounded-[14px] border border-slate-200 bg-white p-4 hover:border-blue-200"
          >
            <p className="text-sm font-semibold text-slate-900">Connected Sources</p>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              Review which systems the workspace can search.
            </p>
          </Link>
        </div>
      </div>
    </div>
  )
}
