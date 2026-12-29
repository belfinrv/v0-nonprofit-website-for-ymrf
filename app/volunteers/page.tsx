import type { Metadata } from "next"
import Link from "next/link"
import { CalendarCheck, ClipboardCheck, Mic, Users } from "lucide-react"
import { EmailCta } from "@/components/email-cta"
import { InfoCard } from "@/components/info-card"
import { PageHero } from "@/components/page-hero"
import { SectionHeader } from "@/components/section-header"

export const metadata: Metadata = {
  title: "Volunteer | Young Minds Research Foundation",
  description:
    "Volunteer with YMRF as a research mentor, guest speaker, poster reviewer, judge, or event helper for student researchers.",
}

const roles = [
  {
    icon: Users,
    title: "Research mentor",
    description:
      "Guide a high school student through a project, from choosing a question to presenting the result. Suited to graduate students, postdocs, faculty, and industry researchers.",
  },
  {
    icon: Mic,
    title: "Guest speaker",
    description:
      "Give a talk about your research and how you got there. Virtual talks are welcome, so you can take part from anywhere in the world.",
  },
  {
    icon: ClipboardCheck,
    title: "Reviewer or judge",
    description:
      "Read student abstracts, give feedback on posters, or judge presentations at our student showcase. A good fit if you have only a few hours.",
  },
  {
    icon: CalendarCheck,
    title: "Event helper",
    description: "Help with setup, check-in, and running the day at workshops and student events.",
  },
]

const steps = [
  "Email us with the role you are interested in and a little about your background.",
  "We talk through what you would like to do and the time you have.",
  "Volunteers who work directly with students complete our screening steps before they start.",
  "We match you with a student, a talk, or an event.",
]

export default function VolunteersPage() {
  return (
    <>
      <PageHero
        title="Volunteer with YMRF"
        description="Give a student their first real look at research. There are roles for a few hours or for a whole project."
      />

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader title="Ways to help" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {roles.map((role) => (
              <InfoCard key={role.title} {...role} />
            ))}
          </div>
          <p className="text-center text-muted-foreground mt-10">
            Interested in mentoring?{" "}
            <Link href="/mentors" className="text-[#0B3C5D] font-medium underline underline-offset-4">
              Read more about the mentor role
            </Link>
          </p>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 max-w-2xl">
          <SectionHeader title="How it works" />
          <ol className="space-y-4">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#F4C430] text-[#0B3C5D] font-bold flex items-center justify-center">
                  {index + 1}
                </span>
                <span className="text-muted-foreground pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <EmailCta
            title="Offer your time"
            description="Tell us a little about yourself and we will reply with next steps."
            buttonLabel="Email us to volunteer"
            subject="Volunteering with YMRF"
            fields={["Name", "Organization and role", "How you would like to help", "Research field", "Time you have available"]}
          />
        </div>
      </section>
    </>
  )
}
