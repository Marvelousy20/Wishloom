import Link from "next/link"
import { Wordmark } from "@/components/brand/wordmark"
import { Container } from "@/components/layout/container"
import { brand } from "@/lib/brand"
import { footerExplore, footerTrust } from "@/lib/navigation"

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label={`${brand.name} home`}>
            <Wordmark />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
            {brand.name} helps people share a clear wish and helps others find a
            wish that fits what they can give.
          </p>
        </div>
        <nav aria-label="Explore">
          <p className="text-sm font-semibold text-ink">Explore</p>
          <ul className="mt-4 space-y-2">
            {footerExplore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-muted hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Trust">
          <p className="text-sm font-semibold text-ink">Trust</p>
          <ul className="mt-4 space-y-2">
            {footerTrust.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-muted hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Container className="border-t border-line py-6">
        <p className="text-sm text-muted">
          Clear wishes. Thoughtful giving. Questions:{" "}
          <a className="font-semibold text-ink" href={`mailto:${brand.email}`}>
            {brand.email}
          </a>
        </p>
      </Container>
    </footer>
  )
}
