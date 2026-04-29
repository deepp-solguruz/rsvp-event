import { db } from "@/lib/db"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CalendarIcon, MapPinIcon, UsersIcon } from "lucide-react"
import Image from "next/image"

export default async function PublicEventPage({
  params,
}: {
  params: { slug: string }
}) {
  const event = await db.event.findUnique({
    where: { slug: params.slug },
    include: {
      _count: {
        select: { rsvps: { where: { status: 'CONFIRMED' } } }
      }
    }
  })

  if (!event || event.status === 'CANCELLED') {
    notFound()
  }

  const isSoldOut = event.capacity > 0 && event._count.rsvps >= event.capacity

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto py-12 px-4">
        {event.coverImageUrl && (
          <div className="relative w-full aspect-[21/9] mb-8 rounded-lg overflow-hidden border">
            <Image 
              src={event.coverImageUrl} 
              alt={event.title} 
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <div>
              <h1 className="text-4xl font-extrabold mb-4">{event.title}</h1>
              <div className="flex flex-wrap gap-4 text-text-muted">
                <div className="flex items-center">
                  <CalendarIcon className="w-4 h-4 mr-1 text-primary" />
                  {new Date(event.startAt).toLocaleString([], { dateStyle: 'long', timeStyle: 'short' })}
                </div>
                <div className="flex items-center">
                  <MapPinIcon className="w-4 h-4 mr-1 text-primary" />
                  {event.venueName}
                </div>
              </div>
            </div>

            <div className="prose prose-slate max-w-none">
              <h2 className="text-xl font-semibold mb-2">About this event</h2>
              <div className="whitespace-pre-wrap">{event.description}</div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Location</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium">{event.venueName}</p>
                <p className="text-text-muted">{event.venueAddress}</p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>Registration</CardTitle>
                <CardDescription>
                  {isSoldOut ? "This event is currently full. Join the waitlist!" : "Secure your spot at this event."}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-6 py-4 border-y">
                   <div className="flex items-center text-sm font-medium">
                      <UsersIcon className="w-4 h-4 mr-2 text-primary" />
                      Availability
                   </div>
                   <div className="text-sm">
                      {event.capacity === 0 ? "Unlimited" : `${Math.max(0, event.capacity - event._count.rsvps)} remaining`}
                   </div>
                </div>
                
                <Button className="w-full" asChild size="lg">
                  <Link href={`/e/${event.slug}/rsvp`}>
                    {isSoldOut ? "Join Waitlist" : "Register Now"}
                  </Link>
                </Button>
                <p className="text-[10px] text-center text-text-muted mt-4">
                  By registering, you agree to our terms and conditions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Hosted by</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">{event.organiserId === 'demo_organiser_01' ? 'Demo Organiser' : 'Private Organiser'}</p>
                <Button variant="link" className="px-0 h-auto text-primary" asChild>
                  <Link href="#">Contact Organiser</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
