import type { ReactNode } from "react"
import { Wordmark } from "@/components/brand/wordmark"

export function AuthScreen({
  eyebrow,
  title,
  lede,
  points,
  children,
}: {
  eyebrow: string
  title: string
  lede: string
  points: string[]
  children: ReactNode
}) {
  return (
    <div className="px-5 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-line bg-surface lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <aside className="relative overflow-hidden bg-panel px-6 py-8 text-on-panel sm:px-10 sm:py-12">
          <div
            className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-violet/45 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-12 h-48 w-48 rounded-full bg-coral/35 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <Wordmark className="[&_span]:text-on-panel" />
            <p className="mt-10 text-sm font-semibold text-sunshine">{eyebrow}</p>
            <h1 className="mt-3 max-w-sm font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-md text-base leading-7 text-on-panel/80">{lede}</p>
            <ul className="mt-8 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-6 text-on-panel/85">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint"
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </aside>
        <div className="flex items-center px-6 py-8 sm:px-10 sm:py-12">{children}</div>
      </div>
    </div>
  )
}
