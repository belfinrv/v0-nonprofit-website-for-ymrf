import Link from "next/link"
import { Button } from "@/components/ui/button"

export function EventDetail() {
  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <h2 className="text-3xl font-bold text-[#0B3C5D] mb-4">Take part in the showcase</h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          Students in the research cohort will present there. We also need speakers, poster reviewers, judges, and a
          venue.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild className="bg-[#0B3C5D] hover:bg-[#0a3250] text-white">
            <Link href="/research-cohort">Student research cohort</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/volunteers">Volunteer</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/partners">Host or sponsor</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
