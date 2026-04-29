import { z } from 'zod'
import { requireOrganiser } from '@/lib/auth'
import { apiResponse, apiErrorResponse, ApiError } from '@/lib/api'
import { getPresignedUploadUrl } from '@/lib/storage'

const uploadRequestSchema = z.object({
  contentType: z.string().regex(/^image\/(jpeg|png|webp)$/, 'Only JPEG, PNG and WebP are allowed'),
})

export async function POST(req: Request) {
  try {
    await requireOrganiser()
    const body = await req.json()
    const { contentType } = uploadRequestSchema.parse(body)

    const result = await getPresignedUploadUrl(contentType)
    
    if (!result) {
      throw new ApiError(503, 'STORAGE_UNAVAILABLE', 'Upload feature is currently disabled')
    }

    return apiResponse(result)
  } catch (error) {
    return apiErrorResponse(error)
  }
}
