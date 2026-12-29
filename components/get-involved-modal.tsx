"use client"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { FlaskConical, GraduationCap, Handshake, Users, Building2 } from "lucide-react"
import Link from "next/link"

interface GetInvolvedModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const options = [
  {
    icon: FlaskConical,
    title: "Research Cohort",
    description: "High school students: join the interest list",
    href: "/research-cohort",
    color: "bg-[#1FB6A6]",
  },
  {
    icon: GraduationCap,
    title: "Student",
    description: "Apply for research programs, boot camps, and hackathons",
    href: "/programs",
    color: "bg-[#1FB6A6]",
  },
  {
    icon: Users,
    title: "Volunteer",
    description: "Mentor a student, give a talk, or judge posters",
    href: "/volunteers",
    color: "bg-[#0B3C5D]",
  },
  {
    icon: Handshake,
    title: "Partner",
    description: "Sponsor, host, or volunteer as an organization",
    href: "/partners",
    color: "bg-[#0B3C5D]",
  },
  {
    icon: Building2,
    title: "Contact Us",
    description: "Have questions? Reach out to our team",
    href: "/contact",
    color: "bg-[#F4C430]",
  },
]

export function GetInvolvedModal({ open, onOpenChange }: GetInvolvedModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-[#0B3C5D]">Get Involved with YMRF</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {options.map((option) => (
            <Link
              key={option.title}
              href={option.href}
              onClick={() => onOpenChange(false)}
              className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-[#1FB6A6] hover:bg-muted/50 transition-all group"
            >
              <div className={`${option.color} p-3 rounded-lg text-white group-hover:scale-105 transition-transform`}>
                <option.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{option.title}</h3>
                <p className="text-sm text-muted-foreground">{option.description}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center text-sm text-muted-foreground">
          <p>
            Questions?{" "}
            <Link href="/contact" onClick={() => onOpenChange(false)} className="text-[#1FB6A6] hover:underline">
              Contact us
            </Link>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
