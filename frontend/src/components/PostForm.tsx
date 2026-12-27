import { Form, Link, useActionData, useNavigation } from "react-router"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { Post } from "@/lib/api"

export function PostForm({ post }: { post?: Post }) {
  const error = useActionData<string>()
  const navigation = useNavigation()

  return (
    <Form method="post" className="mt-8 space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">标题</Label>
        <Input id="title" name="title" defaultValue={post?.title} maxLength={200} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="text">正文</Label>
        <Textarea
          id="text"
          name="text"
          defaultValue={post?.text}
          className="min-h-64 leading-7"
          required
        />
      </div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <div className="flex justify-end gap-3">
        <Button asChild variant="outline">
          <Link to="/">取消</Link>
        </Button>
        <Button disabled={navigation.state !== "idle"}>{post ? "保存修改" : "发布"}</Button>
      </div>
    </Form>
  )
}
