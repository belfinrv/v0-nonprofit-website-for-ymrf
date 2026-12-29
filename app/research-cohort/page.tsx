import type { Metadata } from "next"
import Link from "next/link"
import { Compass, FlaskConical, PenLine, Presentation } from "lucide-react"
import { EmailCta } from "@/components/email-cta"
import { InfoCard } from "@/components/info-card"
import { PageHero } from "@/components/page-hero"
import { SectionHeader } from "@/components/section-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Student Research Cohort | Young Minds Research Foundation",
  description:
    "A year-long, mentored research cohort for about 15 high school students, based in the Research Triangle. Develop a project, write an abstract, and present your work.",
}

const stages = [
  {
    icon: Compass,
    title: "Find a question",
    description: "Use our weekly calls to turn an interest into a question you can realistically investigate.",
  },
  {
    icon: FlaskConical,
    title: "Do the research",
    description: "Plan your method, gather and analyze evidence, and work one-to-one with a mentor from March.",
  },
  {
    icon: PenLine,
    title: "Write it up",
    description: "Draft an abstract and a poster, with feedback from your mentor before you submit anything.",
  },
  {
    icon: Presentation,
    title: "Present it",
    description:
      "Share your work at the student showcase we are planning for the end of the year in the Research Triangle Park area, and get help finding other conferences and competitions that accept high school research.",
  },
]

const faqs = [
  {
    q: "Who is it for?",
    a: "High school students in grades 9 to 12. You do not need earlier research experience.",
  },
  {
    q: "How many students take part?",
    a: "About 15, so that every student gets real time with a mentor.",
  },
  {
    q: "What does it cost?",
    a: "There will be a fee on a sliding scale, and scholarships for students who need them. We will share the amounts before applications open.",
  },
  {
    q: "When does it run?",
    a: "Through 2027, with online calls every Saturday and one-to-one mentoring from March. We will email the start date to the interest list before applications open.",
  },
  {
    q: "Will my project be accepted at a conference?",
    a: "We help you prepare and submit, but each conference makes its own decisions.",
  },
]

export default function ResearchCohortPage() {
  return (
    <>
      <PageHero
        title="Student Research Cohort"
        description="A small, year-long program for high school students, with weekly online calls and a mentor. Students each take a research project from first question to finished presentation."
      >
        <Button asChild size="lg" className="bg-[#F4C430] hover:bg-[#e0b420] text-[#0B3C5D]">
          <a href="#interest">Join the interest list</a>
        </Button>
      </PageHero>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader title="What you will do" description="Every student works through the same four stages." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stages.map((stage) => (
              <InfoCard key={stage.title} {...stage} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 max-w-3xl">
          <SectionHeader title="Common questions" />
          <dl className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="p-6 rounded-xl bg-card border border-border">
                <dt className="font-semibold text-[#0B3C5D] mb-2">{faq.q}</dt>
                <dd className="text-muted-foreground">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="interest" className="py-20 bg-background scroll-mt-16">
        <div className="container mx-auto px-4">
          <EmailCta
            title="Join the interest list"
            description="Send us a short email and we will write back when applications open. If you are under 18, please copy a parent or guardian."
            buttonLabel="Email us about the cohort"
            subject="Research cohort interest"
            fields={["Student first name", "Grade", "School", "Parent or guardian name and email", "Topics you are curious about"]}
          />
          <p className="text-center text-muted-foreground mt-8">
            Are you a researcher who could guide a student?{" "}
            <Link href="/volunteers" className="text-[#0B3C5D] font-medium underline underline-offset-4">
              See how to volunteer
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
