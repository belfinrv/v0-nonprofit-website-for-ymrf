import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { BookOpen, Compass, FlaskConical, MessageCircle, Mic, PenLine, Presentation } from "lucide-react"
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
      "Share your work at the student showcase we are planning for the end of the year in the Research Triangle Park area, and get help preparing for conferences and competitions that accept high school research.",
  },
]

const weekly = [
  {
    icon: Mic,
    title: "Talks by researchers",
    description:
      "We plan to invite leading researchers in medicine and AI to talk about their work and answer questions. We will announce speakers as they confirm.",
  },
  {
    icon: BookOpen,
    title: "How to do research",
    description:
      "In other weeks, Dr. Belfin Robinson leads a session on how to conduct research, from reading papers to presenting results.",
  },
]

const oneOnOnes = {
  icon: MessageCircle,
  title: "Extra: 15-minute one-on-ones on request",
  description:
    "Outside the weekly call, students can ask for a short one-on-one with Dr. Robinson to fine-tune their research, depending on availability.",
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
    a: "About 15, so that every student gets real time with a mentor.",
  },
  {
    q: "What does it cost?",
    a: "There will be a fee on a sliding scale, and scholarships for students who need them. We will share the amounts before applications open.",
  },
  {
    q: "When does it run?",
    a: "Through 2027, with a one-hour online call every Saturday and one-to-one mentoring from March. We will email the start date to the interest list before applications open.",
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
        description="A small, year-long program for highly motivated high school students, with weekly online calls and a mentor. Students each take a research project from first question to finished presentation, with the goal of presenting at a top conference."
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
        <div className="container mx-auto px-4">
          <SectionHeader
            title="An hour together every week"
            description="Each Saturday call is either a talk by an invited researcher or a session on research skills."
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
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid md:grid-cols-[240px_1fr] gap-10 items-start">
            <Image
              src="/Belfin Robinson Vimala.jpg"
              alt="Dr. Belfin Robinson"
              width={240}
              height={300}
              className="w-60 aspect-[4/5] object-cover object-top rounded-xl mx-auto"
            />
            <div>
              <h2 className="text-3xl font-bold mb-4 text-[#0B3C5D]">Who leads the cohort</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Dr. Belfin Robinson, YMRF&apos;s Executive Director, has taught computer science students for more than
                  10 years, worked in industry for 4 years, and spent 5 years in research at UNC-Chapel Hill.
                </p>
                <p>
                  Dr. Robinson has a great passion for working with students and has personally trained many of them in research. At conferences such as AMIA, the American
                  Medical Informatics Association&apos;s meeting, Dr. Robinson met many high school students giving short
                  talks and presenting posters. The cohort brings that kind of training into one organized program.
                </p>
                <p className="text-sm">
                  YMRF runs the cohort. It is not a UNC-Chapel Hill or AMIA program.
                </p>
              </div>
            </div>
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
