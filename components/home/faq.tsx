import { Container } from "@/components/layout/container"
import { Reveal } from "@/components/motion/reveal"
import { faqs } from "@/lib/faq"

export function Faq() {
  return (
    <section className="py-20 sm:py-24">
      <Container className="max-w-3xl">
        <Reveal>
          <p className="text-sm font-semibold text-violet-text">Questions</p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            Straight answers
          </h2>
        </Reveal>
        <div className="mt-10 space-y-4">
          {faqs.map((item) => (
            <details
              key={item.question}
              className="rounded-3xl border border-line bg-surface px-5 py-4"
            >
              <summary className="cursor-pointer font-display text-lg font-extrabold tracking-tight">
                {item.question}
              </summary>
              <p className="mt-3 text-sm leading-6 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  )
}
