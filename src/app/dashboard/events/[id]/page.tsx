import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeftIcon, PencilIcon, TrashIcon, DownloadIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default async function EventDetailsPage({
  params,
}: {
  params: { id: string }
}) {
  const session = await auth()
  if (!session) redirect("/login")

  const event = await db.event.findUnique({
    where: { id: params.id, organiserId: session.user?.id as string },
    include: {
      _count: {
        select: { rsvps: true },
      },
    },
  })

  if (!event) redirect("/dashboard")

  return (
    <div className="container mx-auto py-10 px-4 max-w-5xl">
      <div className="mb-6">
        <Link href="/dashboard" className="text-sm text-text-muted hover:text-primary flex items-center">
          <ArrowLeftIcon className="w-4 h-4 mr-1" />
          Back to Dashboard
        </Link>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-3xl font-bold">{event.title}</h1>
            <Badge variant={event.status === "LIVE" ? "default" : "destructive"}>
              {event.status}
            </Badge>
          </div>
          <p className="text-text-muted">
            {new Date(event.startAt).toLocaleString([], { dateStyle: 'long', timeStyle: 'short' })}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href={`/dashboard/events/${event.id}/edit`}>
              <PencilIcon className="w-4 h-4 mr-2" />
              Edit
            </Link>
          </Button>
          <Button variant="outline">
            <DownloadIcon className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-1">Description</h3>
              <div className="text-sm text-text prose prose-slate max-w-none">
                {event.description || "No description provided."}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold mb-1">Venue</h3>
                <p className="text-sm">{event.venueName}</p>
                <p className="text-xs text-text-muted">{event.venueAddress}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Capacity</h3>
                <p className="text-sm">{event.capacity === 0 ? "Unlimited" : `${event.capacity} seats`}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Registration</CardTitle>
              <CardDescription>Real-time RSVP status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-4">
                <span className="text-4xl font-bold">{event._count.rsvps}</span>
                <p className="text-sm text-text-muted">Confirmed RSVPs</p>
              </div>
              <Button className="w-full mt-4" asChild>
                <Link href={`/dashboard/events/${event.id}/attendees`}>
                  View All Attendees
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Public Link</CardTitle>
              <CardDescription>Share this with your attendees</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-2 bg-slate-100 rounded text-xs break-all font-mono mb-2">
                {process.env.APP_HOST}/e/{event.slug}
              </div>
              <Button variant="outline" className="w-full text-xs" asChild>
                <a href={`${process.env.APP_HOST}/e/${event.slug}`} target="_blank" rel="noreferrer">
                  Open Public Page
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
