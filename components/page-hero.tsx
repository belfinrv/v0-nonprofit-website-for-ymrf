import type { ReactNode } from "react"

interface PageHeroProps {
  title: string
  description: string
  children?: ReactNode
}

export function PageHero({ title, description, children }: PageHeroProps) {
  return (
    <section className="bg-gradient-to-br from-[#0B3C5D] to-[#0d4670] py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">{title}</h1>
        <p className="text-lg text-white/80 max-w-2xl mx-auto">{description}</p>
        {children && <div className="mt-8 flex flex-wrap justify-center gap-4">{children}</div>}
      </div>
    </section>
  )
}
