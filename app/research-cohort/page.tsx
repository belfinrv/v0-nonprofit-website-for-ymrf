import type { Metadata } from "next"
import Link from "next/link"
import { BookOpen, Compass, FlaskConical, MessageCircle, Mic, PenLine, Presentation } from "lucide-react"
import { InfoCard } from "@/components/info-card"
import { PageHero } from "@/components/page-hero"
import { SectionHeader } from "@/components/section-header"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Student Research Cohort | Young Minds Research Foundation",
  description:
    "A year-long, mentored research cohort for about 25 high school students, based in the Research Triangle. Develop a project, write an abstract, and present your work.",
}

const INTEREST_FORM_URL = "https://forms.gle/MVj4VotSZUDhw8Ue8"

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
      "Share your work at the student showcase we are planning for the end of the year in the Research Triangle Park area, and get help preparing for conferences and competitions that accept high school research.",
  },
]

const weekly = [
  {
    icon: Mic,
    title: "Talks by invited speakers",
    description:
      "We plan to invite doctors, top researchers and scientists in medicine and AI to talk about their work and answer questions. We will announce speakers as they confirm.",
  },
  {
    icon: BookOpen,
    title: "How to do research",
    description:
      "In other weeks, we plan for researchers, scientists, medical students and PhD students to lead sessions on how to conduct research, from reading papers to presenting results.",
  },
]

const oneOnOnes = {
  icon: MessageCircle,
  title: "Extra: 15-minute one-on-ones on request",
  description:
    "Outside the weekly call, students can ask for a short one-on-one with the program lead to fine-tune their research, depending on availability.",
}

const faqs = [
  {
    q: "Who is it for?",
    a: "Highly motivated high school students in grades 9 to 12. You do not need earlier research experience.",
  },
  {
    q: "Do I need to live near the Research Triangle?",
    a: "No. The calls and mentoring are online, so students elsewhere in the US and in other countries can take part.",
  },
  {
    q: "How many students take part?",
    a: "About 25, so that every student gets real time with a mentor.",
  },
  {
    q: "What does it cost?",
    a: "There will be a fee on a sliding scale, and scholarships for students who need them. We will share the amounts before applications open.",
  },
  {
    q: "When does it run?",
    a: "Through 2027, with a one-hour online call every Saturday and one-to-one mentoring from March. We will email the start date to everyone who fills in the interest form before applications open.",
  },
  {
    q: "Will my project be accepted at a conference?",
    a: "That is the goal, but each conference makes its own decisions. High school students already give talks and present posters at conferences such as AMIA, the American Medical Informatics Association's meeting. We help you prepare and submit.",
  },
]

export default function ResearchCohortPage() {
  return (
    <>
      <PageHero
        title="Student Research Cohort"
        description="A small, year-long program for highly motivated high school students, with weekly online calls and a mentor. Students each take a research project from first question to finished presentation, with the goal of presenting at a top conference."
      >
        <Button asChild size="lg" className="bg-[#F4C430] hover:bg-[#e0b420] text-[#0B3C5D]">
          <a href={INTEREST_FORM_URL} target="_blank" rel="noopener noreferrer">
            Fill in the interest form
          </a>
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
        <div className="container mx-auto px-4">
          <SectionHeader
            title="An hour together every week"
            description="We plan for doctors, top researchers, scientists, medical students and PhD students to lead the Saturday calls, with a talk or a session on research skills each week."
          />
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {weekly.map((item) => (
                <InfoCard key={item.title} {...item} />
              ))}
            </div>
            <div className="mt-10 pt-10 border-t border-border">
              <InfoCard {...oneOnOnes} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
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

      <section id="interest" className="py-20 bg-muted/50 scroll-mt-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto p-8 rounded-xl bg-card border border-border shadow-sm text-center">
            <h2 className="text-2xl font-semibold text-[#0B3C5D] mb-3">Tell us you are interested</h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
              Fill in our short Google Form and we will email you when applications open. A parent or guardian can fill
              it in, or a student aged 13 or older with their permission. It is not an application and does not reserve
              a place.
            </p>
            <Button asChild size="lg" className="bg-[#0B3C5D] hover:bg-[#0a3250] text-white">
              <a href={INTEREST_FORM_URL} target="_blank" rel="noopener noreferrer">
                Open the interest form
              </a>
            </Button>
          </div>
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
