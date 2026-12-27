import { Link, useLoaderData, useOutletContext } from "react-router"

import { Button } from "@/components/ui/button"
import type { Post, User } from "@/lib/api"

const dateFormat = new Intl.DateTimeFormat("zh-CN", {
  dateStyle: "long",
  timeZone: "Asia/Shanghai",
})

export function Home() {
  const user = useOutletContext<User>()
  const posts = useLoaderData<Post[]>()

  return (
    <>
      <section className="pb-9">
        <h1>你好，我是青空。</h1>
        <p className="mt-3 leading-7 text-muted-foreground">
          我在这里分享 Python 学习笔记和校园生活中的小事。
        </p>
      </section>
      {posts.length === 0 && <p className="border-t pt-8 text-muted-foreground">暂无文章</p>}
      {posts.map((post) => (
        <article key={post.id} className="border-t py-8 wrap-anywhere">
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-xl leading-8 font-semibold tracking-tight sm:text-2xl">
              {post.title}
            </h2>
            {post.owner === user.id && (
              <Button variant="outline" size="sm" asChild>
                <Link to={`/edit/${post.id}`}>编辑</Link>
              </Button>
            )}
          </div>
          <time className="mt-2 block text-sm text-muted-foreground" dateTime={post.date_added}>
            {dateFormat.format(new Date(post.date_added))}
          </time>
          <p className="mt-4 leading-8 whitespace-pre-wrap">{post.text}</p>
        </article>
      ))}
    </>
  )
}
