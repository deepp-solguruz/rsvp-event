import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { z } from 'zod'
import { db } from './db'
import { verify } from '@node-rs/argon2'

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(72),
})

export const { auth, handlers, signIn, signOut } = NextAuth({
  session: { strategy: 'jwt', maxAge: 30 * 24 * 60 * 60 }, // 30 days
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (raw) => {
        const parsed = credentialsSchema.safeParse(raw)
        if (!parsed.success) return null

        const { email, password } = parsed.data
        const organiser = await db.organiser.findUnique({
          where: { email: email.toLowerCase() },
        })
        if (!organiser) return null

        // Lockout check
        if (organiser.lockedUntil && organiser.lockedUntil > new Date()) {
          return null  // route handler will handle detailed error responses
        }

        const ok = await verify(organiser.passwordHash, password)
        if (!ok) {
          return null
        }

        return { id: organiser.id, email: organiser.email, name: organiser.fullName }
      },
    }),
  ],
  callbacks: {
    jwt: ({ token, user }) => {
      if (user) token.organiserId = user.id
      return token
    },
    session: ({ session, token }) => {
      if (token.organiserId) {
        session.user.id = token.organiserId as string
      }
      return session
    },
  },
  pages: { signIn: '/login' },
})

/**
 * Loads the full Organiser row from the database based on the session.
 * Always re-reads from DB to ensure fresh data (lockout check).
 */
export async function getCurrentOrganiser() {
  const session = await auth()
  if (!session?.user?.id) return null

  return db.organiser.findUnique({
    where: { id: session.user.id },
  })
}

/**
 * Throws ApiError if not authenticated.
 */
export async function requireOrganiser() {
  const organiser = await getCurrentOrganiser()
  if (!organiser) {
    const { ApiError } = await import('./api')
    throw new ApiError(401, 'UNAUTHENTICATED', 'You must be logged in to access this resource')
  }
  return organiser
}

