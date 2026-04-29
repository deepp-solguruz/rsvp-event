"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { 
  QrCode, 
  Mail, 
  Calendar, 
  ArrowRight, 
  Menu, 
  X, 
  ChevronRight, 
  CheckCircle, 
  ExternalLink,
  Users,
  MapPin,
  Sparkles
} from "lucide-react"
import * as Illustrations from "./illustrations"

/* ────────────── Scroll-reveal primitive ────────────── */
const Reveal = ({ as = "div", children, className = "", delay = 0, y = 24, once = true, ...rest }: any) => {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  
  useEffect(() => {
    const el = ref.current
    if (!el) return
    
    if (typeof IntersectionObserver === "undefined") {
      setShown(true)
      return
    }
    
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          setShown(true)
          if (once) io.unobserve(el)
        } else if (!once) {
          setShown(false)
        }
      })
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
    
    io.observe(el)
    return () => io.disconnect()
  }, [once])
  
  const Tag = as
  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? "is-visible" : ""} ${className}`}
      style={{ "--reveal-delay": `${delay}ms`, "--reveal-y": `${y}px` } as React.CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* ────────────── NAV ────────────── */
const Nav = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 4)
    f()
    window.addEventListener("scroll", f, { passive: true })
    return () => window.removeEventListener("scroll", f)
  }, [])
  
  const links = [
    { l: "Features", h: "#features" },
    { l: "How it works", h: "#how" },
    { l: "For Organisers", h: "#organisers" },
    { l: "For Attendees", h: "#attendees" },
  ]
  
  return (
    <header className={`sticky top-0 z-50 bg-white transition-colors ${scrolled ? "border-b border-slate-200" : "border-b border-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-10">
        <Link href="/" className="text-[20px] font-bold tracking-tight text-indigo-600">
          EventRSVP
        </Link>
        <nav className="hidden items-center gap-9 md:flex">
          {links.map(l => (
            <a key={l.h} href={l.h} className="text-[14px] text-slate-700 hover:text-slate-900 transition-colors">
              {l.l}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-6 md:flex">
          <Link href="/login" className="text-[14px] text-slate-700 hover:text-slate-900">Log in</Link>
          <Link href="/register" className="bg-indigo-600 px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-indigo-700 rounded-lg">
            Get started free
          </Link>
        </div>
        <button className="md:hidden h-10 w-10 flex items-center justify-center text-slate-700" onClick={() => setOpen(!open)}>
          {open ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200 px-5 py-3 space-y-2 bg-white">
          {links.map(l => (
            <a key={l.h} href={l.h} onClick={()=>setOpen(false)} className="block py-2 text-[15px] text-slate-700">{l.l}</a>
          ))}
          <Link href="/login" className="block py-2 text-[15px] text-slate-700">Log in</Link>
          <Link href="/register" className="block bg-indigo-600 px-4 py-3 text-center text-[14px] font-medium text-white rounded-lg">Get started free</Link>
        </div>
      )}
    </header>
  )
}

/* ────────────── HERO ────────────── */
const HeroMockup = () => (
  <div className="relative">
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
      {/* chrome */}
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300"/>
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300"/>
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300"/>
        <div className="ml-2 flex h-6 flex-1 items-center rounded-md border border-slate-200 bg-white px-2.5 text-[11px] text-slate-500">
          eventrsvp.app/e/saturday-solguruz-meetup
        </div>
      </div>
      {/* body */}
      <div className="p-7">
        <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">Public event</div>
        <h3 className="mt-2 text-[26px] font-bold tracking-tight text-slate-900 leading-[1.15]">Saturday SolGuruz Meetup</h3>
        <div className="mt-4 space-y-1.5 text-[14px] text-slate-600">
          <div>Sat 26 Apr · 6:00 PM IST</div>
          <div>Ahmedabad</div>
        </div>

        <div className="mt-5 flex items-center justify-between text-[12px] text-slate-500">
          <span>47 of 80 confirmed</span>
          <span className="text-slate-400">59%</span>
        </div>
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-indigo-600" style={{ width: "58.75%" }}/>
        </div>

        <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">RSVP</div>
          <div className="mt-3 space-y-2">
            <div className="rounded-md border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-400">Your name</div>
            <div className="rounded-md border border-slate-200 bg-white px-3 py-2 text-[13px] text-slate-400">you@email.com</div>
            <button className="mt-1 flex h-10 w-full items-center justify-center gap-2 rounded-md bg-green-600 text-[14px] font-medium text-white hover:bg-green-700 transition-colors pointer-events-none">
              <CheckCircle size={16}/> RSVP Now
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
)

const Hero = () => (
  <section id="top" className="border-b border-slate-200">
    <div className="mx-auto max-w-7xl px-5 lg:px-10 py-20 lg:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-7 hero-entrance">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
            Free for all events <span className="mx-2 text-slate-300">|</span> No payment setup
          </div>
          <h1 className="mt-6 text-[44px] sm:text-[56px] lg:text-[80px] font-black tracking-[-0.025em] leading-[0.98] text-slate-900">
            Create an event.<br/>
            Share a link.<br/>
            <span className="font-bold text-slate-700 text-[38px] sm:text-[48px] lg:text-[68px]">Check in at the door.</span>
          </h1>
          <p className="mt-7 max-w-md text-[17px] leading-[1.6] text-slate-500">
            EventRSVP handles RSVPs, waitlists, QR tickets, and door check-in so you can focus on running a great event. Two minutes to set up. Free forever.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link href="/register" className="inline-flex items-center gap-2 bg-indigo-600 px-6 py-3 text-[15px] font-medium text-white hover:bg-indigo-700 transition-colors rounded-lg">
              Create your first event
            </Link>
            <a href="#how" className="inline-flex items-center gap-1.5 text-[15px] font-medium text-slate-900 hover:text-indigo-700 transition-colors">
              See how it works <ArrowRight size={16}/>
            </a>
          </div>
          <div className="mt-8 text-[13px] text-slate-500">
            Free forever <span className="mx-3 text-slate-300">|</span>
            No account for attendees <span className="mx-3 text-slate-300">|</span>
            QR check-in included
          </div>
        </div>

        <div className="lg:col-span-5 lg:pt-8 lg:-translate-y-2 lg:translate-x-3 js-reveal reveal-scale" style={{ "--reveal-delay": "200ms" } as React.CSSProperties}>
          <HeroMockup/>
        </div>
      </div>
    </div>
  </section>
)

/* ────────────── STATS ────────────── */
const Stats = () => {
  const items = [
    { num: "2 min", label: "to create and publish" },
    { num: "0 logins", label: "for attendees to RSVP" },
    { num: "1 scan", label: "to check in at the door" },
  ]
  return (
    <section className="bg-slate-50 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-5 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 js-reveal reveal-stagger">
          {items.map((s, i) => (
            <div key={i} className="px-0 md:px-10 first:pl-0 last:pr-0 py-6 md:py-2">
              <div className="text-[44px] sm:text-[56px] font-black tracking-[-0.03em] text-indigo-600 leading-none">
                {s.num}
              </div>
              <div className="mt-3 text-[14px] text-slate-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ────────────── HOW IT WORKS — zigzag timeline ────────────── */
const How = () => {
  const steps = [
    { n: "01", t: "Create",  body: "Fill in your event details — title, date, venue, and capacity. Your event goes live instantly with a public URL. No approval, no waiting.", side: "top" },
    { n: "02", t: "Share",   body: "Share the link anywhere. Attendees RSVP with just their name and email. No account. No app. It works on every device.", side: "bottom" },
    { n: "03", t: "Check in",body: "On the day, open the scanner on your phone. Scan each QR code. Green banner means they are in. The whole thing takes under a second per person.", side: "top" },
  ]
  return (
    <section id="how" className="border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-5 lg:px-10 py-24">
        <h2 className="max-w-3xl text-[40px] sm:text-[52px] font-black tracking-[-0.02em] leading-[1.05] text-slate-900">
          From idea to event in three steps
        </h2>

        {/* desktop zigzag */}
        <div className="relative mt-20 hidden lg:block" style={{ height: 380 }}>
          <div className="absolute left-0 right-0 top-1/2 h-px bg-indigo-200"/>
          <div className="absolute inset-0 grid grid-cols-3 gap-10">
            {steps.map((s, i) => {
              const isTop = s.side === "top"
              return (
                <div key={i} className="relative h-full">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-indigo-600 ring-4 ring-white z-10"/>
                  <div className={`absolute left-7 right-0 ${isTop ? "bottom-1/2 pb-10" : "top-1/2 pt-10"}`}>
                    <div className="text-[12px] font-mono font-bold tracking-wider text-indigo-600">{s.n}</div>
                    <h3 className="mt-2 text-[26px] font-bold tracking-tight text-slate-900">{s.t}</h3>
                    <p className="mt-3 text-[15px] leading-[1.6] text-slate-500 max-w-sm">{s.body}</p>
                  </div>
                  <div className={`absolute left-[5px] w-px bg-indigo-200 ${isTop ? "bottom-1/2 h-8" : "top-1/2 h-8"}`}/>
                </div>
              )
            })}
          </div>
        </div>

        {/* mobile stacked */}
        <div className="mt-10 space-y-10 lg:hidden">
          {steps.map((s, i) => (
            <div key={i} className="border-l-2 border-indigo-200 pl-5">
              <div className="text-[14px] font-mono font-bold text-indigo-600">{s.n}</div>
              <h3 className="mt-1 text-[22px] font-bold tracking-tight text-slate-900">{s.t}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-slate-500">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ────────────── FEATURES ────────────── */
const ORG_FEATURES = [
  { k: "create",  l: "Event creation", Ill: Illustrations.IllCreate,
    body: "Title, description, date, venue, capacity, and an optional cover image. Your event is live the moment you hit publish. The public URL is generated automatically from your title." },
  { k: "qr",      l: "QR tickets", Ill: Illustrations.IllQrTicket,
    body: "Every confirmed RSVP gets a confirmation email with a QR code attached as a PNG and embedded inline. Attendees just show up. Nothing to download, nothing to install." },
  { k: "scan",    l: "QR scanner", Ill: Illustrations.IllScanner,
    body: "Open the scanner page on any phone with a camera. No app install. Scan a QR code and the result appears instantly: green for confirmed, yellow if already checked in, red if they are not on the list or on the waitlist." },
  { k: "waitlist",l: "Waitlist", Ill: Illustrations.IllWaitlist,
    body: "When you hit capacity, new RSVPs go to the waitlist automatically. When someone cancels, the next person is promoted and notified by email. This happens in a single database transaction — zero chance of overbooking." },
  { k: "manage",  l: "Attendee management", Ill: Illustrations.IllManage,
    body: "View your full attendee list with search and status filters. Export to CSV at any time, before, during, or after the event. Manually check in anyone from the list if the scanner is not available." },
  { k: "email",   l: "Email notifications", Ill: Illustrations.IllEmails,
    body: "Seven email types sent automatically: RSVP confirmed, waitlisted, promoted, event cancelled, event updated, 24-hour reminder, and password reset. You write none of them." },
]

const Organisers = () => {
  const [active, setActive] = useState(0)
  const f = ORG_FEATURES[active]
  return (
    <section id="features" className="border-b border-slate-200 bg-white">
      <div id="organisers" className="mx-auto max-w-7xl px-5 lg:px-10 py-24">
        <div className="max-w-3xl">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">For organisers</div>
          <h2 className="mt-4 text-[40px] sm:text-[52px] font-black tracking-[-0.02em] leading-[1.05] text-slate-900">
            Everything you need to run your event
          </h2>
          <p className="mt-5 text-[17px] leading-[1.6] text-slate-500">
            Built for meetup leads, community managers, and startup founders.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <ul className="lg:col-span-4 lg:sticky lg:top-24 self-start space-y-1">
            {ORG_FEATURES.map((it, i) => {
              const on = i === active
              return (
                <li key={it.k}>
                  <button onClick={() => setActive(i)}
                    className={`org-tab block w-full text-left py-3 pl-4 border-l-[3px] transition-all duration-300 ${on ? "border-transparent text-slate-900 translate-x-0.5" : "border-transparent text-slate-500 hover:text-slate-700"}`}>
                    {on && <span key={i} className="org-tab-indicator" aria-hidden="true"/>}
                    <span className="font-mono text-[11px] mr-3 align-middle">{String(i+1).padStart(2,"0")}</span>
                    <span className={`text-[16px] transition-all ${on ? "font-semibold" : "font-medium"}`}>{it.l}</span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="lg:col-span-8">
            <div key={active} className="org-detail border-t border-slate-200 pt-8 lg:pt-2 lg:border-t-0">
              <div className="org-detail-image mb-8">
                <f.Ill/>
              </div>
              <div className="text-[12px] font-mono text-indigo-600">{String(active+1).padStart(2,"0")} / 06</div>
              <h3 className="org-detail-text mt-3 text-[34px] sm:text-[44px] font-black tracking-[-0.02em] leading-[1.05] text-slate-900">
                {f.l}
              </h3>
              <p className="org-detail-text mt-6 max-w-2xl text-[18px] leading-[1.65] text-slate-700">
                {f.body}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ────────────── ATTENDEES ────────────── */
const QrPattern = () => {
  const pattern = [
    "111111101001", "100000101011", "101110101101", "101110100110",
    "101110101100", "100000100111", "111111101010", "000000001011",
    "110101111000", "001100100110", "111011010101", "100100101011",
  ]
  return (
    <div className="grid grid-cols-12 gap-[1px] p-2 bg-white border border-slate-200 rounded-md" style={{width:140, height:140}}>
      {pattern.flatMap((row, y) => row.split("").map((c, x) => (
        <div key={`${x}-${y}`} className={c === "1" ? "bg-slate-900" : "bg-white"} style={{ opacity: c==="1" ? (0.85 + ((x*y)%5)*0.03) : 1 }}/>
      )))}
    </div>
  )
}

const TicketCard = () => (
  <div className="rounded-xl border border-slate-200 bg-white shadow-sm p-7">
    <div className="flex items-start justify-between">
      <div>
        <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-slate-400">Ticket</div>
        <h3 className="mt-1.5 text-[22px] font-bold tracking-tight text-slate-900 leading-tight">Saturday SolGuruz Meetup</h3>
        <div className="mt-1 text-[13px] text-slate-500">Sat 26 Apr 2026 · 6:00 PM IST</div>
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 border border-green-200 px-2.5 py-1 text-[11px] font-medium text-green-700">
        <span className="h-1.5 w-1.5 rounded-full bg-green-600"/> Confirmed
      </span>
    </div>

    <div className="mt-6 flex justify-center">
      <QrPattern/>
    </div>

    <div className="mt-6 grid grid-cols-2 gap-2">
      <button className="h-10 rounded-md border border-slate-200 text-[13px] font-medium text-slate-900 hover:bg-slate-50 transition-colors">Add to Calendar</button>
      <button className="h-10 rounded-md border border-slate-200 text-[13px] font-medium text-slate-700 hover:bg-slate-50 transition-colors">Cancel RSVP</button>
    </div>

    <div className="mt-5 text-center text-[11px] font-mono text-slate-400">eventrsvp.app/t/V1StGXR8_Z5jdHi</div>
  </div>
)

const Attendees = () => (
  <section id="attendees" className="border-b border-slate-200 bg-white">
    <div className="mx-auto max-w-7xl px-5 lg:px-10 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-7 order-2 lg:order-1">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">For attendees</div>
          <h2 className="mt-4 text-[40px] sm:text-[52px] font-black tracking-[-0.02em] leading-[1.05] text-slate-900">
            A great experience for your guests
          </h2>
          <div className="mt-8 space-y-5 max-w-xl text-[17px] leading-[1.7] text-slate-700">
            <p>
              Attendees arrive on your event page and RSVP in under 30 seconds — just their name and email. No account, no app, no friction. Thirty seconds later, a confirmation email lands in their inbox with a QR code attached.
            </p>
            <p className="text-[20px] font-medium text-slate-900">
              On the day, they show their phone. That is it.
            </p>
            <p>
              If they cannot make it, they cancel from the link in their email — no login required. Their spot opens up automatically for the next person on the waitlist.
            </p>
          </div>
        </div>
        <div className="lg:col-span-5 order-1 lg:order-2">
          <div className="max-w-sm lg:ml-auto">
            <TicketCard/>
          </div>
        </div>
      </div>
    </div>
  </section>
)

/* ────────────── CAPACITY ────────────── */
const Capacity = () => {
  const cols = [
    { n: "01", t: "Set your capacity",   body: "Enter any number when creating the event. Set it to zero for unlimited." },
    { n: "02", t: "Waitlist kicks in",   body: "Once the capacity is reached, new RSVPs join the waitlist. You do not manage this. It happens automatically." },
    { n: "03", t: "Zero overbooking",    body: "When someone cancels, the promotion happens inside a single database transaction. One person out, one person in — instantly and atomically. No race conditions." },
  ]
  return (
    <section className="border-b border-slate-200 bg-white relative">
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(rgb(203,213,225) 1px, transparent 1px)", backgroundSize: "20px 20px" }}/>
      <div className="relative mx-auto max-w-7xl px-5 lg:px-10 py-24">
        <h2 className="max-w-3xl text-[40px] sm:text-[52px] font-black tracking-[-0.02em] leading-[1.05] text-slate-900">
          Never worry about overbooking
        </h2>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {cols.map((c, i) => (
            <div key={i} className="relative">
              <div className="absolute -top-6 -left-2 text-[100px] font-black leading-none text-indigo-600/15 select-none pointer-events-none">{c.n}</div>
              <div className="relative">
                <h3 className="text-[22px] font-bold tracking-tight text-slate-900">{c.t}</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-slate-600">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ────────────── EMAILS ────────────── */
const Emails = () => {
  const rows = [
    ["RSVP confirmed",         "sent the moment they RSVP"],
    ["On the waitlist",        "when capacity is reached"],
    ["Promoted from waitlist", "when a spot opens"],
    ["Event cancelled",        "notifies everyone automatically"],
    ["Event updated",          "when date, time, or venue changes"],
    ["24-hour reminder",       "sent automatically the day before"],
    ["Password reset",         "for organiser accounts"],
  ]
  return (
    <section className="bg-indigo-50 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-5 lg:px-10 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-[40px] sm:text-[48px] font-black tracking-[-0.02em] leading-[1.05] text-slate-900">
              Your attendees are always in the loop
            </h2>
            <p className="mt-6 text-[17px] leading-[1.6] text-slate-700 max-w-md">
              You write none of these. You configure none of these. They just work.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ul className="border-l-2 border-indigo-600">
              {rows.map(([k, v], i) => (
                <li key={i} className="pl-6 py-4 border-b border-indigo-100 last:border-b-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <span className="text-[16px] font-medium text-slate-900">{k}</span>
                  <span className="text-[14px] text-slate-500 sm:text-right">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ────────────── PERSONA ────────────── */
const Persona = () => (
  <section className="border-b border-slate-200 bg-white">
    <div className="mx-auto max-w-7xl px-5 lg:px-10 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-12 items-start">
        <blockquote className="lg:col-span-7 relative pt-6">
          <span aria-hidden="true" className="absolute -top-6 -left-2 sm:-left-6 select-none pointer-events-none text-[200px] sm:text-[260px] font-black leading-none text-indigo-600/15"
            style={{ fontFamily: "Georgia, serif" }}>
            “
          </span>
          <p className="relative text-[22px] sm:text-[26px] leading-[1.45] tracking-[-0.005em] text-slate-900 max-w-2xl">
            I used to manage RSVPs on a spreadsheet and check people in from a printed list. Now I create the event in two minutes, share the link, and scan QR codes at the door. My last event had 74 attendees. I checked everyone in under eight minutes.
          </p>
          <footer className="mt-8 text-[14px] text-slate-500">
            Smita Pandey, meetup organiser <span className="mx-2 text-slate-300">|</span> 30 to 80 attendees per event
          </footer>
        </blockquote>

        <aside className="lg:col-span-3 lg:pl-8 lg:border-l border-slate-200">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">For attendees</div>
          <div className="mt-4 text-[56px] font-black tracking-[-0.03em] text-indigo-600 leading-none">30 sec</div>
          <p className="mt-5 text-[15px] leading-[1.65] text-slate-600">
            That is how long it takes Aman to RSVP after seeing the event link on Twitter. He gets a ticket in his inbox before he puts his phone down.
          </p>
        </aside>
      </div>
    </div>
  </section>
)

/* ────────────── FINAL CTA ────────────── */
const FinalCTA = () => (
  <section id="cta" className="bg-indigo-600">
    <div className="mx-auto max-w-7xl px-5 lg:px-10 py-24 text-center">
      <h2 className="text-[40px] sm:text-[56px] font-black tracking-[-0.02em] leading-[1.05] text-white">
        Ready to run your next event?
      </h2>
      <p className="mt-6 max-w-lg mx-auto text-[18px] leading-[1.55] text-white/80">
        Set up in two minutes. Free forever. No credit card. No setup fee.
      </p>
      <div className="mt-10">
        <Link href="/register" className="inline-block bg-white text-indigo-700 font-medium px-8 py-4 text-[16px] hover:scale-105 transition-transform duration-150 rounded-lg">
          Create your first event
        </Link>
      </div>
      <div className="mt-6 text-[13px] text-white/60">
        Attendees never need an account
      </div>
    </div>
  </section>
)

/* ────────────── FOOTER ────────────── */
const Footer = () => (
  <footer className="bg-white border-t border-slate-200">
    <div className="mx-auto max-w-7xl px-5 lg:px-10 py-14">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
        <div>
          <Link href="/" className="text-[20px] font-bold tracking-tight text-indigo-600">EventRSVP</Link>
          <p className="mt-3 text-[14px] text-slate-500 max-w-xs">Free event RSVP and QR check-in</p>
        </div>
        <div className="flex flex-col gap-2.5 text-[14px]">
          <a href="#features" className="text-slate-700 hover:text-slate-900">Features</a>
          <a href="#how" className="text-slate-700 hover:text-slate-900">How it works</a>
          <Link href="/register" className="text-slate-700 hover:text-slate-900">Sign up</Link>
          <Link href="/login" className="text-slate-700 hover:text-slate-900">Log in</Link>
        </div>
        <div className="sm:text-right">
          <a href="https://solguruz.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 whitespace-nowrap text-[14px] text-slate-700 hover:text-slate-900">
            <span>Built by</span>
            <span className="font-semibold text-slate-900">SolGuruz</span>
            <ExternalLink size={12}/>
          </a>
        </div>
      </div>
      <div className="mt-12 pt-6 border-t border-slate-200 text-[13px] text-slate-500 leading-[1.7]">
        <div>© 2026 EventRSVP</div>
        <div>Free forever for free events</div>
      </div>
    </div>
  </footer>
)

/* ────────────── ROOT ────────────── */
export const LandingPage = () => {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return
    const targets = document.querySelectorAll("section, .js-reveal")
    targets.forEach(el => el.classList.add("reveal"))
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible")
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" })
    targets.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased" style={{ scrollBehavior: "smooth" }}>
      <Nav/>
      <Hero/>
      <Stats/>
      <How/>
      <Organisers/>
      <Attendees/>
      <Capacity/>
      <Emails/>
      <Persona/>
      <FinalCTA/>
      <Footer/>
    </div>
  )
}
