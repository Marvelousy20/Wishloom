import type { Metadata } from "next"
import { Container } from "@/components/layout/container"
import { PageIntro } from "@/components/layout/page-intro"
import { brand } from "@/lib/brand"

export const metadata: Metadata = {
  title: "Terms",
  description: `The terms for using ${brand.name}.`,
}

export default function TermsPage() {
  return (
    <div className="pb-20">
      <PageIntro
        eyebrow="Terms"
        title="Using WishloomAI"
        lede={`These terms describe what ${brand.name} offers on this website, and what it does not.`}
      />
      <Container className="max-w-3xl space-y-5 text-[17px] leading-8">
        <h2 className="font-display text-2xl font-extrabold tracking-tight">The wishes</h2>
        <p>
          The wishes you can browse are examples. They are not offers, and they
          are not requests from real people. Opening a wish does not reserve an
          item or create a duty to send a gift.
        </p>

        <h2 className="pt-4 font-display text-2xl font-extrabold tracking-tight">
          Writing a wish
        </h2>
        <p>
          A wish should name a specific thing, stay respectful, and leave out
          cash requests and private contact details. {brand.name} checks a draft
          against those points. A draft written on this site is not added to the
          public list.
        </p>

        <h2 className="pt-4 font-display text-2xl font-extrabold tracking-tight">Giving</h2>
        <p>
          {brand.name} does not sell the items named in a wish, set retailer
          prices, or take payment. Links to retailers are examples. Shipping and
          delivery belong to whoever places an order with a retailer.
        </p>

        <h2 className="pt-4 font-display text-2xl font-extrabold tracking-tight">
          Accounts
        </h2>
        <p>
          Sign-in is not available on this site. A form check does not create an
          account or start a session.
        </p>

        <h2 className="pt-4 font-display text-2xl font-extrabold tracking-tight">
          Acceptable use
        </h2>
        <p>
          Do not use the forms to harass anyone, to share someone else&apos;s
          private information, or to submit payment details. Do not present an
          example wish as a real request.
        </p>

        <h2 className="pt-4 font-display text-2xl font-extrabold tracking-tight">Contact</h2>
        <p>
          Questions about these terms can go to{" "}
          <a className="font-semibold text-violet-text" href={`mailto:${brand.email}`}>
            {brand.email}
          </a>
          .
        </p>
      </Container>
    </div>
  )
}
