import { z } from 'zod'
import { db } from '@/lib/db'
import { requireOrganiser } from '@/lib/auth'
import { apiResponse, apiErrorResponse } from '@/lib/api'
import { slugify } from '@/lib/utils/identifiers'

const eventSchema = z.object({
  title: z.string().min(2).max(120),
  description: z.string().max(5000),
  startAt: z.string().transform((v) => new Date(v)),
  endAt: z.string().transform((v) => new Date(v)),
  timezone: z.string().max(64),
  venueName: z.string().max(200),
  venueAddress: z.string().max(500),
  capacity: z.number().int().min(0),
  coverImageUrl: z.string().url().nullable().optional(),
})

export async function POST(req: Request) {
  try {
    const organiser = await requireOrganiser()
    const body = await req.json()
    const data = eventSchema.parse(body)

    const slug = slugify(data.title)

    const event = await db.event.create({
      data: {
        ...data,
        slug,
        organiserId: organiser.id,
      },
    })

    return apiResponse(event, 201)
  } catch (error) {
    return apiErrorResponse(error)
  }
}

export async function GET(req: Request) {
  try {
    const organiser = await requireOrganiser()
    
    const events = await db.event.findMany({
      where: { organiserId: organiser.id },
      orderBy: { startAt: 'desc' },
      include: {
        _count: {
          select: { rsvps: true }
        }
      }
    })

    return apiResponse(events)
  } catch (error) {
    return apiErrorResponse(error)
  }
}
