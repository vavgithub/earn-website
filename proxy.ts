import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/** /mrv2027 in any letter case goes to the compliance article. */
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname
  if (path.toLowerCase() !== '/mrv2027') return NextResponse.next()
  return NextResponse.redirect(new URL('/resources/eu-mrv-compliance', request.url), 308)
}

export const config = {
  matcher: ['/((?!_next/|api/|studio|assets/).*)'],
}
