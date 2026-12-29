import { Mail } from "lucide-react"
import { CONTACT_EMAIL, mailto } from "@/lib/mailto"

interface EmailCtaProps {
  title: string
  description: string
  buttonLabel: string
  subject: string
  /** Prompts placed in the email body for the sender to fill in. */
  fields: string[]
}

export function EmailCta({ title, description, buttonLabel, subject, fields }: EmailCtaProps) {
  return (
    <div className="max-w-2xl mx-auto p-8 rounded-xl bg-card border border-border shadow-sm text-center">
      <h3 className="text-xl font-semibold text-[#0B3C5D] mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-lg mx-auto">{description}</p>
      <ul className="text-sm text-muted-foreground text-left max-w-sm mx-auto mb-6 list-disc pl-5 space-y-1">
        {fields.map((field) => (
          <li key={field}>{field}</li>
        ))}
      </ul>
      <a
        href={mailto(
          subject,
          fields.map((field) => `${field}: `),
        )}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B3C5D] hover:bg-[#0a3250] text-white font-medium transition-colors"
      >
        <Mail className="w-5 h-5" />
        {buttonLabel}
      </a>
      <p className="text-sm text-muted-foreground mt-4">Or write to us at {CONTACT_EMAIL}.</p>
    </div>
  )
}
