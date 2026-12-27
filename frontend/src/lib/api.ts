export type User = {
  id: number | null
  username: string
}

export type Post = {
  id: number
  title: string
  text: string
  date_added: string
  owner: number
}

export async function get<Result>(path: string): Promise<Result> {
  const response = await fetch(`/api/${path}`)
  if (!response.ok) throw response
  return response.json()
}

export async function submit(path: string, body?: FormData, method = "POST") {
  const csrfToken = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/)?.[1]
  const response = await fetch(`/api/${path}`, {
    method,
    body,
    headers: { "X-CSRFToken": csrfToken ?? "" },
  })

  if (response.ok) return null
  if (response.status === 404) throw response
  if (response.status === 403) return "登录已失效或你无权执行此操作。"

  const errors = await response.json().catch(() => ({}))
  return errors.detail ?? errors.title?.[0] ?? errors.text?.[0] ?? "提交失败，请重试。"
}
