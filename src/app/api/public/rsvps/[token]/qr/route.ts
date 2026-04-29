import { db } from '@/lib/db'
import { apiErrorResponse, ApiError } from '@/lib/api'
import QRCode from 'qrcode'

export async function GET(
  req: Request,
  { params }: { params: { token: string } }
) {
  try {
    const { token } = params
    const rsvp = await db.rsvp.findUnique({
      where: { token },
      select: { id: true, event: { select: { status: true } } }
    })

    if (!rsvp) {
      throw new ApiError(404, 'NOT_FOUND', 'Ticket not found')
    }

    if (rsvp.event.status === 'CANCELLED') {
       return new Response(null, { status: 410 })
    }

    const host = req.headers.get('host') || 'localhost:3000'
    const proto = req.headers.get('x-forwarded-proto') || 'http'
    const url = `${proto}://${host}/t/${token}`

    const qrBuffer = await QRCode.toBuffer(url, {
      margin: 1,
      width: 512,
      errorCorrectionLevel: 'M'
    })

    return new Response(qrBuffer as any, {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=3600',
      }
    })
  } catch (error) {
    return apiErrorResponse(error)
  }
}
