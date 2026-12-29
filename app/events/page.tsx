import type { Metadata } from "next"
import { EventsGrid } from "@/components/events/events-grid"
import { EventDetail } from "@/components/events/event-detail"

export const metadata: Metadata = {
  title: "Events | Young Minds Research Foundation",
  description: "Upcoming YMRF events for student researchers: a research showcase, virtual talks, boot camps, and workshops.",
}

export default function EventsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0B3C5D] to-[#0d4670] py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Events</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Here is what we are planning. Dates are not set yet, so ask us to email you when they are.
          </p>
        </div>
      </section>

      <EventsGrid />
      <EventDetail />
    </>
  )
}
