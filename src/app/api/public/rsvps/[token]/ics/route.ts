import { db } from '@/lib/db'
import { apiErrorResponse, ApiError } from '@/lib/api'
import { createEvent, EventAttributes } from 'ics'

export async function GET(
  req: Request,
  { params }: { params: { token: string } }
) {
  try {
    const { token } = params
    const rsvp = await db.rsvp.findUnique({
      where: { token },
      include: {
        event: true
      }
    })

    if (!rsvp) {
      throw new ApiError(404, 'NOT_FOUND', 'Ticket not found')
    }

    const { event } = rsvp
    const start = new Date(event.startAt)
    const end = new Date(event.endAt)

    const eventAttributes: EventAttributes = {
      start: [
        start.getUTCFullYear(),
        start.getUTCMonth() + 1,
        start.getUTCDate(),
        start.getUTCHours(),
        start.getUTCMinutes()
      ],
      end: [
        end.getUTCFullYear(),
        end.getUTCMonth() + 1,
        end.getUTCDate(),
        end.getUTCHours(),
        end.getUTCMinutes()
      ],
      title: event.title,
      description: event.description,
      location: `${event.venueName}, ${event.venueAddress}`,
      url: `${req.headers.get('x-forwarded-proto') || 'http'}://${req.headers.get('host')}/e/unused/ticket/${token}`,
      status: 'CONFIRMED',
      busyStatus: 'BUSY'
    }

    const { error, value } = createEvent(eventAttributes)
    if (error) {
      console.error('ICS Generate Error:', error)
      throw new Error('ICS generation failed')
    }

    return new Response(value, {
      headers: {
        'Content-Type': 'text/calendar; charset=utf-8',
        'Content-Disposition': `attachment; filename="ticket-${token}.ics"`,
      }
    })
  } catch (error) {
    return apiErrorResponse(error)
  }
}
