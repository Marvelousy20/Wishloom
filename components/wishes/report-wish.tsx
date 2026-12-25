"use client"

import { Flag } from "lucide-react"
import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Field, Select, TextArea, TextInput } from "@/components/ui/controls"
import { Dialog } from "@/components/ui/dialog"
import { Note } from "@/components/ui/note"
import { brand } from "@/lib/brand"
import { validateEmail, wishLimits } from "@/lib/validation"

const reasons = [
  "Suspicious request",
  "Inappropriate content",
  "Personal information exposed",
  "Something else",
]

export function ReportWish({ title }: { title: string }) {
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState("")
  const [email, setEmail] = useState("")
  const [details, setDetails] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const [result, setResult] = useState<"idle" | "sent" | "failed">("idle")

  function close() {
    setOpen(false)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!reason) {
      setError("Choose a reason.")
      return
    }
    const emailError = validateEmail(email)
    if (emailError) {
      setError(emailError)
      return
    }
    if (details.length > wishLimits.details) {
      setError(`Keep the details under ${wishLimits.details} characters.`)
      return
    }
    setError(null)
    setPending(true)
    setResult("idle")
    const message = [
      `Wish: ${title}`,
      `Reason: ${reason}`,
      details.trim() ? `Details: ${details.trim()}` : "Details: none",
    ].join("\n")
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Wish report",
          email,
          subject: `Report: ${title}`.slice(0, 120),
          message: message.length >= 20 ? message : `${message}\nPlease review this wish.`,
        }),
      })
      const payload = (await response.json()) as { ok?: boolean }
      setResult(response.ok && payload.ok ? "sent" : "failed")
    } catch {
      setResult("failed")
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setResult("idle")
          setOpen(true)
        }}
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink"
      >
        <Flag className="h-4 w-4" aria-hidden="true" />
        Report this wish
      </button>
      <Dialog
        open={open}
        onClose={close}
        title={`Report “${title}”`}
        description={`Tell us what feels off. A delivered report goes to ${brand.email}.`}
      >
        {result === "sent" ? (
          <div className="space-y-4">
            <Note tone="mint">Your report was sent to {brand.email}.</Note>
            <Button onClick={close}>Close</Button>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={submit} noValidate>
            <Field label="Reason" htmlFor="report-reason" error={error ?? undefined}>
              <Select
                id="report-reason"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "report-reason-error" : undefined}
              >
                <option value="">Choose one</option>
                {reasons.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Your email" htmlFor="report-email">
              <TextInput
                id="report-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </Field>
            <Field
              label="Details"
              htmlFor="report-details"
              hint="Optional. Leave out anyone's private contact information."
            >
              <TextArea
                id="report-details"
                value={details}
                maxLength={wishLimits.details}
                onChange={(event) => setDetails(event.target.value)}
                aria-describedby="report-details-hint"
              />
            </Field>
            {result === "failed" ? (
              <Note>
                We could not deliver this report. Please email {brand.email}.
              </Note>
            ) : null}
            <Button type="submit" disabled={pending}>
              {pending ? "Sending…" : "Submit report"}
            </Button>
          </form>
        )}
      </Dialog>
    </>
  )
}
