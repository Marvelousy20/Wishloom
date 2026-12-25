import type { Metadata } from "next"
import { ContactForm } from "@/components/forms/contact-form"
import { Container } from "@/components/layout/container"
import { PageIntro } from "@/components/layout/page-intro"
import { brand } from "@/lib/brand"

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Write to ${brand.name} at ${brand.email}.`,
}

export default function ContactPage() {
  return (
    <div className="pb-20">
      <PageIntro
        eyebrow="Contact Us"
        title="We are glad to hear from you"
        lede={`Ask about a wish, a gift, or how ${brand.name} works. Messages from this form go to ${brand.email}.`}
      />
      <Container className="grid max-w-5xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="rounded-[2rem] border border-line bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold tracking-tight">Email</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            The operations team reads messages sent to this address.
          </p>
          <a
            href={`mailto:${brand.email}`}
            className="mt-4 inline-flex text-base font-semibold text-violet-text"
          >
            {brand.email}
          </a>
        </aside>
        <div className="rounded-[2rem] border border-line bg-surface p-5 sm:p-8">
          <ContactForm />
        </div>
      </Container>
    </div>
  )
}
