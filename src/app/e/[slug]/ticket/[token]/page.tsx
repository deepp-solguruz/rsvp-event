"use client"

import { useEffect, useState } from "react"
import { notFound } from "next/navigation"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { CalendarIcon, MapPinIcon, XCircleIcon } from "lucide-react"
import { format } from "date-fns"
import { toast } from "sonner"
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function TicketPage({ params }: { params: { token: string; slug: string } }) {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [cancelling, setCancelling] = useState(false)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`/api/public/rsvps/${params.token}`)
        if (!res.ok) {
          if (res.status === 404) notFound()
          throw new Error("Failed to load ticket")
        }
        const result = await res.json()
        setData(result.data)
      } catch (error: any) {
        toast.error(error.message)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [params.token])

  async function handleCancel() {
    setCancelling(true)
    try {
      const res = await fetch(`/api/tickets/${params.token}/cancel`, {
        method: "POST"
      })
      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error?.message || "Failed to cancel RSVP")
      }
      setData((prev: any) => ({
        ...prev,
        rsvp: { ...prev.rsvp, status: 'CANCELLED' }
      }))
      toast.success("RSVP cancelled successfully")
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setCancelling(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <Card className="w-full max-w-md">
          <CardHeader>
            <Skeleton className="h-8 w-3/4 mb-2" />
            <Skeleton className="h-4 w-1/2" />
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <Skeleton className="h-64 w-64 rounded-xl mb-4" />
            <Skeleton className="h-6 w-1/4 mb-2" />
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!data) return notFound()

  const { rsvp, event } = data
  const isCancelled = rsvp.status === 'CANCELLED' || event.status === 'CANCELLED'
  const isCheckedIn = rsvp.status === 'CHECKED_IN'

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className={`w-full max-w-md overflow-hidden ${isCancelled ? 'opacity-75 grayscale-[0.5]' : ''}`}>
        {event.coverImageUrl && (
          <div className="relative h-48 w-full">
            <Image 
              src={event.coverImageUrl} 
              alt={event.title} 
              fill 
              className="object-cover"
            />
          </div>
        )}
        <CardHeader>
          <div className="flex justify-between items-start mb-2">
            <CardTitle className="text-2xl">{event.title}</CardTitle>
            <Badge variant={
              rsvp.status === 'CONFIRMED' ? 'default' : 
              rsvp.status === 'CHECKED_IN' ? 'secondary' :
              rsvp.status === 'WAITLISTED' ? 'secondary' : 'destructive'
            }>
              {rsvp.status}
            </Badge>
          </div>
          <CardDescription className="flex flex-col gap-1">
            <span className="flex items-center">
              <CalendarIcon className="w-4 h-4 mr-2" />
              {format(new Date(event.startAt), "PPP p")}
            </span>
            <span className="flex items-center">
              <MapPinIcon className="w-4 h-4 mr-2" />
              {event.venueName}
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center border-t border-b py-8 bg-muted/30">
          {isCancelled ? (
            <div className="h-64 w-64 flex flex-col items-center justify-center text-destructive">
               <XCircleIcon className="w-16 h-16 mb-4" />
               <span className="font-bold text-lg uppercase tracking-wider">Invalid Ticket</span>
            </div>
          ) : (
            <div className="relative h-64 w-64 bg-white p-4 rounded-2xl shadow-inner border border-border">
              <Image 
                src={`/api/public/rsvps/${params.token}/qr`} 
                alt="Ticket QR Code" 
                fill 
                className="p-4"
              />
            </div>
          )}
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground mb-1">Attendee Name</p>
            <p className="text-xl font-bold">{rsvp.fullName}</p>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2 p-6">
          <Button variant="outline" className="w-full" asChild>
            <a href={`/api/public/rsvps/${params.token}/ics`}>
              <CalendarIcon className="w-4 h-4 mr-2" />
              Add to Calendar
            </a>
          </Button>
          {!isCancelled && !isCheckedIn && (
            <Dialog>
              <DialogTrigger
                render={
                  <Button variant="ghost" className="w-full text-destructive hover:text-destructive hover:bg-destructive/10">
                    Cancel RSVP
                  </Button>
                }
              />
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Are you sure?</DialogTitle>
                  <DialogDescription>
                    This will release your spot to someone else on the waitlist. This action cannot be undone.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button onClick={handleCancel} disabled={cancelling} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    {cancelling ? "Cancelling..." : "Yes, Cancel RSVP"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}
