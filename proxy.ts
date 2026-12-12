import { NextResponse, type NextRequest } from 'next/server'
import { HUB_SESSION_COOKIE, HUB_SESSION_VALUE } from '@/lib/hub-session'

export function proxy(request: NextRequest) {
  if (request.cookies.get(HUB_SESSION_COOKIE)?.value !== HUB_SESSION_VALUE) {
    return NextResponse.redirect(new URL('/?hub=1', request.url))
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
