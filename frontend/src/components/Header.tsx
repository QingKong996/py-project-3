import { Form, Link, useLocation, useNavigation } from "react-router"

import { Button } from "@/components/ui/button"
import type { User } from "@/lib/api"

export function Header({ user }: { user: User }) {
  const { pathname } = useLocation()
  const navigation = useNavigation()

  return (
    <header className="border-b">
      <div className="mx-auto flex min-h-16 max-w-3xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-6">
        <Link to="/" className="text-lg font-semibold tracking-tight">
          青空的博客
        </Link>
        {user.id !== null ? (
          <div className="flex items-center gap-2 sm:gap-4">
            <span className="max-w-32 truncate text-sm text-muted-foreground max-sm:hidden">
              {user.username}
            </span>
            {pathname === "/" && (
              <Button asChild size="sm">
                <Link to="/new">新增文章</Link>
              </Button>
            )}
            <Form method="post" action="/logout">
              <Button variant="outline" size="sm" disabled={navigation.state !== "idle"}>
                退出
              </Button>
            </Form>
          </div>
        ) : pathname !== "/login" && (
          <Button asChild size="sm">
            <Link to="/login">登录</Link>
          </Button>
        )}
      </div>
    </header>
  )
}
