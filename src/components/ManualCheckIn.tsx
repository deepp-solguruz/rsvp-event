"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { CheckCircleIcon, Loader2Icon } from "lucide-react"
import { useRouter } from "next/navigation"

export function ManualCheckIn({ token, attendeeName }: { token: string; attendeeName: string }) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleCheckIn() {
    setLoading(true)
    try {
      const res = await fetch(`/api/tickets/${token}/check-in`, { method: "POST" })
      const data = await res.json()
      
      if (!res.ok) {
        throw new Error(data.error?.message || "Check-in failed")
      }

      toast.success(`Checked in ${attendeeName}`)
      router.refresh()
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button 
      variant="link" 
      className="text-primary h-auto p-0 text-xs flex items-center" 
      onClick={handleCheckIn}
      disabled={loading}
    >
      {loading ? (
        <Loader2Icon className="w-3 h-3 mr-1 animate-spin" />
      ) : (
        <CheckCircleIcon className="w-3 h-3 mr-1" />
      )}
      Check In
    </Button>
  )
}
