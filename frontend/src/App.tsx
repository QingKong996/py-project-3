import {
  createBrowserRouter,
  isRouteErrorResponse,
  Link,
  Navigate,
  Outlet,
  redirect,
  useLoaderData,
  useLocation,
  useOutletContext,
  useRouteError,
} from "react-router"

import { Header } from "@/components/Header"
import { get, submit, type Post, type User } from "@/lib/api"
import { EditPost, updatePost } from "@/pages/EditPost"
import { Home } from "@/pages/Home"
import { Login, login } from "@/pages/Login"
import { NewPost, createPost } from "@/pages/NewPost"

function App() {
  const user = useLoaderData<User>()
  return (
    <>
      <Header user={user} />
      <main className="mx-auto max-w-3xl px-5 py-10 sm:px-6 sm:py-14">
        <Outlet context={user} />
      </main>
    </>
  )
}

function RequireLogin() {
  const user = useOutletContext<User>()
  const { pathname } = useLocation()
  if (user.id === null) return <Navigate to={`/login?next=${encodeURIComponent(pathname)}`} replace />
  return <Outlet context={user} />
}

function PageError() {
  const error = useRouteError()
  const missing = isRouteErrorResponse(error) && error.status === 404
  return (
    <main className="mx-auto max-w-3xl px-5 py-10">
      <h1 className="mb-5">{missing ? "页面不存在" : "请求失败，请重试"}</h1>
      <Link className="underline underline-offset-4" to="/">返回首页</Link>
    </main>
  )
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    hydrateFallbackElement: <main aria-busy="true" />,
    ErrorBoundary: PageError,
    loader: () => get<User>("user/"),
    shouldRevalidate: () => true,
    children: [
      { index: true, Component: Home, loader: () => get<Post[]>("posts/") },
      { path: "login", Component: Login, action: login },
      {
        path: "logout",
        action: async () => {
          const error = await submit("logout/")
          if (error) throw new Error(error)
          return redirect("/")
        },
      },
      {
        Component: RequireLogin,
        children: [
          { path: "new", Component: NewPost, action: createPost },
          {
            path: "edit/:id",
            Component: EditPost,
            loader: ({ params }) => get<Post>(`posts/${params.id}/`),
            action: updatePost,
          },
        ],
      },
    ],
  },
])
