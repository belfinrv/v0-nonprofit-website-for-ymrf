import type { Metadata } from "next"
import { GraduationCap, Heart, Presentation, TestTube } from "lucide-react"
import { InfoCard } from "@/components/info-card"
import { PageHero } from "@/components/page-hero"
import { SectionHeader } from "@/components/section-header"
import { Button } from "@/components/ui/button"
import { EIN, donationsOpen, monthlyGifts, oneTimeUrl } from "@/lib/donations"
import { CONTACT_EMAIL, mailto } from "@/lib/mailto"

export const metadata: Metadata = {
  title: "Donate | Young Minds Research Foundation",
  description: "Support mentored research for students through Young Minds Research Foundation, a 501(c)(3) nonprofit.",
  robots: donationsOpen ? undefined : { index: false },
}

const uses = [
  {
    icon: TestTube,
    title: "Research supplies",
    description: "Materials, software, and equipment that students need for their projects.",
  },
  {
    icon: GraduationCap,
    title: "Student scholarships",
    description: "Help for students whose families could not otherwise take part.",
  },
  {
    icon: Presentation,
    title: "Presenting their work",
    description: "Poster printing, conference travel, and a student research showcase.",
  },
]

export default function DonatePage() {
  return (
    <>
      <PageHero
        title="Support Young Researchers"
        description="Your gift helps students take on real research with a mentor beside them."
      />

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto p-8 rounded-xl bg-card border border-border shadow-sm text-center">
            <Heart className="w-10 h-10 text-[#1FB6A6] mx-auto mb-4" />
            {oneTimeUrl ? (
              <>
                <h2 className="text-2xl font-bold text-[#0B3C5D] mb-3">Make a gift</h2>
                <p className="text-muted-foreground mb-6">
                  Choose any amount. Payment is handled securely by Stripe and goes to YMRF.
                </p>
                <Button asChild size="lg" className="bg-[#F4C430] hover:bg-[#e0b420] text-[#0B3C5D] text-base">
                  <a href={oneTimeUrl}>Give once</a>
                </Button>
                {monthlyGifts.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-border">
                    <h3 className="font-semibold text-[#0B3C5D] mb-4">Or give every month</h3>
                    <div className="flex flex-wrap justify-center gap-3">
                      {monthlyGifts.map((gift) => (
                        <Button key={gift.amount} asChild variant="outline" size="lg">
                          <a href={gift.url}>${gift.amount} a month</a>
                        </Button>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      To change or stop a monthly gift, email {CONTACT_EMAIL}.
                    </p>
                  </div>
                )}
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-[#0B3C5D] mb-3">Online giving is not open yet</h2>
                <p className="text-muted-foreground mb-6">
                  We are setting it up now. If you have a question about supporting YMRF, please write to us.
                </p>
                <Button asChild size="lg" className="bg-[#0B3C5D] hover:bg-[#0a3250] text-white">
                  <a href={mailto("Supporting YMRF")}>Email us</a>
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeader title="What gifts support" />
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {uses.map((use) => (
              <InfoCard key={use.title} {...use} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-2xl text-sm text-muted-foreground space-y-4">
          <h2 className="text-lg font-semibold text-[#0B3C5D]">Tax information</h2>
          <p>
            Young Minds Research Foundation, Inc. is a 501(c)(3) nonprofit organization, EIN {EIN}. Donations are
            tax-deductible to the extent allowed by law. Program tuition and fees are not donations.
          </p>
          <p>For company matching gifts, gifts of equipment, or a copy of our tax-exemption letter, email {CONTACT_EMAIL}.</p>
        </div>
      </section>
    </>
  )
}
