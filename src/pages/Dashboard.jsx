import { ArrowRight } from 'lucide-react'
import { Link, useOutletContext } from 'react-router-dom'
import { ACTIVITY } from '../data/mockData'
import { historyGroup } from '../utils/format'

export default function Dashboard() {
  const { searchCount, integrations, conversations, startNewSearch, openConversation } =
    useOutletContext()
  const connected = integrations.filter((item) => item.connected).length
  const maxActivity = Math.max(...ACTIVITY.map((item) => item.count))
  const recent = conversations.slice(0, 5)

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

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <article className="rounded-[14px] border border-slate-200 bg-white px-4 py-4">
            <p className="text-sm text-slate-500">Total searches</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{searchCount}</p>
            <p className="mt-1 text-xs text-slate-400">Includes earlier workspace activity</p>
          </article>
          <article className="rounded-[14px] border border-slate-200 bg-white px-4 py-4">
            <p className="text-sm text-slate-500">Connected integrations</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              {connected}
              <span className="ml-1 text-lg font-medium text-slate-400">/ {integrations.length}</span>
            </p>
            <p className="mt-1 text-xs text-slate-400">Sources available to a new search</p>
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
                  <span className="truncate text-sm text-slate-800">{item.title}</span>
                  <span className="shrink-0 text-xs text-slate-400">{historyGroup(item.updatedAt)}</span>
                </button>
              ))}
              {recent.length === 0 && (
                <p className="py-6 text-sm text-slate-500">No conversations yet.</p>
              )}
            </div>
          </section>

          <section className="rounded-[14px] border border-slate-200 bg-white p-4 lg:col-span-2">
            <h3 className="text-sm font-semibold text-slate-900">Search activity</h3>
            <p className="mt-1 text-xs text-slate-400">Sample counts for this week</p>
            <div className="mt-4 space-y-3">
              {ACTIVITY.map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="w-8 text-xs text-slate-500">{item.label}</span>
                  <div className="h-1.5 flex-1 rounded-full bg-slate-100">
                    <div
                      className="h-1.5 rounded-full bg-[#2563EB]"
                      style={{ width: `${(item.count / maxActivity) * 100}%` }}
                    />
                  </div>
                  <span className="w-4 text-right text-xs text-slate-600 tabular-nums">{item.count}</span>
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
