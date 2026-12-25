"use client"

import { Moon, Sun } from "lucide-react"
import { useEffect, useRef } from "react"

const storageKey = "wishloom-theme"

function applyTheme(theme: "dark" | "light") {
  document.documentElement.dataset.theme = theme
  const color = theme === "light" ? "#fff9f0" : "#12101c"
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute("content", color)
    meta.removeAttribute("media")
  })
  try {
    localStorage.setItem(storageKey, theme)
  } catch {
    /* Private browsing can block storage. The choice still applies this visit. */
  }
}

function labelFor(theme: "dark" | "light") {
  return theme === "light" ? "Switch to dark mode" : "Switch to light mode"
}

export function ThemeToggle({ className }: { className?: string }) {
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const button = buttonRef.current
    if (!button) return
    const sync = () => {
      const theme = document.documentElement.dataset.theme === "light" ? "light" : "dark"
      button.setAttribute("aria-label", labelFor(theme))
    }
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    })
    return () => observer.disconnect()
  }, [])

  return (
    <button
      ref={buttonRef}
      type="button"
      className={
        className ??
        "inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-surface text-ink"
      }
      aria-label="Switch color theme"
      onClick={() => {
        const current = document.documentElement.dataset.theme
        const resolved =
          current === "light" || current === "dark"
            ? current
            : window.matchMedia("(prefers-color-scheme: dark)").matches
              ? "dark"
              : "light"
        const next = resolved === "light" ? "dark" : "light"
        applyTheme(next)
        buttonRef.current?.setAttribute("aria-label", labelFor(next))
      }}
    >
      <Sun className="hidden h-5 w-5 [[data-theme=light]_&]:block" aria-hidden="true" />
      <Moon className="h-5 w-5 [[data-theme=light]_&]:hidden" aria-hidden="true" />
    </button>
  )
}
