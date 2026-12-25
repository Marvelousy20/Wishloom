import { Container } from "@/components/layout/container"
import { Reveal } from "@/components/motion/reveal"

const helps = [
  {
    title: "Write a clearer wish",
    body: "WishloomAI checks a wish for a specific title, a plain description, and the details that should stay private. You still write the wish in your own words.",
  },
  {
    title: "Find a wish that fits",
    body: "Choose a category, a country, or a budget. The list narrows to wishes that match, so you can spend your attention on the ones you can actually help with.",
  },
  {
    title: "Decide with the facts",
    body: "Each wish shows what it is, roughly what it costs, and who it is for. Wishes are not ranked by who sounds most in need, and AI does not choose a recipient for you.",
  },
]

export function AiGuidance() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <p className="text-sm font-semibold text-violet-text">How WishloomAI helps</p>
          <h2 className="mt-2 max-w-2xl font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            Clearer wishes. Better matches. Your decision.
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
            The hard part is knowing what to ask for, and knowing which wish you
            can help with. WishloomAI does that sorting in plain language, and
            leaves the choice with you.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {helps.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08} className="h-full">
              <article className="h-full rounded-3xl border border-line bg-surface p-6">
                <p className="text-sm font-semibold text-muted">0{index + 1}</p>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
