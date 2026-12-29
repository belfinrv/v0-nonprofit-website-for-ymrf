import type { Metadata } from "next"
import {
  MapPin,
  Calendar,
  Clock,
  Users,
  Star,
  BookOpen,
  Code2,
  Blocks,
  Bot,
  FlaskConical,
  Wrench,
  Brain,
  Zap,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  ClipboardCheck,
  UserCheck,
  Phone,
  Stethoscope,
  Mail,
  CheckCircle2,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Young Minds STEM & Innovation Academy | Young Minds Research Foundation",
  description:
    "After-school STEM enrichment for grades K–5 at Scroggs Elementary in Chapel Hill, NC. Coding, robotics, engineering, and hands-on science. Monday–Friday, 2:40–5:15 PM. Register now.",
}

const REGISTER_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSc7SdkQCrtlQ6mjlGUvSEXuZpQFokUCacjEA4W9QZvzGWcBYQ/viewform?usp=dialog"

const curriculum = [
  { icon: Code2, title: "Scratch Coding", description: "Build games and animations while learning the fundamentals of programming logic." },
  { icon: Blocks, title: "LEGO® Engineering", description: "Design, build, and test working machines using hands-on LEGO® building sets." },
  { icon: Bot, title: "Robotics", description: "Program robots to move, sense, and solve real-world challenges." },
  { icon: FlaskConical, title: "Hands-on Science", description: "Explore chemistry, physics, and biology through fun, safe experiments." },
  { icon: Wrench, title: "Engineering Challenges", description: "Tackle design problems that spark creativity and critical thinking." },
  { icon: Brain, title: "AI Concepts", description: "Discover how artificial intelligence works through age-appropriate activities." },
  { icon: Zap, title: "Electronics", description: "Learn about circuits, sensors, and how everyday devices work." },
  { icon: BookOpen, title: "Homework Support", description: "Dedicated time and guidance to complete daily schoolwork." },
  { icon: HeartHandshake, title: "Teamwork & Leadership", description: "Collaborate on projects that build confidence and communication skills." },
]

const schedule = [
  { time: "2:40 PM", activity: "Arrival, attendance, homework, and snack" },
  { time: "3:00 PM", activity: "STEM activity or project work" },
  { time: "4:15 PM", activity: "Build, test, and collaborate" },
  { time: "4:50 PM", activity: "Cleanup, wrap-up, and dismissal by 5:15 PM" },
]

const benefits = [
  "Small class sizes",
  "Experienced STEM educators",
  "Hands-on learning",
  "Safe environment",
  "Project-based curriculum",
  "Weekly take-home projects",
  "Builds creativity",
  "Encourages teamwork",
]

const instructors = [
  {
    name: "STEM Lead Instructor",
    role: "Program Director",
    bio: "An experienced STEM educator who designs each week's hands-on lessons and leads classroom instruction with a passion for igniting curiosity in young learners.",
  },
  {
    name: "Robotics & Coding Mentor",
    role: "STEM Instructor",
    bio: "Guides students through coding and robotics projects, breaking down complex ideas into fun, achievable challenges for every skill level.",
  },
  {
    name: "Program Assistants",
    role: "Trained Volunteers",
    bio: "Our supportive team assists with homework help, small-group projects, and supervision to ensure every child receives personalized attention.",
  },
]

const safety = [
  { icon: ClipboardCheck, title: "Attendance Tracking", description: "Every student is checked in and accounted for throughout the program." },
  { icon: UserCheck, title: "Authorized Pickup", description: "Children are only released to parents or guardians on the approved pickup list." },
  { icon: Phone, title: "Emergency Contacts", description: "Emergency contact information is collected and kept on hand at all times." },
  { icon: Stethoscope, title: "Allergy & Medical Info", description: "Allergy and medical details are gathered during registration for each child's safety." },
  { icon: ShieldCheck, title: "Trained Staff", description: "Instructors and volunteers are trained, with background checks for staff and volunteers where applicable." },
  { icon: Mail, title: "Parent Communication", description: "Parents receive regular updates and important information via email." },
]

const faqs = [
  {
    q: "What grades can attend?",
    a: "The Young Minds STEM & Innovation Academy is open to students in grades K–5.",
  },
  {
    q: "When and where does the program meet?",
    a: "We meet Monday through Friday from 2:40 PM to 5:15 PM in the STEM Trailer at Scroggs Elementary School in Chapel Hill, NC. The program runs on regular school days through June 11, 2027.",
  },
  {
    q: "Does my child need prior STEM experience?",
    a: "Not at all! Our program welcomes all skill levels. Lessons are designed to meet children where they are and grow their confidence.",
  },
  {
    q: "Should my child bring a snack?",
    a: "Yes. Please send a snack each day, because we do not provide food. Some students have allergies, so please do not send anything containing peanuts or eggs.",
  },
  {
    q: "What is the daily schedule?",
    a: "Students arrive at 2:40 PM for homework and a snack, start their STEM activity at 3:00 PM, build and test from 4:15 PM, and are picked up by 5:15 PM.",
  },
  {
    q: "How do I register?",
    a: "Simply click any \"Register Now\" button on this page to complete our secure Google registration form.",
  },
  {
    q: "How will I hear about my child's progress?",
    a: "Parents receive communication via email, including program updates and important announcements.",
  },
]

