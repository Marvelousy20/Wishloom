import type { Metadata } from "next"
import { AuthForm } from "@/components/forms/auth-form"
import { AuthScreen } from "@/components/forms/auth-screen"
import { brand } from "@/lib/brand"

export const metadata: Metadata = {
  title: "Create an account",
  description: `Create a ${brand.name} account. Authentication is not connected yet.`,
}

export default function SignUpPage() {
  return (
    <AuthScreen
      eyebrow="Create an account"
      title="Join in."
      lede="An account would let you post a wish and see the ones you have helped. This screen cannot create one on its own."
      points={[
        "Use any example email. Nothing is stored.",
        "The password is checked here, then cleared.",
        "You can still preview the empty dashboard without signing up.",
      ]}
    >
      <AuthForm mode="sign-up" />
    </AuthScreen>
  )
}
