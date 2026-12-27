import { redirect } from "react-router"

import { PostForm } from "@/components/PostForm"
import { submit } from "@/lib/api"

export async function createPost({ request }: { request: Request }) {
  const error = await submit("posts/", await request.formData())
  return error ?? redirect("/")
}

export function NewPost() {
  return (
    <>
      <h1>新增文章</h1>
      <PostForm />
    </>
  )
}
