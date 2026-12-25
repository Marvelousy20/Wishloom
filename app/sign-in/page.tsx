import type { Metadata } from "next"
import { AuthForm } from "@/components/forms/auth-form"
import { AuthScreen } from "@/components/forms/auth-screen"
import { brand } from "@/lib/brand"

export const metadata: Metadata = {
  title: "Sign in",
  description: `Sign in to ${brand.name}. Authentication is not connected yet.`,
}

export default function SignInPage() {
  return (
    <AuthScreen
      eyebrow="Sign in"
      title="Welcome back."
      lede="This is the door to your wishes. It is ready for a real sign-in service, and it will not pretend one is already here."
      points={[
        "Your password stays in this browser and is never sent to a server.",
        "A successful check still does not start a session.",
        "The dashboard preview stays empty until an account exists.",
      ]}
    >
      <AuthForm mode="sign-in" />
    </AuthScreen>
  )
}
