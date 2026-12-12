import Image from 'next/image'
import { ShieldCheck, Thermometer } from 'lucide-react'

const OTP = '4592'

export function LockerAccessCard() {
  return (
    <section
      aria-label="Locker access"
      className="flex w-full flex-col items-center gap-5 rounded-3xl border border-border bg-card p-6 shadow-sm"
    >
      <div className="rounded-2xl border border-border bg-background p-3">
        <Image
          src="/images/locker-qr.png"
          alt="QR code to open Heated Locker #4"
          width={208}
          height={208}
          className="size-52 rounded-lg"
          priority
        />
      </div>

      <div className="flex flex-col items-center gap-2">
        <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">One-time password</p>
        <p className="text-4xl font-extrabold tabular-nums text-foreground">
          OTP: <span className="tracking-widest">{OTP}</span>
        </p>
        <p className="max-w-xs text-center text-sm leading-relaxed text-muted-foreground text-pretty">
          Scan QR code at the hub or enter OTP to open the locker.
        </p>
      </div>

      <div className="flex w-full items-center justify-between gap-3 border-t border-border pt-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rating/10 px-3 py-1.5 text-sm font-bold text-rating ring-1 ring-rating/30">
          <Thermometer className="size-4" aria-hidden="true" />
          Locker Temp: 65{'°'}C - Optimal
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground">
          <ShieldCheck className="size-4" aria-hidden="true" />
          Secured
        </span>
      </div>
    </section>
  )
}
