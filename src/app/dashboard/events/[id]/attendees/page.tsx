import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeftIcon, CheckCircleIcon, XCircleIcon, SearchIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ManualCheckIn } from "@/components/ManualCheckIn"

export default async function AttendeesPage({
  params,
}: {
  params: { id: string }
}) {
  const session = await auth()
  if (!session) redirect("/login")

  const event = await db.event.findUnique({
    where: { id: params.id, organiserId: session.user?.id as string },
    include: {
      rsvps: {
        orderBy: { createdAt: 'desc' }
      }
    }
  })

  if (!event) redirect("/dashboard")

  return (
    <div className="container mx-auto py-10 px-4 max-w-5xl">
       <div className="mb-6">
        <Link href={`/dashboard/events/${event.id}`} className="text-sm text-text-muted hover:text-primary flex items-center">
          <ArrowLeftIcon className="w-4 h-4 mr-1" />
          Back to Event details
        </Link>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
           <h1 className="text-3xl font-bold">Attendees</h1>
           <p className="text-text-muted">{event.title} — {event.rsvps.length} registrations</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" asChild>
             <Link href={`/dashboard/check-in?eventId=${event.id}`}>
               <SearchIcon className="w-4 h-4 mr-2" />
               Scanner
             </Link>
           </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Checked In</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {event.rsvps.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-10 text-text-muted">
                    No attendees yet.
                  </TableCell>
                </TableRow>
              ) : (
                event.rsvps.map((rsvp) => (
                  <TableRow key={rsvp.id}>
                    <TableCell className="font-medium">{rsvp.fullName}</TableCell>
                    <TableCell className="text-text-muted">{rsvp.email}</TableCell>
                    <TableCell>
                       <Badge variant={
                          rsvp.status === 'CONFIRMED' ? 'default' : 
                          rsvp.status === 'WAITLISTED' ? 'secondary' : 'destructive'
                       }>
                          {rsvp.status}
                       </Badge>
                    </TableCell>
                    <TableCell>
                       {rsvp.checkedInAt ? (
                         <div className="flex items-center text-green-600 text-xs font-semibold">
                            <CheckCircleIcon className="w-3 h-3 mr-1" />
                            {new Date(rsvp.checkedInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                         </div>
                       ) : (
                         <span className="text-text-muted text-xs">—</span>
                       )}
                    </TableCell>
                    <TableCell className="text-right">
                       {rsvp.status === 'CONFIRMED' && !rsvp.checkedInAt && (
                         <ManualCheckIn token={rsvp.token} attendeeName={rsvp.fullName} />
                       )}
                    </TableCell>

                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
