import type { Metadata } from "next"
import Link from "next/link"
import { EmailCta } from "@/components/email-cta"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "STEM Summer Program | Young Minds Research Foundation",
  description: "Registration for YMRF's 2026 STEM Summer Program is closed. Ask us to email you about future summer programs.",
}

export default function SummerProgramPage() {
  return (
    <>
      <PageHero
        title="STEM Summer Program"
        description="Registration for summer 2026 is closed. During the school year, students in grades K–5 can join our after-school STEM program at Scroggs Elementary."
      >
        <Button asChild size="lg" className="bg-[#1FB6A6] hover:bg-[#1a9e90] text-white px-8">
          <Link href="/stem-academy">See the after-school program</Link>
        </Button>
      </PageHero>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <EmailCta
            title="Hear about future summer programs"
            description="Send us a short email and we will write to you if we open registration for another summer."
            buttonLabel="Email us about summer"
            subject="Future summer programs"
            fields={["Parent or guardian name", "Child's grade"]}
          />
        </div>
      </section>
    </>
  )
}
