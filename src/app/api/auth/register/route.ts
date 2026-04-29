import { z } from 'zod'
import { db } from '@/lib/db'
import { hashPassword } from '@/lib/password'
import { apiResponse, apiErrorResponse, ApiError } from '@/lib/api'

const registerSchema = z.object({
  fullName: z.string().min(2).max(100),
  email: z.string().email().toLowerCase(),
  password: z.string().min(8).max(72),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { fullName, email, password } = registerSchema.parse(body)

    const existing = await db.organiser.findUnique({
      where: { email },
    })

    if (existing) {
      throw new ApiError(409, 'ALREADY_EXISTS', 'An organiser with this email already exists')
    }

    const passwordHash = await hashPassword(password)

    const organiser = await db.organiser.create({
      data: {
        fullName,
        email,
        passwordHash,
      },
    })

    return apiResponse({
      id: organiser.id,
      email: organiser.email,
      fullName: organiser.fullName,
    }, 201)
  } catch (error) {
    return apiErrorResponse(error)
  }
}
