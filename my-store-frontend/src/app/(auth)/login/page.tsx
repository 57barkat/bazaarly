"use client"

import Form from "@/components/forms/Form"
import { LoginFormValues } from "@/types/globalTypesFile"
 

export default function LoginPage() {
  const handleLogin = (data: LoginFormValues) => {
    console.log("Login Data:", data)
  }

  return (
    <Form<LoginFormValues>
      title="Login"
      buttonText="Login"
      fields={[
        { name: "email", type: "email", placeholder: "Enter your email" },
        { name: "password", type: "password", placeholder: "Enter your password" },
      ]}
      onSubmit={handleLogin}
    />
  )
}
