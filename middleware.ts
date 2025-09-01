import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const maintenanceMode = process.env.MAINTENANCE_MODE === 'true'

  // Allow access to maintenance page, API, static files
  const allowedPaths = ['/maintenance', '/_next', '/api', '/favicon.ico', '/assets', '/images']

  if (maintenanceMode && !allowedPaths.some(path => request.nextUrl.pathname.startsWith(path))) {
    const url = request.nextUrl.clone()
    url.pathname = '/maintenance'
    return NextResponse.rewrite(url)
  }

  return NextResponse.next()
}
