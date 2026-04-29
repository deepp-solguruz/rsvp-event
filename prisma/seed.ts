import { PrismaClient } from '@prisma/client'
import { hash } from '@node-rs/argon2'

process.env.SEEDING = '1'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // 1. Organiser
  const passwordHash = await hash('Demo1234')
  const organiser = await prisma.organiser.upsert({
    where: { email: 'demo@eventrsvp.test' },
    update: {},
    create: {
      id: 'demo_organiser_01',
      email: 'demo@eventrsvp.test',
      passwordHash,
      fullName: 'Demo Organiser',
    },
  })

  const now = new Date()

  // 2. Events
  const eventA = await prisma.event.upsert({
    where: { id: 'evt_seed_01' },
    update: {},
    create: {
      id: 'evt_seed_01',
      organiserId: organiser.id,
      slug: 'tech-meetup-bangalore-seed',
      title: 'Saturday Tech Meetup',
      description: 'A tech meetup in Bangalore.',
      capacity: 30,
      startAt: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000),
      endAt: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000),
      timezone: 'Asia/Kolkata',
      venueName: 'Koramangala Social',
      venueAddress: 'Koramangala, Bangalore',
    },
  })

  const eventB = await prisma.event.upsert({
    where: { id: 'evt_seed_02' },
    update: {},
    create: {
      id: 'evt_seed_02',
      organiserId: organiser.id,
      slug: 'founders-coffee-seed',
      title: 'Founders Coffee',
      description: 'Networking over coffee for founders.',
      capacity: 10,
      startAt: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000),
      endAt: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000),
      timezone: 'Asia/Kolkata',
      venueName: 'Blue Tokai',
      venueAddress: 'Indiranagar, Bangalore',
    },
  })

  const eventC = await prisma.event.upsert({
    where: { id: 'evt_seed_03' },
    update: {},
    create: {
      id: 'evt_seed_03',
      organiserId: organiser.id,
      slug: 'book-club-seed',
      title: 'Book Club',
      description: 'Discussing the book of the month.',
      capacity: 0,
      startAt: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
      endAt: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000),
      timezone: 'Asia/Kolkata',
      venueName: 'Blossoms Book House',
      venueAddress: 'Church Street, Bangalore',
    },
  })

  // 3. RSVPs on Event A
  await prisma.rsvp.upsert({
    where: { id: 'rsvp_seed_a1' },
    update: {},
    create: {
      id: 'rsvp_seed_a1',
      token: 'tok_seed_a1',
      eventId: eventA.id,
      fullName: 'Aman Sharma',
      email: 'aman@test',
      status: 'CONFIRMED',
    },
  })

  await prisma.rsvp.upsert({
    where: { id: 'rsvp_seed_a2' },
    update: {},
    create: {
      id: 'rsvp_seed_a2',
      token: 'tok_seed_a2',
      eventId: eventA.id,
      fullName: 'Riya Patel',
      email: 'riya@test',
      status: 'CHECKED_IN',
      checkedInAt: now,
    },
  })

  await prisma.rsvp.upsert({
    where: { id: 'rsvp_seed_a3' },
    update: {},
    create: {
      id: 'rsvp_seed_a3',
      token: 'tok_seed_a3',
      eventId: eventA.id,
      fullName: 'Vikram Mehta',
      email: 'vik@test',
      status: 'WAITLISTED',
    },
  })

  console.log('Seeding completed.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
