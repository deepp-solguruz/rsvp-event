"use client"

import { useEffect, useRef, useState } from "react"
import { Html5QrcodeScanner } from "html5-qrcode"
import { toast } from "sonner"

interface ScannerProps {
  onScanSuccess: (decodedText: string) => void
  onScanError?: (errorMessage: string) => void
}

export function QrScanner({ onScanSuccess, onScanError }: ScannerProps) {
  const scannerRef = useRef<Html5QrcodeScanner | null>(null)

  useEffect(() => {
    scannerRef.current = new Html5QrcodeScanner(
      "reader",
      { fps: 10, qrbox: { width: 250, height: 250 } },
      /* verbose= */ false
    )

    scannerRef.current.render(onScanSuccess, (error) => {
      // Too many errors usually (scanning for QR), so we ignore by default
      if (onScanError) onScanError(error)
    })

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch((err) => console.error("Scanner clear error", err))
      }
    }
  }, [onScanSuccess, onScanError])

  return (
    <div className="w-full max-w-[500px] mx-auto overflow-hidden rounded-xl border-2 border-primary/20 bg-slate-50">
      <div id="reader" className="w-full"></div>
    </div>
  )
}
