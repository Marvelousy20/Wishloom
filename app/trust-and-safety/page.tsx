import type { Metadata } from "next"
import { Container } from "@/components/layout/container"
import { PageIntro } from "@/components/layout/page-intro"
import { brand } from "@/lib/brand"

export const metadata: Metadata = {
  title: "Trust and safety",
  description: `The standards ${brand.name} uses for wishes, privacy, and giving.`,
}

export default function TrustPage() {
  return (
    <div className="pb-20">
      <PageIntro
        eyebrow="Trust & Safety"
        title="Kindness needs clear edges"
        lede="A wish should be easy to understand and safe to share. These are the standards for taking part."
      />
      <Container className="max-w-3xl space-y-8 text-[17px] leading-8">
        <section>
          <h2 className="font-display text-2xl font-extrabold tracking-tight">
            Respectful wishes
          </h2>
          <p className="mt-3">
            Ask for a specific thing, not for cash. Leave out insults, sexual
            content, hate, and anything that pressures a stranger to prove they
            are deserving. A wish is a hope, not a hardship contest.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-extrabold tracking-tight">
            Clear checks
          </h2>
          <p className="mt-3">
            When you write a wish, {brand.name} checks the title and description
            for a specific request, for mentions of cash, and for details such as
            an address or a phone number. The check helps you edit the wish. It
            does not publish the wish, and it does not decide who deserves help.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-extrabold tracking-tight">
            What stays private
          </h2>
          <p className="mt-3">
            A public wish should show a display name, a country if the person
            allows it, and the wish itself. It should never show a home address,
            phone number, email, school, or precise location.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-extrabold tracking-tight">Reporting</h2>
          <p className="mt-3">
            Every wish page has a report form. A report is delivered only when
            the message service accepts it. You can also email {brand.email}.
            Include the wish title and what feels wrong, and leave out private
            contact details that do not belong in the report.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl font-extrabold tracking-tight">Giving</h2>
          <p className="mt-3">
            A giver can choose to stay anonymous or show a display name.{" "}
            {brand.name} does not collect card numbers, does not hold money, and
            does not mark a wish fulfilled because someone finished the steps on
            the site. The wishes on the site are examples.
          </p>
        </section>
      </Container>
    </div>
  )
}
