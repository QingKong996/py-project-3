import { Link, redirect, useLoaderData, useOutletContext, type ActionFunctionArgs } from "react-router"

import { PostForm } from "@/components/PostForm"
import { submit, type Post, type User } from "@/lib/api"

export async function updatePost({ request, params }: ActionFunctionArgs) {
  const error = await submit(`posts/${params.id}/`, await request.formData(), "PUT")
  return error ?? redirect("/")
}

export function EditPost() {
  const post = useLoaderData<Post>()
  const user = useOutletContext<User>()

  if (post.owner !== user.id) {
    return (
      <>
        <h1>无法编辑</h1>
        <p role="alert" className="my-4">只有作者可以编辑这篇文章。</p>
        <Link className="underline underline-offset-4" to="/">返回首页</Link>
      </>
    )
  }

  return (
    <>
      <h1>编辑文章</h1>
      <PostForm key={post.id} post={post} />
    </>
  )
}
