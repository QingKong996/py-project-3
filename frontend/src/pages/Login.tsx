import { Form, Navigate, redirect, useActionData, useNavigation, useOutletContext } from "react-router"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { submit, type User } from "@/lib/api"

export async function login({ request }: { request: Request }) {
  const error = await submit("login/", await request.formData())
  if (error) return error

  const next = new URL(request.url).searchParams.get("next")
  return redirect(next && /^\/(new|edit\/\d+)$/.test(next) ? next : "/")
}

export function Login() {
  const user = useOutletContext<User>()
  const error = useActionData<string>()
  const navigation = useNavigation()
  if (user.id !== null) return <Navigate to="/" replace />

  return (
    <section className="mx-auto max-w-sm sm:pt-8">
      <h1>登录</h1>
      <Form method="post" className="mt-8 space-y-6">
        <div className="space-y-2">
          <Label htmlFor="username">用户名</Label>
          <Input id="username" name="username" autoComplete="username" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">密码</Label>
          <Input id="password" type="password" name="password" autoComplete="current-password" required />
        </div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button className="w-full" disabled={navigation.state !== "idle"}>登录</Button>
      </Form>
    </section>
  )
}
