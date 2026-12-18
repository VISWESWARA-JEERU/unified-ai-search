import { useEffect, useState } from 'react'
import { Loader2, Sparkles } from 'lucide-react'
import AIResponse from '../results/AIResponse'
import RoutingPreview from './RoutingPreview'
import { agentById } from '../../data/mockData'

function sourceLabel(ids, integrations) {
  return ids
    .map((id) => integrations.find((item) => item.id === id)?.name)
    .filter(Boolean)
    .join(' · ')
}

function SearchProgress({ label }) {
  const [step, setStep] = useState(0)
  const steps = ['Confirming agents and sources', label, 'Preparing the sample answer']

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStep((current) => Math.min(current + 1, 2))
    }, 650)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="rounded-[14px] border border-slate-200 bg-white px-4 py-3">
      <div className="flex items-center gap-3">
        <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#2563EB]" />
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-800">{steps[step]}</p>
          <p className="text-xs text-slate-500">Demonstration search</p>
        </div>
      </div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-slate-100">
        <div className="search-progress h-full w-1/3 rounded-full bg-[#2563EB]" />
      </div>
    </div>
  )
}

function RouteStatus({ agents, sources, integrations }) {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2">
      {agents.map((id) => (
        <span
          key={id}
          className="rounded-full bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600"
        >
          {agentById(id)?.name || id}
        </span>
      ))}
      <span className="text-xs leading-5 text-slate-500">{sourceLabel(sources, integrations)}</span>
    </div>
  )
}

export default function ConversationView({
  messages,
  phase,
  routing,
  detected,
  integrations,
  error,
  onToggleAgent,
  onToggleSource,
  onConfirm,
  onReset,
  onEditQuestion,
  bottomRef,
}) {
  return (
    <div className="mx-auto flex w-full max-w-[760px] flex-col gap-6 px-4 py-8">
      {messages.map((message) => {
        if (message.role === 'user') {
          return (
            <div key={message.id} className="flex justify-end">
              <div className="max-w-[85%] rounded-[16px] rounded-br-md bg-slate-100 px-4 py-2.5 text-[15px] leading-6 whitespace-pre-wrap text-slate-800">
                {message.content}
              </div>
            </div>
          )
        }

        return (
          <div key={message.id} className="flex items-start gap-3">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0 flex-1">
              {message.status === 'loading' ? (
                <SearchProgress
                  label={
                    message.sources.length
                      ? `Searching ${sourceLabel(message.sources, integrations)}`
                      : 'Searching confirmed sources'
                  }
                />
              ) : (
                <>
                  <RouteStatus
                    agents={message.agents}
                    sources={message.sources}
                    integrations={integrations}
                  />
                  <AIResponse response={message.response} />
                </>
              )}
            </div>
          </div>
        )
      })}

      {phase === 'routing' && routing && detected && (
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <div className="min-w-0 flex-1">
            <RoutingPreview
              routing={routing}
              detected={detected}
              integrations={integrations}
              onToggleAgent={onToggleAgent}
              onToggleSource={onToggleSource}
              onConfirm={onConfirm}
              onReset={onReset}
              onEditQuestion={onEditQuestion}
              confirming={false}
            />
          </div>
        </div>
      )}

      {error && (
        <p className="rounded-[12px] border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}
      <div ref={bottomRef} />
    </div>
  )
}
