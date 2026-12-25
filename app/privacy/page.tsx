import type { Metadata } from "next"
import { Container } from "@/components/layout/container"
import { PageIntro } from "@/components/layout/page-intro"
import { brand } from "@/lib/brand"

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${brand.name} handles the information you share on this site.`,
}

export default function PrivacyPage() {
  return (
    <div className="pb-20">
      <PageIntro
        eyebrow="Privacy"
        title="What we keep, and what stays with you"
        lede={`${brand.name} collects only what a page needs in order to work. This notice describes the site as it operates today.`}
      />
      <Container className="max-w-3xl space-y-5 text-[17px] leading-8">
        <h2 className="font-display text-2xl font-extrabold tracking-tight">Browsing</h2>
        <p>
          You can read wishes without an account. The wishes on the site are
          examples stored with the website. Browsing them does not create a
          profile.
        </p>

        <h2 className="pt-4 font-display text-2xl font-extrabold tracking-tight">
          What stays in your browser
        </h2>
        <p>
          If you choose light or dark mode, that choice is saved in this browser
          so the site can follow it next time. Wish drafts, photos you attach to
          a draft, sign-in fields, and dashboard settings stay on the page for
          the visit. They are not sent to {brand.name}, and they are not sent to
          an AI provider.
        </p>

        <h2 className="pt-4 font-display text-2xl font-extrabold tracking-tight">
          Messages you send
        </h2>
        <p>
          The contact form and a wish report send the name, email, subject, and
          message you enter to {brand.name} so they can be delivered to{" "}
          {brand.email}. If delivery fails, the site tells you the message was
          not sent. Do not include payment details, a home address, or someone
          else&apos;s private information.
        </p>

        <h2 className="pt-4 font-display text-2xl font-extrabold tracking-tight">Payments</h2>
        <p>
          {brand.name} does not ask for card numbers and does not process
          payments.
        </p>

        <h2 className="pt-4 font-display text-2xl font-extrabold tracking-tight">Questions</h2>
        <p>
          Write to{" "}
          <a className="font-semibold text-violet-text" href={`mailto:${brand.email}`}>
            {brand.email}
          </a>{" "}
          if you want to ask what happened to a message you sent.
        </p>
      </Container>
    </div>
  )
}
