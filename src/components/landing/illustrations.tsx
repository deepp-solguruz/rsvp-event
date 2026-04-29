"use client"

import React from "react"
import { Calendar, Mail, CheckCircle, X } from "lucide-react"

interface FrameProps {
  children: React.ReactNode
  label: string
}

const Frame: React.FC<FrameProps> = ({ children, label }) => (
  <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
    <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-slate-300" />
      <span className="h-2 w-2 rounded-full bg-slate-300" />
      <span className="h-2 w-2 rounded-full bg-slate-300" />
      <span className="ml-2 text-[10px] font-mono text-slate-400">{label}</span>
    </div>
    <div className="aspect-[16/10] p-5 bg-white">
      {children}
    </div>
  </div>
)

/* 01 — Event creation: form fields */
export const IllCreate = () => (
  <Frame label="eventrsvp.app/new">
    <div className="space-y-2.5">
      <div>
        <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400">Title</div>
        <div className="mt-1 h-7 rounded-md border border-slate-200 bg-white px-2.5 flex items-center text-[12px] text-slate-900">Saturday SolGuruz Meetup</div>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400">Date</div>
          <div className="mt-1 h-7 rounded-md border border-slate-200 bg-white px-2.5 flex items-center text-[12px] text-slate-900">26 Apr 2026</div>
        </div>
        <div>
          <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400">Capacity</div>
          <div className="mt-1 h-7 rounded-md border border-slate-200 bg-white px-2.5 flex items-center text-[12px] text-slate-900">80</div>
        </div>
      </div>
      <div>
        <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400">Venue</div>
        <div className="mt-1 h-7 rounded-md border border-slate-200 bg-white px-2.5 flex items-center text-[12px] text-slate-900">Ahmedabad</div>
      </div>
      <button className="mt-1.5 h-8 w-full rounded-md bg-indigo-600 text-[12px] font-medium text-white pointer-events-none">Publish event</button>
    </div>
  </Frame>
)

/* 02 — QR tickets: email envelope with QR */
export const IllQrTicket = () => (
  <Frame label="inbox · ticket.eml">
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 h-full flex flex-col">
      <div className="flex items-center gap-2 text-[10px] text-slate-500">
        <Mail size={12} /> <span>noreply@eventrsvp.app</span>
      </div>
      <div className="mt-1 text-[12px] font-semibold text-slate-900">Your ticket — Saturday SolGuruz Meetup</div>
      <div className="mt-3 flex-1 flex items-center justify-center">
        <div className="grid grid-cols-8 grid-rows-8 gap-px bg-white p-1.5 rounded border border-slate-200" style={{ width: 84, height: 84 }}>
          {Array.from({ length: 64 }).map((_, i) => {
            const x = i % 8, y = Math.floor(i / 8)
            const finder = (x < 3 && y < 3) || (x > 4 && y < 3) || (x < 3 && y > 4)
            const on = finder ? ((x === 0 || x === 2 || y === 0 || y === 2) || (x === 6 && y < 3) || (y === 6 && x < 3) || (x === 2 && y === 6) || (x === 6 && y === 2)) : ((x * y + x + y) % 3 === 0)
            return <div key={i} className={on ? "bg-slate-900" : "bg-white"} />
          })}
        </div>
      </div>
      <div className="text-[9px] font-mono text-center text-slate-400">/t/V1StGXR8_Z5jdHi</div>
    </div>
  </Frame>
)

