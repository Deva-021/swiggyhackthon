'use client'

import { useActionState, useEffect, useRef } from 'react'
import { AlertCircle, Lock, ShieldCheck, X } from 'lucide-react'
import { verifyHubCode, type HubCodeState } from '@/app/actions/hub-auth'
import { cn } from '@/lib/utils'

const initialState: HubCodeState = { error: null }

export function HubCodeModal({ onClose }: { onClose: () => void }) {
  const [state, formAction, isPending] = useActionState(verifyHubCode, initialState)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  useEffect(() => {
    if (state.error) {
      inputRef.current?.select()
    }
  }, [state])

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Close security prompt"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 bg-foreground/50 backdrop-blur-sm animate-in fade-in duration-200"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hub-code-title"
        aria-describedby="hub-code-description"
        className="relative flex w-full max-w-sm flex-col gap-6 rounded-t-3xl bg-card p-6 shadow-2xl animate-in slide-in-from-bottom-8 fade-in duration-300 sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center gap-3 pt-2 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-accent text-primary">
            <ShieldCheck className="size-7" aria-hidden="true" />
          </span>
          <h2 id="hub-code-title" className="text-xl font-extrabold text-foreground">
            Hub Security Code
          </h2>
          <p id="hub-code-description" className="text-pretty text-sm leading-relaxed text-muted-foreground">
            Enter the 4-digit code issued to the A.V.V. Chennai hub manager.
          </p>
        </div>

        <form action={formAction} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="hub-code" className="sr-only">
              Hub security code
            </label>
            <input
              ref={inputRef}
              id="hub-code"
              name="code"
              type="password"
              inputMode="numeric"
              pattern="\d{4}"
              maxLength={4}
              autoComplete="off"
              autoFocus
              required
              placeholder="••••"
              aria-invalid={state.error ? true : undefined}
              aria-describedby={state.error ? 'hub-code-error' : undefined}
              className={cn(
                'h-16 w-full rounded-2xl border-2 bg-background text-center font-mono text-3xl font-extrabold tracking-[0.6em] text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary',
                state.error ? 'border-destructive' : 'border-border',
              )}
            />
            {state.error ? (
              <p
                id="hub-code-error"
                role="alert"
                className="flex items-center justify-center gap-1.5 text-sm font-bold text-destructive"
              >
                <AlertCircle className="size-4" aria-hidden="true" />
                {state.error}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-primary text-base font-extrabold text-primary-foreground shadow-md transition-opacity hover:opacity-95 disabled:opacity-70"
          >
            <Lock className="size-4" aria-hidden="true" />
            {isPending ? 'Verifying...' : 'Unlock Dashboard'}
          </button>
        </form>

        <p className="text-center text-xs text-muted-foreground">Verified on the server · Session expires in 8 hours</p>
      </div>
    </div>
  )
}
