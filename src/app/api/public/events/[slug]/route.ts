import { db } from '@/lib/db'
import { apiResponse, apiErrorResponse, ApiError } from '@/lib/api'

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  if (!params || !params.slug) {
     return apiErrorResponse(new ApiError(400, 'BAD_REQUEST', 'Missing slug parameter'))
  }
  try {
    const { slug } = params

    const event = await db.event.findUnique({
      where: { slug },
      include: {
        _count: {
          select: { rsvps: { where: { status: 'CONFIRMED' } } }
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
