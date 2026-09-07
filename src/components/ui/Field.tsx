import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'
import { useId } from 'react'
import { cn } from '../../lib/cn'

const control =
  'w-full rounded-xl border border-sand bg-white px-4 py-3 text-[.95rem] ' +
  'text-ink placeholder:text-ink-muted/70 transition-colors ' +
  'focus:border-teal-400 focus:outline-none focus:ring-4 focus:ring-teal-100 ' +
  'disabled:bg-cream-deep disabled:text-ink-muted'

function Shell({
  label,
  hint,
  error,
  required,
  htmlFor,
  children,
}: {
  label?: string
  hint?: string
  error?: string
  required?: boolean
  htmlFor: string
  children: ReactNode
}) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={htmlFor}
          className="block text-sm font-semibold text-ink"
        >
          {label}
          {required && (
            <span className="ml-1 text-rose-alert" aria-hidden>
              *
            </span>
          )}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-sm font-medium text-rose-alert">{error}</p>
      ) : hint ? (
        <p className="text-sm text-ink-muted">{hint}</p>
      ) : null}
    </div>
  )
}

type BaseProps = {
  label?: string
  hint?: string
  error?: string
}

export function Input({
  label,
  hint,
  error,
  className,
  ...rest
}: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <Shell
      label={label}
      hint={hint}
      error={error}
      required={rest.required}
      htmlFor={id}
    >
      <input
        id={id}
        className={cn(control, error && 'border-rose-alert', className)}
        {...rest}
      />
    </Shell>
  )
}

export function Textarea({
  label,
  hint,
  error,
  className,
  ...rest
}: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  return (
    <Shell
      label={label}
      hint={hint}
      error={error}
      required={rest.required}
      htmlFor={id}
    >
      <textarea
        id={id}
        rows={rest.rows ?? 4}
        className={cn(control, 'resize-y leading-relaxed', error && 'border-rose-alert', className)}
        {...rest}
      />
    </Shell>
  )
}

export function Select({
  label,
  hint,
  error,
  className,
  children,
  ...rest
}: BaseProps & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId()
  return (
    <Shell
      label={label}
      hint={hint}
      error={error}
      required={rest.required}
      htmlFor={id}
    >
      <select
        id={id}
        className={cn(control, 'appearance-none bg-[length:18px] bg-[right_1rem_center] bg-no-repeat pr-11', className)}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%236B7F7D' stroke-width='2.5' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
        }}
        {...rest}
      >
        {children}
      </select>
    </Shell>
  )
}
