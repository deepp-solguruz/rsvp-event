import { customAlphabet } from 'nanoid'

/**
 * Generates a 21-char Alphanumeric token (A-Za-z0-9)
 * Used for RSVP public identifiers.
 */
export const generateToken = customAlphabet(
  '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
  21
)

/**
 * Converts a string into a URL-friendly slug.
 * Appends a 4-char random suffix for collision safety.
 */
export function slugify(text: string): string {
  const base = text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')     // Replace spaces with -
    .replace(/[^\w-]+/g, '')  // Remove all non-word chars
    .replace(/--+/g, '-')     // Replace multiple - with single -
    .replace(/^-+/, '')       // Trim - from start of text
    .replace(/-+$/, '')       // Trim - from end of text

  const suffix = Math.random().toString(36).substring(2, 6)
  return `${base}-${suffix}`
}
