import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { db } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PlusIcon, CalendarIcon, UsersIcon } from "lucide-react"

export default async function DashboardPage() {
  const session = await auth()
  if (!session) redirect("/login")

  const events = await db.event.findMany({
    where: { organiserId: session.user?.id as string },
    orderBy: { startAt: "desc" },
    include: {
      _count: {
        select: { rsvps: true },
      },
    },
  })

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-text-muted">Manage your events and RSVPs</p>
        </div>
        <div className="flex gap-4">
          <Button asChild>
            <Link href="/dashboard/events/new">
              <PlusIcon className="w-4 h-4 mr-2" />
              New Event
            </Link>
          </Button>
        </div>
      </div>

      {events.length === 0 ? (
        <Card className="text-center py-12">
          <CardHeader>
            <CardTitle>No events yet</CardTitle>
            <CardDescription>Create your first event to start accepting RSVPs.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="bg-primary hover:bg-primary/90 border-none">
              <Link href="/dashboard/events/new">Create Event</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <Card key={event.id} className="hover:shadow-card transition-shadow">
              <CardHeader>
                <CardTitle className="line-clamp-1">{event.title}</CardTitle>
                <CardDescription className="flex items-center">
                  <CalendarIcon className="w-3 h-3 mr-1" />
                  {new Date(event.startAt).toLocaleDateString()}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm text-text-muted">
                  <UsersIcon className="w-4 h-4 mr-1 ml-auto" />
                  {event._count.rsvps} / {event.capacity || "∞"} RSVPs
                </div>
              </CardContent>
              <div className="px-6 pb-6 mt-auto">
                <Button asChild variant="outline" className="w-full">
                  <Link href={`/dashboard/events/${event.id}`}>Manage</Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
