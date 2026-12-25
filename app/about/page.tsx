import type { Metadata } from "next"
import Link from "next/link"
import { Container } from "@/components/layout/container"
import { PageIntro } from "@/components/layout/page-intro"
import { brand } from "@/lib/brand"

export const metadata: Metadata = {
  title: "About Us",
  description: `What ${brand.name} does, why it exists, and how it helps people share and find wishes.`,
}

export default function AboutPage() {
  return (
    <div className="pb-20">
      <PageIntro
        eyebrow="About Us"
        title="A clearer way to share a wish and to help with one"
        lede={`${brand.name} exists so a person can ask for something specific, and so someone else can understand that wish and decide whether to help.`}
      />
      <Container className="max-w-3xl space-y-5 text-[17px] leading-8">
        <h2 className="font-display text-2xl font-extrabold tracking-tight">What we do</h2>
        <p>
          {brand.name} is a wish platform. People describe something they would
          genuinely love to receive, such as books, a tool for their work, or an
          instrument they want to learn. Other people browse those wishes and
          choose one that fits what they can give.
        </p>
        <p>
          It is not a crowdfunding page, a cash appeal, or a contest over who has
          the hardest story. A wish should be specific enough to act on, and
          dignified enough that nobody has to beg.
        </p>

        <h2 className="pt-4 font-display text-2xl font-extrabold tracking-tight">
          The problem
        </h2>
        <p>
          Many people who want to help cannot tell what a request really needs.
          Many people who have a hope do not know how to describe it without
          oversharing. {brand.name} is built for that gap: clearer wishes, and a
          simpler way to find one that fits.
        </p>

        <h2 className="pt-4 font-display text-2xl font-extrabold tracking-tight">Mission</h2>
        <p>
          Help people share wishes with dignity, and help others give with
          confidence, in language anyone can understand.
        </p>

        <h2 className="pt-4 font-display text-2xl font-extrabold tracking-tight">Vision</h2>
        <p>
          A place where a wish can travel across borders without becoming a plea,
          and where help is a choice made with clear information.
        </p>

        <h2 className="pt-4 font-display text-2xl font-extrabold tracking-tight">
          How the AI helps
        </h2>
        <p>
          {brand.name} uses its checks to keep a wish clear. When you write a
          wish, it looks for a specific title, a plain description, and details
          that should stay private, such as an address or a request for cash.
          When you want to give, it narrows the list by category, place, and
          budget, so you see wishes that fit what you chose.
        </p>
        <p>
          The AI does not decide who deserves help, and it does not fulfil a wish
          on its own. You write the wish. You choose whether to give. The wishes
          you can browse today are examples, not requests from real people.
        </p>
        <p>
          Read{" "}
          <Link href="/trust-and-safety" className="font-semibold text-violet-text">
            Trust & Safety
          </Link>{" "}
          for the standards a wish should meet, or{" "}
          <Link href="/contact" className="font-semibold text-violet-text">
            contact us
          </Link>{" "}
          at {brand.email}.
        </p>
      </Container>
    </div>
  )
}