export default function StemAcademyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#0B3C5D] to-[#0d4670] py-20 overflow-hidden">
        <div className="absolute inset-0 science-pattern" aria-hidden="true" />
        <div className="container mx-auto px-4 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F4C430]/20 text-[#F4C430] text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            After-School STEM Enrichment
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 text-balance">
            Young Minds STEM & Innovation Academy
          </h1>
          <p className="text-xl md:text-2xl text-[#1FB6A6] font-semibold mb-4">
            Learning Beyond the School Day
          </p>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
            Hands-on STEM enrichment designed for curious young minds.
          </p>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-white/80 text-sm mb-10">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#1FB6A6]" />
              Grades K–5
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#1FB6A6]" />
              Monday–Friday | 2:40 PM – 5:15 PM
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#1FB6A6]" />
              Scroggs Elementary School
            </div>
          </div>

          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#F4C430] hover:bg-[#e0b420] text-[#0B3C5D] text-lg font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            <Star className="w-5 h-5" />
            Register Now
          </a>
        </div>
      </section>

      {/* About the Program */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase bg-[#1FB6A6]/10 text-[#1FB6A6] rounded-full mb-4">
            About the Program
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-6">
            Where Curiosity Meets Discovery
          </h2>
          <p className="text-muted-foreground text-lg mb-4">
            Young Minds STEM & Innovation Academy is an after-school STEM enrichment program offered by
            Young Minds Research Foundation, a North Carolina 501(c)(3) nonprofit organization.
          </p>
          <p className="text-muted-foreground text-lg">
            Our program combines coding, engineering, robotics, science, creativity, and project-based
            learning to help students develop confidence, critical thinking, and problem-solving skills
            in a fun and supportive environment.
          </p>
        </div>
      </section>

      {/* What Students Will Learn */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase bg-[#F4C430]/10 text-[#F4C430] rounded-full mb-4">
              Curriculum
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-4">
              What Students Will Learn
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A rich, hands-on curriculum that turns everyday curiosity into real STEM skills.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {curriculum.map((item) => (
              <div
                key={item.title}
                className="group p-6 rounded-xl border border-border bg-card hover:shadow-lg hover:border-[#1FB6A6]/40 transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-lg bg-[#1FB6A6]/10 flex items-center justify-center mb-4 group-hover:bg-[#1FB6A6] transition-colors">
                  <item.icon className="w-6 h-6 text-[#1FB6A6] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-[#0B3C5D] mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Schedule */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase bg-[#1FB6A6]/10 text-[#1FB6A6] rounded-full mb-4">
              Daily Schedule
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-4">
              A Day at the Academy
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Every afternoon balances homework, learning, hands-on projects, and fun.
            </p>
          </div>

          <div className="max-w-2xl mx-auto rounded-xl border border-border overflow-hidden">
            {schedule.map((row, i) => (
              <div
                key={row.time}
                className={`flex items-center gap-4 px-6 py-4 ${
                  i % 2 === 0 ? "bg-muted/40" : "bg-card"
                }`}
              >
                <div className="flex items-center gap-2 w-32 shrink-0 font-semibold text-[#0B3C5D]">
                  <Clock className="w-4 h-4 text-[#1FB6A6] shrink-0" />
                  {row.time}
                </div>
                <div className="text-muted-foreground">{row.activity}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Parents Love Our Program */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase bg-[#F4C430]/10 text-[#F4C430] rounded-full mb-4">
              Benefits
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-4">
              Why Parents Love Our Program
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card"
              >
                <CheckCircle2 className="w-5 h-5 text-[#1FB6A6] shrink-0" />
                <span className="text-sm font-medium text-[#0B3C5D]">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instructors */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase bg-[#1FB6A6]/10 text-[#1FB6A6] rounded-full mb-4">
              Meet the Team
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-4">
              Our Instructors
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Passionate, experienced educators dedicated to helping every child thrive.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {instructors.map((person) => (
              <div
                key={person.name}
                className="text-center p-8 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#0B3C5D] to-[#1FB6A6] flex items-center justify-center mx-auto mb-4">
                  <Users className="w-9 h-9 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-[#0B3C5D]">{person.name}</h3>
                <p className="text-sm text-[#1FB6A6] font-medium mb-3">{person.role}</p>
                <p className="text-sm text-muted-foreground">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Supervision */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase bg-[#F4C430]/10 text-[#F4C430] rounded-full mb-4">
              Safety First
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-4">
              Safety & Supervision
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Your child's safety is our highest priority. Here's how we keep every student secure.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {safety.map((item) => (
              <div key={item.title} className="flex gap-4 p-6 rounded-xl border border-border bg-card">
                <div className="w-11 h-11 rounded-lg bg-[#0B3C5D]/5 flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-[#0B3C5D]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#0B3C5D] mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase bg-[#1FB6A6]/10 text-[#1FB6A6] rounded-full mb-4">
              Questions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-border bg-card p-6 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer font-semibold text-[#0B3C5D] list-none">
                  {faq.q}
                  <svg
                    className="w-5 h-5 text-[#1FB6A6] shrink-0 transition-transform group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-4 text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-[#0B3C5D] to-[#0d4670] relative overflow-hidden">
        <div className="absolute inset-0 science-pattern" aria-hidden="true" />
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Give Your Child a Head Start in STEM
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
            Spots are limited to keep our class sizes small. Reserve your child's place in the
            Young Minds STEM & Innovation Academy today.
          </p>
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#F4C430] hover:bg-[#e0b420] text-[#0B3C5D] text-lg font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            <Star className="w-5 h-5" />
            Register Now
          </a>
          <p className="text-white/60 text-sm mt-4">Registration opens our secure Google Form.</p>
        </div>
      </section>
    </>
  )
}
