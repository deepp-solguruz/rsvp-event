import { db } from '@/lib/db'
import { requireOrganiser } from '@/lib/auth'
import { apiResponse, apiErrorResponse, ApiError } from '@/lib/api'

export async function POST(
  req: Request,
  { params }: { params: { token: string } }
) {
  try {
    const organiser = await requireOrganiser()
    const { token } = params

    // 1. Find RSVP by token and check ownership
    const rsvp = await db.rsvp.findUnique({
      where: { token },
      include: {
        event: {
          select: { organiserId: true, status: true, title: true }
        }
      }
    })

    if (!rsvp) {
      throw new ApiError(404, 'TOKEN_NOT_FOUND', 'Ticket not found')
    }

    if (rsvp.event.organiserId !== organiser.id) {
      throw new ApiError(403, 'FORBIDDEN', 'You do not have permission to check in attendees for this event')
    }

    if (rsvp.event.status === 'CANCELLED') {
      throw new ApiError(410, 'EVENT_CANCELLED', 'This event has been cancelled')
    }

    if (rsvp.status === 'CHECKED_IN') {
      throw new ApiError(409, 'ALREADY_CHECKED_IN', 'This attendee is already checked in', {
        checkedInAt: rsvp.checkedInAt,
        fullName: rsvp.fullName
      })
    }

    if (rsvp.status !== 'CONFIRMED') {
      throw new ApiError(422, 'NOT_CONFIRMED', 'Only confirmed attendees can check in', {
        currentStatus: rsvp.status,
        fullName: rsvp.fullName
      })
    }

    // 2. Perform check-in
    const updated = await db.rsvp.update({
      where: { id: rsvp.id },
      data: {
        status: 'CHECKED_IN',
        checkedInAt: new Date(),
      }
    })

    return apiResponse({
      status: 'CHECKED_IN',
      rsvp: { fullName: updated.fullName, email: updated.email },
      eventTitle: rsvp.event.title
    })
  } catch (error) {
    return apiErrorResponse(error)
  }
}
