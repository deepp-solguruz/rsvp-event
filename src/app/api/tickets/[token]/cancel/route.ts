import { db } from '@/lib/db'
import { apiResponse, apiErrorResponse, ApiError } from '@/lib/api'

export async function POST(
  req: Request,
  { params }: { params: { token: string } }
) {
  try {
    const { token } = params

    // 1. Transaction to handle cancellation and promotion atomically
    const result = await db.$transaction(async (tx) => {
      // Find the RSVP
      const rsvp = await tx.rsvp.findUnique({
        where: { token },
        include: {
          event: {
            select: { id: true, title: true, status: true, capacity: true }
          }
        },
      })

      if (!rsvp) {
        throw new ApiError(404, 'TOKEN_NOT_FOUND', 'Ticket not found')
      }

      if (rsvp.status === 'CANCELLED') {
        return { rsvp, promoted: null } // Already cancelled
      }

      const wasConfirmed = rsvp.status === 'CONFIRMED' || rsvp.status === 'CHECKED_IN'

      // Mark as cancelled
      const cancelledRsvp = await tx.rsvp.update({
        where: { id: rsvp.id },
        data: {
          status: 'CANCELLED',
          cancelledAt: new Date(),
        },
      })

      let promoted = null

      // 2. If it was a confirmed spot, promote from waitlist
      if (wasConfirmed) {
        const nextInLine = await tx.rsvp.findFirst({
          where: {
            eventId: rsvp.event.id,
            status: 'WAITLISTED',
          },
          orderBy: {
            createdAt: 'asc',
          },
        })

        if (nextInLine) {
          promoted = await tx.rsvp.update({
            where: { id: nextInLine.id },
            data: {
              status: 'CONFIRMED',
              promotedAt: new Date(),
            },
          })
          
          // TODO: Send promotion email (Phase 4)
        }
      }

      return { rsvp: cancelledRsvp, promoted }
    })

    return apiResponse(result)
  } catch (error) {
    return apiErrorResponse(error)
  }
}
