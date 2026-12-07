"use client"

import { useSyncExternalStore } from "react"
import { daysUntil, SSC_DATE } from "@/content/dikkha/countdown"
import { digits } from "@/content/dikkha/digits"
import type { Lang } from "@/content/dikkha/lang"

const noSubscribe = () => () => {}

// The page is built once, so the day count is worked out in the browser (the server renders
// the text without a count and the browser fills it in). Once the exam has passed the count
// is dropped; the hero is rewritten for SSC 2028.
export function ExamCountdown({ lang, text, fallback, className }: { lang: Lang; text: string; fallback: string; className: string }) {
  const days = useSyncExternalStore(noSubscribe, () => daysUntil(SSC_DATE), () => null)
  const shown = days !== null && days > 0 ? text.replace("{n}", digits(days, lang)) : fallback
  return shown ? <span className={className}>{shown}</span> : null
}
