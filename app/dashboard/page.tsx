import type { Metadata } from "next"
import { SettingsPanel } from "@/components/dashboard/settings-panel"
import { Spark } from "@/components/decor/shapes"
import { Container } from "@/components/layout/container"
import { PageIntro } from "@/components/layout/page-intro"
import { Note } from "@/components/ui/note"
import { Button } from "@/components/ui/button"
import { brand } from "@/lib/brand"

export const metadata: Metadata = {
  title: "Dashboard",
  description: `Your wishes, gifts, and privacy settings on ${brand.name}.`,
}

const panels = [
  {
    title: "My wishes",
    body: "Wishes you publish will live here, with a clear status for each one.",
  },
  {
    title: "Fulfilled wishes",
    body: "When a wish has been fulfilled, it will move here.",
  },
  {
    title: "Wishes I have helped",
    body: "Gifts you choose to make will be listed here once an account can keep that record.",
  },
]

export default function DashboardPage() {
  return (
    <div className="pb-20">
      <PageIntro
        eyebrow="Your space"
        title="A quiet place for your wishes"
        lede="This is where your wishes and the gifts you help with will sit, once you can sign in."
      />
      <Container className="space-y-8">
        <Note>
          You are not signed in, so these lists are empty. You can still write a
          wish or browse wishes, or email {brand.email}.
        </Note>
        <div className="grid gap-4 md:grid-cols-3">
          {panels.map((panel) => (
            <article key={panel.title} className="rounded-3xl border border-line bg-surface p-5">
              <Spark className="h-5 w-5 text-coral" />
              <h2 className="mt-4 font-display text-xl font-extrabold tracking-tight">
                {panel.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">{panel.body}</p>
              <p className="mt-4 text-sm font-semibold text-ink">Nothing here yet</p>
            </article>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="/make-a-wish" variant="secondary">
            Make a wish
          </Button>
          <Button href="/wishes">Discover wishes</Button>
        </div>
        <SettingsPanel />
      </Container>
    </div>
  )
}
