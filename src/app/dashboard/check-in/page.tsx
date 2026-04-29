"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { QrScanner } from "@/components/QrScanner"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeftIcon, CheckCircle2Icon, XCircleIcon, Loader2Icon } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"

import { Suspense } from "react"

function CheckInContent() {
  const searchParams = useSearchParams()
  const eventId = searchParams.get("eventId")
  const [checking, setChecking] = useState(false)
  const [lastCheckResult, setLastCheckResult] = useState<any>(null)

  async function handleScan(decodedText: string) {
    if (checking) return
    
    // Decoded text is expected to be a URL like: http://.../api/tickets/{token}/check-in
    // We can extract the token from the URL if needed, but since we are the organiser, 
    // we can just call that API directly or extract the token.
    
    const tokenMatch = decodedText.match(/\/api\/tickets\/(.+)\/check-in/)
    if (!tokenMatch) {
      toast.error("Invalid QR Code")
      return
    }

    const token = tokenMatch[1]
    setChecking(true)
    setLastCheckResult(null)

    try {
      const res = await fetch(`/api/tickets/${token}/check-in`, { method: "POST" })
      const data = await res.json()
      
      if (!res.ok) {
        throw new Error(data.error?.message || "Check-in failed")
      }

      setLastCheckResult(data.data)
      toast.success(`Checked in: ${data.data.attendee}`)
    } catch (error: any) {
      toast.error(error.message)
      setLastCheckResult({ error: error.message })
    } finally {
      setTimeout(() => setChecking(false), 2000) // Debounce and allow viewing result
    }
  }

  return (
    <div className="container mx-auto py-10 px-4 max-w-xl">
      <div className="mb-6 flex justify-between items-center">
        <Button variant="ghost" asChild>
           <Link href={eventId ? `/dashboard/events/${eventId}` : "/dashboard"}>
             <ArrowLeftIcon className="w-4 h-4 mr-1" />
             Back
           </Link>
        </Button>
        <h1 className="text-xl font-bold">Event Check-in</h1>
      </div>

      <div className="space-y-6">
        <Card className="overflow-hidden">
          <CardHeader className="bg-primary/5 border-b">
            <CardTitle className="text-lg">Scan QR Code</CardTitle>
            <CardDescription>Position the ticket QR code within the frame.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
             <QrScanner onScanSuccess={handleScan} />
          </CardContent>
        </Card>

        {checking && (
           <div className="flex items-center justify-center p-8">
              <Loader2Icon className="w-8 h-8 animate-spin text-primary" />
              <span className="ml-3 text-lg font-medium">Processing...</span>
           </div>
        )}

        {lastCheckResult && !checking && (
          <Card className={`border-2 ${lastCheckResult.error ? 'border-destructive/50' : 'border-green-500/50'}`}>
             <CardContent className="pt-6 text-center">
                {lastCheckResult.error ? (
                   <div className="space-y-2">
                      <XCircleIcon className="w-12 h-12 text-destructive mx-auto" />
                      <h3 className="text-xl font-bold text-destructive">Check-in Failed</h3>
                      <p className="text-text-muted">{lastCheckResult.error}</p>
                   </div>
                ) : (
                   <div className="space-y-2">
                      <CheckCircle2Icon className="w-12 h-12 text-green-500 mx-auto" />
                      <h3 className="text-xl font-bold">Successfully Verified</h3>
                      <p className="text-lg font-medium">{lastCheckResult.attendee}</p>
                      {lastCheckResult.alreadyCheckedIn && (
                         <Badge variant="secondary" className="mt-2">Already Checked In</Badge>
                      )}
                      <p className="text-xs text-text-muted">
                         Time: {new Date(lastCheckResult.checkedInAt).toLocaleTimeString()}
                      </p>
                   </div>
                )}
             </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export default function CheckInPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CheckInContent />
    </Suspense>
  )
}
