import type { Metadata } from "next"
import { Faq } from "@/components/home/faq"
import { HowItWorks } from "@/components/home/how-it-works"
import { Container } from "@/components/layout/container"
import { PageIntro } from "@/components/layout/page-intro"
import { Button } from "@/components/ui/button"
import { brand } from "@/lib/brand"
import { discoverPath, makeWishPath } from "@/lib/navigation"

export const metadata: Metadata = {
  title: "How it works",
  description: `How ${brand.name} helps people write a wish and find one they can fulfil.`,
}

export default function HowItWorksPage() {
  return (
    <div className="pb-8">
      <PageIntro
        eyebrow="How it works"
        title="From a hope to a wish someone can act on"
        lede={`${brand.name} helps with the writing and the finding. You choose what to share, and you choose whether to help.`}
      />
      <HowItWorks />
      <Container className="flex flex-col gap-3 pb-8 sm:flex-row">
        <Button href={makeWishPath}>Make a Wish</Button>
        <Button href={discoverPath} variant="secondary">
          Discover Wishes
        </Button>
      </Container>
      <Faq />
    </div>
  )
}
