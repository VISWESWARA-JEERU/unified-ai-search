import { useEffect, useId, useRef, useState } from 'react'
import { ArrowUp, Paperclip, Sparkles } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function ChatInput({
  value,
  onChange,
  onSubmit,
  placeholder,
  disabled = false,
  compact = false,
  agentLabel = 'Select agent',
}) {
  const inputId = useId()
  const areaRef = useRef(null)
  const attachRef = useRef(null)
  const [attachOpen, setAttachOpen] = useState(false)
  const canSend = value.trim().length > 0 && !disabled

  useEffect(() => {
    const area = areaRef.current
    if (!area) return
    area.style.height = 'auto'
    area.style.height = `${Math.min(area.scrollHeight, compact ? 140 : 180)}px`
  }, [value, compact])

  useEffect(() => {
    if (!attachOpen) return undefined

    function onPointerDown(event) {
      if (!attachRef.current?.contains(event.target)) setAttachOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [attachOpen])

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      if (canSend) onSubmit()
    }
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        if (canSend) onSubmit()
      }}
      className="rounded-[14px] border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)]"
    >
      <label htmlFor={inputId} className="sr-only">
        Search query
      </label>
      <textarea
        id={inputId}
        ref={areaRef}
        rows={compact ? 1 : 2}
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        className={cn(
          'block w-full resize-none bg-transparent px-4 pt-3.5 text-[15px] leading-6 text-slate-800 outline-none placeholder:text-slate-400 disabled:cursor-not-allowed',
          compact ? 'min-h-[44px]' : 'min-h-[64px]',
        )}
      />
      <div className="flex items-center gap-2 px-2.5 pb-2.5">
        <div className="relative" ref={attachRef}>
          <button
            type="button"
            aria-label="Attach a file"
            aria-expanded={attachOpen}
            onClick={() => setAttachOpen((open) => !open)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            <Paperclip className="h-4 w-4" />
          </button>
          {attachOpen && (
            <div className="absolute bottom-10 left-0 z-10 w-64 rounded-[12px] border border-slate-200 bg-white p-3 text-xs leading-5 text-slate-600 shadow-lg">
              File attachments are not connected in this demo.
            </div>
          )}
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2 py-1 text-[11px] font-medium text-blue-700">
          <Sparkles className="h-3 w-3" />
          {agentLabel}
        </span>
        <button
          type="submit"
          aria-label="Analyze"
          disabled={!canSend}
          className={cn(
            'ml-auto flex h-8 w-8 items-center justify-center rounded-lg transition-colors',
            canSend
              ? 'bg-[#2563EB] text-white hover:bg-blue-700'
              : 'cursor-not-allowed bg-slate-100 text-slate-400',
          )}
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </form>
  )
}
