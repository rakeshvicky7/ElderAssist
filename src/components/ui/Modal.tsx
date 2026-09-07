import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { X } from 'lucide-react'

export default function Modal({
  open,
  onClose,
  title,
  description,
  children,
  width = 'max-w-lg',
}: {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
  width?: string
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div
        className="ea-fade absolute inset-0 bg-ink/45 backdrop-blur-[3px]"
        onClick={onClose}
        aria-hidden
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`ea-rise relative w-full ${width} max-h-[92vh] overflow-y-auto rounded-t-[26px] border border-sand bg-white p-6 shadow-[0_40px_80px_-30px_rgba(14,27,26,.5)] sm:rounded-[22px] sm:p-8`}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 rounded-full p-2 text-ink-muted transition-colors hover:bg-cream-deep hover:text-ink"
        >
          <X size={19} />
        </button>
        <h2 className="pr-10 text-2xl">{title}</h2>
        {description && (
          <p className="mt-2 text-[.95rem] leading-relaxed text-ink-soft">
            {description}
          </p>
        )}
        <div className="mt-6">{children}</div>
      </div>
    </div>
  )
}
