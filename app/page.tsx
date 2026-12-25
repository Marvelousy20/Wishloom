import { Suspense } from "react"
import { AiGuidance } from "@/components/home/ai-guidance"
import { ClosingCta } from "@/components/home/closing-cta"
import { Faq } from "@/components/home/faq"
import { GivingSection } from "@/components/home/giving-section"
import { Hero } from "@/components/home/hero"
import { HowItWorks } from "@/components/home/how-it-works"
import { ImpactStrip } from "@/components/home/impact-strip"
import { Container } from "@/components/layout/container"
import { Reveal } from "@/components/motion/reveal"
import { SkeletonGrid } from "@/components/wishes/skeletons"
import { WishExplorer } from "@/components/wishes/wish-explorer"
import { getFeaturedWishes, getWishes } from "@/lib/wishes"

export default function HomePage() {
  const wishes = getWishes()

  return (
    <>
      <Hero wishes={getFeaturedWishes()} />
      <ImpactStrip />
      <section id="discover" className="scroll-mt-24 py-20 sm:py-28">
        <Container>
          <Reveal>
            <p className="text-sm font-semibold text-violet-text">Discover</p>
            <h2 className="mt-2 max-w-xl font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
              Find a wish that fits
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
              Search by what the wish is, where it is, or what it costs.
              WishloomAI keeps the list to wishes that match what you chose.
            </p>
          </Reveal>
          <div className="mt-10">
            <Suspense fallback={<SkeletonGrid count={6} />}>
              <WishExplorer wishes={wishes} variant="home" />
            </Suspense>
          </div>
        </Container>
      </section>
      <AiGuidance />
      <HowItWorks />
      <GivingSection />
      <Faq />
      <ClosingCta />
    </>
  )
}
