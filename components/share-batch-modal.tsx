'use client'

import { useEffect, useState } from 'react'
import { Check, Copy, MessageCircle, Users, X } from 'lucide-react'
import { BATCH_THRESHOLD, MINIMUM_FEE } from '@/lib/pricing'

const INVITE_URL = 'https://swiggy-campus.app/batch/avv-1pm-lunch'

export function ShareBatchModal({ ordersNeeded, onClose }: { ordersNeeded: number; onClose: () => void }) {
  const [copied, setCopied] = useState(false)
  const message = `Join my Swiggy Campus lunch batch! If ${BATCH_THRESHOLD} of us order before 11:00 AM, delivery drops to ₹${MINIMUM_FEE}. ${INVITE_URL}`
  const whatsappLink = `https://wa.me/?text=${encodeURIComponent(message)}`

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  useEffect(() => {
    if (!copied) return
    const reset = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(reset)
  }, [copied])

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(whatsappLink)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Close share dialog"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 bg-foreground/50 backdrop-blur-sm animate-in fade-in duration-200"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-title"
        aria-describedby="share-description"
        className="relative flex w-full max-w-sm flex-col gap-5 rounded-t-3xl bg-card p-6 shadow-2xl animate-in slide-in-from-bottom-8 fade-in duration-300 sm:rounded-3xl"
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
            <Users className="size-7" aria-hidden="true" />
          </span>
          <h2 id="share-title" className="text-xl font-extrabold text-foreground">
            Invite friends to the batch
          </h2>
          <p id="share-description" className="text-pretty text-sm leading-relaxed text-muted-foreground">
            {ordersNeeded > 0
              ? `${ordersNeeded} more ${ordersNeeded === 1 ? 'order' : 'orders'} needed to lock delivery at ₹${MINIMUM_FEE} for everyone.`
              : `The batch is full. Delivery is locked at ₹${MINIMUM_FEE} for everyone.`}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="share-link" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
            WhatsApp invite link
          </label>
          <div className="flex items-center gap-2 rounded-2xl border-2 border-border bg-secondary p-1.5 pl-3">
            <input
              id="share-link"
              readOnly
              value={whatsappLink}
              onFocus={(e) => e.currentTarget.select()}
              className="min-w-0 flex-1 bg-transparent font-mono text-xs text-foreground outline-none"
            />
            <button
              type="button"
              onClick={copyLink}
              className="flex shrink-0 items-center gap-1 rounded-xl bg-background px-3 py-2 text-xs font-bold text-foreground shadow-sm transition-colors hover:bg-border"
            >
              {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <span className="sr-only" aria-live="polite">
            {copied ? 'Link copied to clipboard' : ''}
          </span>
        </div>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-rating text-base font-extrabold text-primary-foreground shadow-md transition-opacity hover:opacity-95"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          Share on WhatsApp
        </a>
      </div>
    </div>
  )
}
