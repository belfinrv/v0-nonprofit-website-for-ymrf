import type { Metadata } from "next"
import { SectionHeader } from "@/components/section-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Laptop,
  Presentation,
  Clock,
  Users,
  CheckCircle2,
} from "lucide-react"
import Link from "next/link"
import { EmailCta } from "@/components/email-cta"

export const metadata: Metadata = {
  title: "Programs | Young Minds Research Foundation",
  description:
    "Explore YMRF's research cohort, after-school STEM Academy, STEM boot camps, and student research showcase.",
}

const bootcampTopics = [
  { title: "Python for Research", description: "Data manipulation, analysis, and visualization using Python." },
  { title: "Intro to AI", description: "Fundamentals of machine learning and neural networks." },
  { title: "Scientific Writing", description: "Research papers, abstracts, and presentation skills." },
  { title: "Data Visualization", description: "Creating impactful charts and visual narratives." },
]

const faqItems = [
  {
    question: "Who can apply to YMRF programs?",
    answer:
      "Our research programs are for high school students in grades 9 to 12, and no earlier research experience is needed. Our after-school STEM Academy at Scroggs Elementary is for grades K to 5.",
  },
  {
    question: "How much do programs cost?",
    answer:
      "YMRF is committed to accessibility. Costs vary by program, and we offer need-based scholarships for all paid programs. Financial circumstances should never be a barrier to participating.",
  },
  {
    question: "What is the time commitment?",
    answer:
      "The research cohort runs through 2027 with an online call every Saturday. The STEM Academy meets after school, Monday to Friday. Boot camps are intensive 1-2 week sessions.",
  },
  {
    question: "Are programs virtual or in-person?",
    answer:
      "We offer both. The research cohort meets online, and the STEM Academy meets in person at Scroggs Elementary. Boot camps and events may be hybrid or in-person depending on location. Check individual program listings for details.",
  },
  {
    question: "Do participants receive certificates or awards?",
    answer:
      "Yes! All program completers receive certificates of completion. Outstanding participants may receive awards, recognition at our events, and letters of recommendation from mentors for college applications.",
  },
]

export default function ProgramsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0B3C5D] to-[#0d4670] py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Programs</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            A mentored research cohort for high school students, after-school STEM for grades K to 5, and boot camps.
          </p>
        </div>
      </section>

      {/* Programs with their own pages */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-6">
          {[
            {
              title: "Student Research Cohort",
              text: "Grades 9 to 12. A small, year-long program for 2027 with weekly online calls and a mentor. The interest form is open.",
              href: "/research-cohort",
              label: "About the cohort",
            },
            {
              title: "Young Minds STEM & Innovation Academy",
              text: "Grades K to 5. After-school coding, robotics, engineering, and science at Scroggs Elementary in Chapel Hill.",
              href: "/stem-academy",
              label: "About the STEM Academy",
            },
          ].map((program) => (
            <Card key={program.href} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <h2 className="text-xl font-bold text-[#0B3C5D] mb-2">{program.title}</h2>
                <p className="text-muted-foreground mb-6">{program.text}</p>
                <Button asChild className="bg-[#1FB6A6] hover:bg-[#1a9e90] text-white">
                  <Link href={program.href}>{program.label}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* STEM Boot Camps */}
      <section id="bootcamps" className="py-20 bg-muted/50 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-[#1FB6A6] flex items-center justify-center">
                  <Laptop className="w-6 h-6 text-white" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-[#0B3C5D] mb-4">STEM Boot Camps</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Intensive 1-2 week training programs designed to build specific technical skills. Whether you want to
                learn Python, understand AI fundamentals, or master scientific writing, our boot camps provide focused,
                hands-on learning.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-[#1FB6A6]" />
                  <span>1-2 weeks intensive</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-[#1FB6A6]" />
                  <span>Small group sessions</span>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {bootcampTopics.map((topic) => (
                <Card key={topic.title} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <h3 className="font-semibold text-[#0B3C5D] mb-2">{topic.title}</h3>
                    <p className="text-sm text-muted-foreground">{topic.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Student Research Conference */}
      <section id="conference" className="py-20 bg-[#0B3C5D] scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="aspect-video rounded-xl overflow-hidden bg-white/10 flex items-center justify-center">
                <img
                  src="/student-presenting-research-poster-at-science-conf.jpg"
                  alt="Student presenting research"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
                  <Presentation className="w-6 h-6 text-white" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Student Research Showcase</h2>
              <p className="text-white/80 mb-6 leading-relaxed">
                We are planning our first student research showcase for December 2027 in the Research Triangle Park
                area. Student researchers will present their work and get feedback from volunteer reviewers and judges.
              </p>

              <div className="space-y-3">
                {[
                  "Student posters",
                  "Short talks",
                  "Feedback from reviewers and judges",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-sm text-white/70">
                    <CheckCircle2 className="w-4 h-4 text-[#1FB6A6] mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <Button asChild className="mt-8 bg-[#1FB6A6] hover:bg-[#1a9e90] text-white">
                <Link href="/events">See planned events</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Apply Now"
            title="Start Your Research Journey"
            description="Tell us which program interests you and we will reply with next steps."
          />

          <EmailCta
            title="Apply by email"
            description="Send us a short email to apply. If you are under 18, please copy a parent or guardian."
            buttonLabel="Email your application"
            subject="Student application"
            fields={["Student first name", "Grade", "School", "Parent or guardian name and email", "Program", "Why you are interested"]}
          />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-muted/50 scroll-mt-20">
        <div className="container mx-auto px-4">
          <SectionHeader badge="FAQ" title="Frequently Asked Questions" />

          <div className="max-w-3xl mx-auto mt-12">
            <Accordion type="single" collapsible className="space-y-4">
              {faqItems.map((item, idx) => (
                <AccordionItem
                  key={idx}
                  value={`item-${idx}`}
                  className="bg-background rounded-lg border border-border px-6"
                >
                  <AccordionTrigger className="text-left font-semibold text-[#0B3C5D] hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  )
}
