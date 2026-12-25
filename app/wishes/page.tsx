import { Suspense } from "react"
import type { Metadata } from "next"
import { Container } from "@/components/layout/container"
import { PageIntro } from "@/components/layout/page-intro"
import { SkeletonGrid } from "@/components/wishes/skeletons"
import { WishExplorer } from "@/components/wishes/wish-explorer"
import { getWishes } from "@/lib/wishes"

export const metadata: Metadata = {
  title: "Discover wishes",
  description: "Find a wish by category, place, or budget.",
}

export default function WishesPage() {
  return (
    <div className="pb-20">
      <PageIntro
        eyebrow="Discover"
        title="Wishes from around the world"
        lede="Choose a category, a country, or a budget. WishloomAI narrows the list to wishes that fit what you can give."
      />
      <Container>
        <Suspense fallback={<SkeletonGrid />}>
          <WishExplorer wishes={getWishes()} variant="page" />
        </Suspense>
      </Container>
    </div>
  )
}
