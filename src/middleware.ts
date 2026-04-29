import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Simple in-memory rate limiting for local development
// In production, this should use Redis/Upstash
const rateLimitMap = new Map<string, { count: number, resetTime: number }>()

export function middleware(request: NextRequest) {
  const ip = request.ip ?? 'anonymous'
  const now = Date.now()
  const windowMs = 60 * 1000 // 1 minute
  const maxRequests = 100

  const rateLimit = rateLimitMap.get(ip)

  if (!rateLimit || now > rateLimit.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs })
    return NextResponse.next()
  }

  if (rateLimit.count >= maxRequests) {
    return new NextResponse('Too Many Requests', { status: 429 })
  }

  rateLimit.count++
  return NextResponse.next()
}

export const config = {
  matcher: '/api/:path*',
}
