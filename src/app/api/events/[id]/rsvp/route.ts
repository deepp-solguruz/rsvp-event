import { z } from 'zod'
import { db } from '@/lib/db'
import { apiResponse, apiErrorResponse, ApiError } from '@/lib/api'
import { nanoid } from 'nanoid'

const rsvpSchema = z.object({
  fullName: z.string().min(2).max(120),
  email: z.string().email(),
})

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await req.json()
    const { fullName, email } = rsvpSchema.parse(body)

    // 1. Transaction to handle capacity safely
    const result = await db.$transaction(async (tx) => {
      // Get event with current confirmed count
      const event = await tx.event.findUnique({
        where: { id },
        include: {
          _count: {
            select: { rsvps: { where: { status: 'CONFIRMED' } } }
          }
        },
      })

      if (!event) {
        throw new ApiError(404, 'NOT_FOUND', 'Event not found')
      }

      if (event.status === 'CANCELLED') {
        throw new ApiError(410, 'EVENT_CANCELLED', 'This event has been cancelled')
      }

      // 2. Check for duplicate RSVP
      const existing = await tx.rsvp.findFirst({
        where: { eventId: id, email },
      })

      if (existing && existing.status !== 'CANCELLED') {
        throw new ApiError(409, 'ALREADY_RSVPD', 'You have already RSVPd for this event')
      }

      // 3. Determine status
      let status: 'CONFIRMED' | 'WAITLISTED' = 'CONFIRMED'
      if (event.capacity > 0 && event._count.rsvps >= event.capacity) {
        status = 'WAITLISTED'
      }

      // 4. Create or update RSVP
      const token = nanoid(21)
      const rsvp = await tx.rsvp.upsert({
        where: { 
          id: existing?.id || 'new',
        },
        create: {
          eventId: id,
          fullName,
          email,
          status,
          token,
        },
        update: {
          fullName,
          status,
          token,
          cancelledAt: null,
        },
      })

      return rsvp
    })

    // TODO: Send email notifications (Phase 4)

    return apiResponse(result, 201)
  } catch (error) {
    return apiErrorResponse(error)
  }
}
