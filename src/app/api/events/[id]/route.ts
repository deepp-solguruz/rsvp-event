import { z } from 'zod'
import { db } from '@/lib/db'
import { requireOrganiser } from '@/lib/auth'
import { apiResponse, apiErrorResponse, ApiError } from '@/lib/api'

const eventUpdateSchema = z.object({
  title: z.string().min(2).max(120).optional(),
  description: z.string().max(5000).optional(),
  startAt: z.string().transform((v) => new Date(v)).optional(),
  endAt: z.string().transform((v) => new Date(v)).optional(),
  timezone: z.string().max(64).optional(),
  venueName: z.string().max(200).optional(),
  venueAddress: z.string().max(500).optional(),
  capacity: z.number().int().min(0).optional(),
  status: z.enum(['LIVE', 'CANCELLED']).optional(),
  coverImageUrl: z.string().url().nullable().optional(),
})

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const organiser = await requireOrganiser()
    const { id } = params

    const event = await db.event.findUnique({
      where: { id, organiserId: organiser.id },
      include: {
        rsvps: {
          orderBy: { createdAt: 'desc' }
        },
        _count: {
          select: { rsvps: true }
        }
      }
    })

    if (!event) {
      throw new ApiError(404, 'NOT_FOUND', 'Event not found')
    }

    return apiResponse(event)
  } catch (error) {
    return apiErrorResponse(error)
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const organiser = await requireOrganiser()
    const { id } = params
    const body = await req.json()
    const data = eventUpdateSchema.parse(body)

    const event = await db.event.findUnique({
      where: { id, organiserId: organiser.id },
    })

    if (!event) {
      throw new ApiError(404, 'NOT_FOUND', 'Event not found')
    }

    const updated = await db.event.update({
      where: { id },
      data,
    })

    // If cancelled, we should probably send emails (Phase 4)
    // For now, just update.

    return apiResponse(updated)
  } catch (error) {
    return apiErrorResponse(error)
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const organiser = await requireOrganiser()
    const { id } = params

    const event = await db.event.findUnique({
      where: { id, organiserId: organiser.id },
    })

    if (!event) {
      throw new ApiError(404, 'NOT_FOUND', 'Event not found')
    }

    await db.event.delete({
      where: { id },
    })

    return apiResponse({ deleted: true })
  } catch (error) {
    return apiErrorResponse(error)
  }
}