/* 03 — QR scanner: camera viewfinder */
export const IllScanner = () => (
  <Frame label="scanner · live">
    <div className="relative h-full rounded-lg bg-slate-900 overflow-hidden">
      {/* viewfinder corners */}
      {[
        "top-3 left-3 border-l-2 border-t-2",
        "top-3 right-3 border-r-2 border-t-2",
        "bottom-3 left-3 border-l-2 border-b-2",
        "bottom-3 right-3 border-r-2 border-b-2",
      ].map((c, i) => (
        <div key={i} className={`absolute ${c} border-white/80`} style={{ width: 18, height: 18 }} />
      ))}
      {/* fake QR in viewfinder */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="grid grid-cols-6 grid-rows-6 gap-px opacity-90" style={{ width: 62, height: 62 }}>
          {Array.from({ length: 36 }).map((_, i) => {
            const x = i % 6, y = Math.floor(i / 6)
            const on = (x * 7 + y * 3 + x + y) % 3 === 0
            return <div key={i} className={on ? "bg-white" : "bg-slate-700"} />
          })}
        </div>
      </div>
      {/* scan line */}
      <div className="scan-line absolute left-3 right-3 h-px bg-green-400 shadow-[0_0_12px_rgba(74,222,128,0.8)]" />
    </div>
    {/* result banner */}
    <div className="absolute bottom-5 left-5 right-5 mx-auto max-w-[260px]">
      <div className="rounded-md bg-green-600 text-white px-3 py-1.5 text-[11px] font-medium flex items-center gap-1.5 shadow-lg">
        <CheckCircle size={14} /> Confirmed · Smita Pandey
      </div>
    </div>
  </Frame>
)

/* 04 — Waitlist: capacity bar + queue */
export const IllWaitlist = () => (
  <Frame label="capacity">
    <div className="h-full flex flex-col">
      <div className="flex items-baseline justify-between">
        <div className="text-[12px] font-medium text-slate-900">80 of 80 confirmed</div>
        <div className="text-[10px] font-mono text-indigo-600">FULL</div>
      </div>
      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-indigo-600" style={{ width: "100%" }} />
      </div>
      <div className="mt-4 text-[10px] font-mono uppercase tracking-wider text-slate-400">Waitlist · 4</div>
      <div className="mt-2 space-y-1.5 flex-1">
        {[
          { n: "Aman Shah", s: "Position 1 · auto-promote on cancel", tag: "next" },
          { n: "Priya Iyer", s: "Position 2", tag: "" },
          { n: "Karthik R", s: "Position 3", tag: "" },
        ].map((r, i) => (
          <div key={i} className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-2.5 py-1.5">
            <div>
              <div className="text-[11px] font-medium text-slate-900">{r.n}</div>
              <div className="text-[9px] text-slate-500">{r.s}</div>
            </div>
            {r.tag && <span className="text-[9px] font-mono text-indigo-600 bg-indigo-50 border border-indigo-100 rounded px-1.5 py-0.5">{r.tag}</span>}
          </div>
        ))}
      </div>
    </div>
  </Frame>
)

/* 05 — Attendee management: table */
export const IllManage = () => (
  <Frame label="attendees · 47">
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2">
        <div className="flex-1 h-7 rounded-md border border-slate-200 bg-white px-2.5 flex items-center text-[11px] text-slate-400">Search…</div>
        <div className="h-7 px-2 rounded-md border border-slate-200 bg-white flex items-center text-[10px] font-medium text-slate-700">All</div>
        <div className="h-7 px-2 rounded-md bg-slate-900 flex items-center text-[10px] font-medium text-white">CSV</div>
      </div>
      <div className="mt-3 rounded-md border border-slate-200 overflow-hidden flex-1">
        <div className="grid grid-cols-12 bg-slate-50 px-2.5 py-1.5 text-[9px] font-mono uppercase tracking-wider text-slate-400">
          <div className="col-span-5">Name</div>
          <div className="col-span-4">Email</div>
          <div className="col-span-3">Status</div>
        </div>
        {[
          ["Smita Pandey", "smita@…", "Confirmed", "green"],
          ["Aman Shah", "aman@…", "Waitlisted", "amber"],
          ["Riya M.", "riya@…", "Confirmed", "green"],
          ["Karthik R", "karthik@…", "Cancelled", "red"],
        ].map(([n, e, s, t], i) => (
          <div key={i} className="grid grid-cols-12 px-2.5 py-1.5 text-[10px] border-t border-slate-100">
            <div className="col-span-5 text-slate-900">{n}</div>
            <div className="col-span-4 text-slate-500">{e}</div>
            <div className="col-span-3">
              <span className={`text-[9px] rounded px-1.5 py-0.5 border ${t === "green" ? "text-green-700 bg-green-50 border-green-200" :
                  t === "amber" ? "text-amber-700 bg-amber-50 border-amber-200" :
                    "text-red-700 bg-red-50 border-red-200"
                }`}>{s}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </Frame>
)

/* 06 — Email notifications: stack of 3 envelopes */
export const IllEmails = () => (
  <Frame label="outbox · 7 templates">
    <div className="h-full flex flex-col gap-2">
      {[
        ["RSVP confirmed", "Just now", "green"],
        ["On the waitlist", "2m ago", "amber"],
        ["24-hour reminder", "Scheduled", "indigo"],
      ].map(([s, t, tone], i) => (
        <div key={i} className="rounded-md border border-slate-200 bg-white p-2.5 flex items-start gap-2.5">
          <div className={`h-7 w-7 rounded-md flex items-center justify-center ${tone === "green" ? "bg-green-50 text-green-600" :
              tone === "amber" ? "bg-amber-50 text-amber-600" :
                "bg-indigo-50 text-indigo-600"
            }`}>
            <Mail size={14} />
          </div>
          <div className="flex-1">
            <div className="text-[11px] font-semibold text-slate-900">{s}</div>
            <div className="text-[9px] text-slate-500">noreply@eventrsvp.app</div>
          </div>
          <div className="text-[9px] font-mono text-slate-400">{t}</div>
        </div>
      ))}
      <div className="mt-auto text-[9px] font-mono text-slate-400 text-center">+ 4 more automated templates</div>
    </div>
  </Frame>
)
