'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { HUB_SESSION_COOKIE, HUB_SESSION_VALUE } from '@/lib/hub-session'

export type HubCodeState = { error: string | null }

const HUB_SECURITY_CODE = process.env.HUB_SECURITY_CODE ?? '1234'

export async function verifyHubCode(_prev: HubCodeState, formData: FormData): Promise<HubCodeState> {
  const code = String(formData.get('code') ?? '').trim()

  if (!/^\d{4}$/.test(code) || code !== HUB_SECURITY_CODE) {
    return { error: 'Invalid Hub Code' }
  }

  const cookieStore = await cookies()
  cookieStore.set(HUB_SESSION_COOKIE, HUB_SESSION_VALUE, {
    httpOnly: true,
    secure: true,
    // The v0 preview renders inside a cross-site iframe, so the cookie must allow third-party context.
    sameSite: 'none',
    path: '/',
    maxAge: 60 * 60 * 8,
  })

  redirect('/admin')
}

export async function logoutHub() {
  const cookieStore = await cookies()
  cookieStore.delete(HUB_SESSION_COOKIE)
  redirect('/')
}
