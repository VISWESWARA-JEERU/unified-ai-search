import { FileText, GitCompare, Globe, Mail, Sparkles } from 'lucide-react'
import ChatInput from './ChatInput'
import AgentSelector from './AgentSelector'

const ICONS = {
  file: FileText,
  mail: Mail,
  globe: Globe,
  compare: GitCompare,
}

export default function WelcomeScreen({
  prompts,
  value,
  onChange,
  onSubmit,
  onPrompt,
  selectedAgent,
  onSelectAgent,
}) {
  const visiblePrompts = selectedAgent
    ? prompts.filter((prompt) => prompt.agent === selectedAgent)
    : prompts
  const placeholder =
    selectedAgent === 'internal'
      ? 'Ask about company data, clients, emails, documents...'
      : selectedAgent === 'external'
        ? 'Ask about industry trends, public information, research...'
        : 'Choose an agent, then enter your search...'

  return (
    <div className="flex h-full justify-center overflow-y-auto px-4 py-8 sm:px-6">
      <div className="flex w-full max-w-[760px] flex-col justify-center">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#2563EB] text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <h2 className="text-[26px] font-semibold tracking-tight text-slate-900 sm:text-[32px]">
            What would you like to search today?
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500 sm:text-[15px]">
            Ask questions across your company information and public sources.
          </p>
        </div>

        <div className="space-y-4">
          <AgentSelector selectedAgent={selectedAgent} onSelect={onSelectAgent} />
          {selectedAgent && (
            <p className="text-xs font-medium text-slate-500">
              Searching with <span className="text-slate-800">{selectedAgent === 'internal' ? 'Internal Agent' : 'External Agent'}</span>
            </p>
          )}
          <ChatInput
            value={value}
            onChange={onChange}
            onSubmit={onSubmit}
            placeholder={placeholder}
            disabled={!selectedAgent}
            agentLabel={selectedAgent === 'internal' ? 'Internal Agent' : selectedAgent === 'external' ? 'External Agent' : 'Select agent'}
          />
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {visiblePrompts.map((prompt) => {
            const Icon = ICONS[prompt.icon] || FileText
            return (
              <button
                key={prompt.id}
                type="button"
                onClick={() => onPrompt(prompt.text)}
                className="flex items-start gap-3 rounded-[12px] border border-slate-200 bg-white px-3.5 py-3 text-left transition-colors hover:border-blue-200 hover:bg-blue-50/50"
              >
                <span className="mt-0.5 text-slate-400">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-sm leading-5 text-slate-700">{prompt.text}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
