import type { Metadata } from "next"
import { AuthForm } from "@/components/forms/auth-form"
import { AuthScreen } from "@/components/forms/auth-screen"
import { brand } from "@/lib/brand"

export const metadata: Metadata = {
  title: "Create an account",
  description: `Create a ${brand.name} account.`,
}

export default function SignUpPage() {
  return (
    <AuthScreen
      eyebrow="Create an account"
      title="Join in."
      lede="An account is for posting a wish and seeing the wishes you have helped with. This site cannot create an account yet."
      points={[
        "Use an email you can receive mail on.",
        "The password is checked here, then cleared.",
        `Write to ${brand.email} if you need help in the meantime.`,
      ]}
    >
      <AuthForm mode="sign-up" />
    </AuthScreen>
  )
}
