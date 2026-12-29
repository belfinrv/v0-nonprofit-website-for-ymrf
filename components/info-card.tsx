import type { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface InfoCardProps {
  icon: LucideIcon
  title: string
  description: string
}

export function InfoCard({ icon: Icon, title, description }: InfoCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="pt-6">
        <div className="w-12 h-12 rounded-lg bg-[#0B3C5D] flex items-center justify-center mb-4">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-[#0B3C5D] mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  )
}
