"use client"

import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Field, TextArea, TextInput } from "@/components/ui/controls"
import { Note } from "@/components/ui/note"
import { brand } from "@/lib/brand"
import { validateContact, wishLimits } from "@/lib/validation"

export function ContactForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle")
  const [failure, setFailure] = useState("")

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = validateContact({ name, email, subject, message })
    setErrors(next)
    setStatus("idle")
    if (Object.keys(next).length > 0) return

    setPending(true)
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      })
      const payload = (await response.json()) as { ok?: boolean; error?: string }
      if (!response.ok || !payload.ok) {
        setFailure(payload.error ?? `We could not deliver your message. Please email ${brand.email}.`)
        setStatus("failed")
        return
      }
      setStatus("sent")
      setName("")
      setEmail("")
      setSubject("")
      setMessage("")
    } catch {
      setFailure(`We could not deliver your message. Please email ${brand.email}.`)
      setStatus("failed")
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit} noValidate>
      <Field label="Name" htmlFor="contact-name" error={errors.name}>
        <TextInput
          id="contact-name"
          value={name}
          autoComplete="name"
          onChange={(event) => setName(event.target.value)}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          required
        />
      </Field>
      <Field label="Email" htmlFor="contact-email" error={errors.email}>
        <TextInput
          id="contact-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          required
        />
      </Field>
      <Field label="Subject" htmlFor="contact-subject" error={errors.subject}>
        <TextInput
          id="contact-subject"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          aria-invalid={errors.subject ? true : undefined}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          required
        />
      </Field>
      <Field
        label="Message"
        htmlFor="contact-message"
        error={errors.message}
        hint="Tell us what you need help with. Leave out payment details."
      >
        <TextArea
          id="contact-message"
          value={message}
          maxLength={wishLimits.contactMessage}
          onChange={(event) => setMessage(event.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message ? "contact-message-error" : "contact-message-hint"
          }
          required
        />
      </Field>
      {status === "sent" ? (
        <Note tone="mint">Your message was sent to {brand.email}.</Note>
      ) : null}
      {status === "failed" ? <Note>{failure}</Note> : null}
      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  )
}
