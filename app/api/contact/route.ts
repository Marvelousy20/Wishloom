import { brand } from "@/lib/brand"
import { validateContact } from "@/lib/validation"

const contactEmail = brand.email

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json({ ok: false, error: "Send the form as JSON." }, { status: 400 })
  }

  if (!body || typeof body !== "object") {
    return Response.json({ ok: false, error: "The message was incomplete." }, { status: 400 })
  }

  const input = body as Record<string, unknown>
  const name = typeof input.name === "string" ? input.name : ""
  const email = typeof input.email === "string" ? input.email : ""
  const subject = typeof input.subject === "string" ? input.subject : ""
  const message = typeof input.message === "string" ? input.message : ""
  const errors = validateContact({ name, email, subject, message })
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, error: "Check the form and try again.", errors }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !from) {
    return Response.json(
      {
        ok: false,
        error: `We could not deliver your message. Please email ${contactEmail}.`,
      },
      { status: 503 },
    )
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [contactEmail],
      reply_to: email.trim(),
      subject: `${brand.name}: ${subject.trim()}`,
      text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    }),
  })

  if (!response.ok) {
    return Response.json(
      {
        ok: false,
        error: `We could not deliver your message. Please email ${contactEmail}.`,
      },
      { status: 502 },
    )
  }

  return Response.json({ ok: true })
}
