export interface YmrfEvent {
  title: string
  date: string
  location: string
  type: "Conference" | "Talk" | "Boot Camp" | "Workshop"
  format: "Virtual" | "In-Person" | "Hybrid"
  description: string
}

/** Listed on the Events page; the first three also appear on the home page. */
export const events: YmrfEvent[] = [
  {
    title: "Student Research Showcase",
    date: "December 2027, date to be announced",
    location: "Research Triangle Park area, NC",
    type: "Conference",
    format: "Hybrid",
    description:
      "Student researchers present posters and short talks, and get feedback from volunteer reviewers and judges.",
  },
  {
    title: "Virtual Research Talks",
    date: "Dates to be announced",
    location: "Online",
    type: "Talk",
    format: "Virtual",
    description: "Researchers talk about their work and how they got started, with time for student questions.",
  },
  {
    title: "Python for Research Boot Camp",
    date: "Date to be announced",
    location: "Online",
    type: "Boot Camp",
    format: "Virtual",
    description: "Python fundamentals, data analysis with pandas, and charts with matplotlib for research projects.",
  },
  {
    title: "Scientific Writing Workshop",
    date: "Date to be announced",
    location: "Online",
    type: "Workshop",
    format: "Virtual",
    description: "How to write a clear abstract, paper, and presentation, with feedback on your own work.",
  },
]
