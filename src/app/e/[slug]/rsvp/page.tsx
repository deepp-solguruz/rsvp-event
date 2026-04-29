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
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { toast } from "sonner"
import { ArrowLeftIcon } from "lucide-react"
import Link from "next/link"

const rsvpSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
})

export default function RsvpPage({ params }: { params: { slug: string } }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [event, setEvent] = useState<any>(null)
  const [fetching, setFetching] = useState(true)

  const form = useForm<z.infer<typeof rsvpSchema>>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      fullName: "",
      email: "",
    },
  })

  useEffect(() => {
    async function fetchEvent() {
      try {
        const res = await fetch(`/api/public/events/${params.slug}`)
        if (!res.ok) throw new Error("Event not found")
        const result = await res.json()
        setEvent(result.data)
      } catch (error: any) {
        toast.error(error.message)
        router.push("/")
      } finally {
        setFetching(false)
      }
    }
    fetchEvent()
  }, [params.slug, router])

  async function onSubmit(values: z.infer<typeof rsvpSchema>) {
    setLoading(true)
    try {
      const res = await fetch(`/api/events/${event.id}/rsvp`, {
        method: "POST",
        body: JSON.stringify(values),
      })
      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.error?.message || "RSVP failed")
      }

      toast.success(result.data.status === 'WAITLISTED' 
        ? "You've been added to the waitlist!" 
        : "RSVP confirmed! Check your email for details."
      )
      
      router.push(`/e/${params.slug}/ticket/${result.data.token}`)
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  if (fetching) {
     return <div className="min-h-screen flex items-center justify-center">Loading event...</div>
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-[450px]">
        <Link href={`/e/${params.slug}`} className="text-sm text-text-muted hover:text-primary flex items-center mb-6">
          <ArrowLeftIcon className="w-4 h-4 mr-1" />
          Back to Event
        </Link>
        
        <Card>
          <CardHeader>
            <CardTitle>RSVP for {event.title}</CardTitle>
            <CardDescription>
              Please enter your details to register for this event.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Aman Sharma" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="aman@example.com" type="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={loading} size="lg">
                  {loading ? "Registering..." : "Submit RSVP"}
                </Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter className="text-[10px] text-center text-text-muted">
            Tickets are sent to the provided email address upon confirmation.
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
