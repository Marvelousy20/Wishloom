import type { Metadata } from "next"
import { AuthForm } from "@/components/forms/auth-form"
import { AuthScreen } from "@/components/forms/auth-screen"
import { brand } from "@/lib/brand"

export const metadata: Metadata = {
  title: "Sign in",
  description: `Sign in to ${brand.name}.`,
}

export default function SignInPage() {
  return (
    <AuthScreen
      eyebrow="Sign in"
      title="Welcome back."
      lede="An account will hold your wishes and the gifts you have helped with. Sign-in is not open on this site yet."
      points={[
        "Your password is checked on this page and is not stored.",
        "A completed form does not start a session.",
        `Questions can go to ${brand.email}.`,
      ]}
    >
      <AuthForm mode="sign-in" />
    </AuthScreen>
  )
}
