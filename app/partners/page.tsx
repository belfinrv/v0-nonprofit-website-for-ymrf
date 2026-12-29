import type { Metadata } from "next"
import { Building, HandCoins, Package, School, Users } from "lucide-react"
import { EmailCta } from "@/components/email-cta"
import { InfoCard } from "@/components/info-card"
import { PageHero } from "@/components/page-hero"
import { SectionHeader } from "@/components/section-header"

export const metadata: Metadata = {
  title: "Partners | Young Minds Research Foundation",
  description:
    "Partner with YMRF to support student research in the Research Triangle through sponsorship, employee volunteering, venues, or in-kind gifts.",
}

const ways = [
  {
    icon: HandCoins,
    title: "Sponsor a program",
    description: "Support the student research cohort, a student showcase, or research supplies and travel for students.",
  },
  {
    icon: Users,
    title: "Send volunteers",
    description: "Offer employees a way to mentor students, speak about their work, or judge student posters. We do a background check before volunteers start working with students.",
  },
  {
    icon: Building,
    title: "Host an event",
    description: "Provide a venue in the Triangle for a workshop, a cohort meeting, or the student showcase.",
  },
  {
    icon: Package,
    title: "Give in kind",
    description: "Donate equipment, software, printing, or refreshments for student programs.",
  },
  {
    icon: School,
    title: "Share with students",
    description: "For schools: tell students about YMRF programs, or invite us to talk with your STEM teachers and counselors.",
  },
]

export default function PartnersPage() {
  return (
    <>
      <PageHero
        title="Partner with YMRF"
        description="Companies, universities, schools, and community groups make student research possible. Here is how your organization can take part."
      />

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader title="Ways to partner" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ways.map((way) => (
              <InfoCard key={way.title} {...way} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <EmailCta
            title="Start a conversation"
            description="Tell us what your organization cares about and we will suggest a way to work together. We can send our tax-exemption letter on request."
            buttonLabel="Email us about partnering"
            subject="Partnering with YMRF"
            fields={["Name", "Organization", "What you have in mind", "Best way to reach you"]}
          />
        </div>
      </section>
    </>
  )
}
