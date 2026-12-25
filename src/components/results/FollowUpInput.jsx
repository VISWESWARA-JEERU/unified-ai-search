import ChatInput from '../search/ChatInput'

export default function FollowUpInput({ value, onChange, onSubmit, disabled, agentLabel }) {
  return (
    <div className="border-t border-slate-200 bg-[#F8FAFC]/95 px-4 py-3 backdrop-blur sm:px-6">
      <div className="mx-auto max-w-[760px]">
        <ChatInput
          value={value}
          onChange={onChange}
          onSubmit={onSubmit}
          disabled={disabled}
          placeholder="Ask a follow-up..."
          compact
          agentLabel={agentLabel}
        />
        <p className="mt-2 text-center text-[11px] leading-4 text-slate-400">
          Follow-ups keep the same agents and sources. Start a new search to change routing.
        </p>
      </div>
    </div>
  )
}
