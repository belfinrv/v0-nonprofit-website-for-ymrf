import { Bell, Calendar, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { events } from "@/lib/events"
import { mailto } from "@/lib/mailto"

export function EventsGrid() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {events.map((event) => (
            <Card key={event.title}>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 text-xs font-medium bg-[#1FB6A6]/10 text-[#0B3C5D] rounded-md">
                    {event.type}
                  </span>
                  <span className="px-2 py-1 text-xs font-medium bg-[#0B3C5D]/10 text-[#0B3C5D] rounded-md">
                    {event.format}
                  </span>
                </div>
                <CardTitle className="text-lg text-[#0B3C5D]">{event.title}</CardTitle>
                <CardDescription>{event.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <div className="space-y-2 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#0B3C5D]" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#0B3C5D]" />
                    {event.location}
                  </div>
                </div>
                <Button asChild className="w-full bg-[#0B3C5D] hover:bg-[#0a3250] text-white">
                  <a href={mailto(`Tell me about: ${event.title}`, ["Name: ", "I am a (student, parent, teacher, volunteer): "])}>
                    <Bell className="w-4 h-4" />
                    Email me the date
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
