export interface PostDoc {
  path: string
  title: string
  description: string
  pubDate: Date | string
  tags?: string[]
  draft?: boolean
  body?: unknown
}

export function formatDate(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return `${date.getUTCFullYear()}年${date.getUTCMonth() + 1}月${date.getUTCDate()}日`
}

export function readingTime(body: unknown): number {
  let chars = 0
  const visit = (node: unknown) => {
    if (typeof node === 'string') {
      chars += node.replace(/\s+/g, '').length
      return
    }
    if (Array.isArray(node)) {
      if (node[0] === 'pre') return
      node.forEach(visit)
      return
    }
    if (node && typeof node === 'object') {
      Object.values(node as Record<string, unknown>).forEach(visit)
    }
  }
  visit(body)
  return Math.max(1, Math.round(chars / 400))
}

export function visiblePosts<T extends { draft?: boolean }>(posts: T[] | null | undefined): T[] {
  const list = posts ?? []
  return import.meta.dev ? list : list.filter((post) => !post.draft)
}
