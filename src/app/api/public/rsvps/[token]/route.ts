import { db } from '@/lib/db'
import { apiResponse, apiErrorResponse, ApiError } from '@/lib/api'

export async function GET(
  req: Request,
  { params }: { params: { token: string } }
) {
  try {
    const { token } = params
    const rsvp = await db.rsvp.findUnique({
      where: { token },
      include: {
        event: {
          select: {
            title: true,
            startAt: true,
            endAt: true,
            timezone: true,
            venueName: true,
            venueAddress: true,
            status: true,
            coverImageUrl: true,
          }
        }
      }
    })

    if (!rsvp) {
      throw new ApiError(404, 'NOT_FOUND', 'Ticket not found')
    }

    // Spec: RsvpAttendee shape (reduces leak surface)
    const rsvpData = {
      status: rsvp.status,
      fullName: rsvp.fullName,
      checkedInAt: rsvp.checkedInAt,
      promotedAt: rsvp.promotedAt,
    }

    return apiResponse({ rsvp: rsvpData, event: rsvp.event })
  } catch (error) {
    return apiErrorResponse(error)
  }
}
