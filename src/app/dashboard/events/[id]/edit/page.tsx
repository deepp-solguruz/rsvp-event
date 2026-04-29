"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"
import { CalendarIcon, MapPinIcon, UsersIcon, ClockIcon, ArrowLeftIcon } from "lucide-react"
import Link from "next/link"

const eventSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters").max(120),
  description: z.string().max(5000),
  startAt: z.string().min(1, "Start date is required"),
  endAt: z.string().min(1, "End date is required"),
  timezone: z.string().min(1, "Timezone is required"),
  venueName: z.string().min(1, "Venue name is required").max(200),
  venueAddress: z.string().min(1, "Venue address is required").max(500),
  capacity: z.coerce.number().int().min(0, "Capacity must be 0 or more"),
})

export default function EditEventPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)

  const form = useForm<z.infer<typeof eventSchema>>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: "",
      description: "",
      startAt: "",
      endAt: "",
      timezone: "Asia/Kolkata",
      venueName: "",
      venueAddress: "",
      capacity: 0,
    },
  })

  useEffect(() => {
    async function fetchEvent() {
      try {
        const res = await fetch(`/api/events/${params.id}`)
        const result = await res.json()
        if (!res.ok) throw new Error(result.error?.message || "Failed to fetch event")
        
        const event = result.data
        form.reset({
          title: event.title,
          description: event.description || "",
          startAt: new Date(event.startAt).toISOString().slice(0, 16),
          endAt: new Date(event.endAt).toISOString().slice(0, 16),
          timezone: event.timezone || "Asia/Kolkata",
          venueName: event.venueName,
          venueAddress: event.venueAddress,
          capacity: event.capacity,
        })
      } catch (error: any) {
        toast.error(error.message)
        router.push("/dashboard")
      } finally {
        setFetching(false)
      }
    }
    fetchEvent()
  }, [params.id, form, router])

  async function onSubmit(values: z.infer<typeof eventSchema>) {
    setLoading(true)
    try {
      const res = await fetch(`/api/events/${params.id}`, {
        method: "PATCH",
        body: JSON.stringify(values),
      })
      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error?.message || "Failed to update event")
      }

      toast.success("Event updated!")
      router.push(`/dashboard/events/${params.id}`)
      router.refresh()
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  if (fetching) {
    return <div className="container mx-auto py-10 px-4 text-center">Loading event details...</div>
  }

  return (
    <div className="container mx-auto py-10 px-4 max-w-3xl">
      <div className="mb-6">
        <Link href={`/dashboard/events/${params.id}`} className="text-sm text-text-muted hover:text-primary flex items-center">
          <ArrowLeftIcon className="w-4 h-4 mr-1" />
          Back to Event Details
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold">Edit Event</h1>
      </div>

      <Card>
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Event Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Saturday Tech Meetup" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description (Markdown)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Tell people what your event is about..." 
                        className="min-h-[150px]"
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="startAt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center">
                        <CalendarIcon className="w-4 h-4 mr-1" />
                        Start Date & Time
                      </FormLabel>
                      <FormControl>
                        <Input type="datetime-local" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="endAt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center">
                        <ClockIcon className="w-4 h-4 mr-1" />
                        End Date & Time
                      </FormLabel>
                      <FormControl>
                        <Input type="datetime-local" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <FormField
                  control={form.control}
                  name="venueName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center">
                        <MapPinIcon className="w-4 h-4 mr-1" />
                        Venue Name
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Koramangala Social" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="capacity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center">
                        <UsersIcon className="w-4 h-4 mr-1" />
                        Capacity (0 = Unlimited)
                      </FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="venueAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Venue Address</FormLabel>
                    <FormControl>
                      <Input placeholder="Full address of the venue" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end gap-4 pt-4 border-t">
                 <Button variant="outline" type="button" onClick={() => router.back()}>
                  Cancel
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
