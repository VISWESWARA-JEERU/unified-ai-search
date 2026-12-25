import { useEffect, useRef } from 'react'
import { useOutletContext } from 'react-router-dom'
import ConversationView from '../components/search/ConversationView'
import WelcomeScreen from '../components/search/WelcomeScreen'
import FollowUpInput from '../components/results/FollowUpInput'
import { PROMPTS } from '../data/mockData'

export default function SearchWorkspace() {
  const workspace = useOutletContext()
  const bottomRef = useRef(null)
  const {
    phase,
    draft,
    setDraft,
    messages,
    routing,
    detected,
    integrations,
    error,
    submitQuery,
    editQuestion,
    toggleSource,
    resetRouting,
    confirmSearch,
    submitFollowUp,
    selectedAgent,
    selectAgent,
  } = workspace

  useEffect(() => {
    if (phase === 'welcome') return
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [phase, messages])

  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto">
        {phase === 'welcome' ? (
          <WelcomeScreen
            prompts={PROMPTS}
            value={draft}
            onChange={setDraft}
            onSubmit={() => submitQuery(draft)}
            onPrompt={setDraft}
            selectedAgent={selectedAgent}
            onSelectAgent={selectAgent}
          />
        ) : (
          <ConversationView
            messages={messages}
            phase={phase}
            routing={routing}
            detected={detected}
            integrations={integrations}
            error={error}
            onToggleSource={toggleSource}
            onConfirm={confirmSearch}
            onReset={resetRouting}
            onEditQuestion={editQuestion}
            bottomRef={bottomRef}
          />
        )}
      </div>
      {phase !== 'welcome' && phase !== 'routing' && (
        <FollowUpInput
          value={draft}
          onChange={setDraft}
          onSubmit={submitFollowUp}
          disabled={phase === 'searching'}
          agentLabel={
            selectedAgent === 'internal'
              ? 'Internal Agent'
              : selectedAgent === 'external'
                ? 'External Agent'
                : 'Selected agent'
          }
        />
      )}
    </div>
  )
}
