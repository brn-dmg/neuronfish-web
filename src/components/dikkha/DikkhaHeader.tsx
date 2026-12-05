"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { getContent } from "@/content/dikkha"
import { langFromPath, otherLangPath } from "@/content/dikkha/lang"
import { checkoutEnabled } from "@/lib/checkout/flag"
import { useSession } from "./SessionProvider"

export function DikkhaHeader() {
  const pathname = usePathname()
  const lang = langFromPath(pathname)
  const t = getContent(lang)
  const { ready, current, session } = useSession()
  const base = lang === "en" ? "/dikkha/en" : "/dikkha"
  return (
    <header className="border-b border-dk-line bg-dk-surface" lang={lang}>
      <div className="mx-auto flex min-h-16 max-w-5xl flex-wrap items-center justify-between gap-y-2 px-4 py-2">
        <Link href={base} className="text-xl font-semibold text-dk-primary">
          {t.brand}
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-dk-muted md:flex">
          {(["how", "prices", "parents", "faq"] as const).map((id) => (
            <Link key={id} href={`${base}#${id}`} className="hover:text-dk-ink">
              {t.nav[id]}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 whitespace-nowrap sm:gap-3">
        {checkoutEnabled && (
          <Link href={`${base}/checkout`} className="rounded-full bg-dk-primary px-3 py-1 text-sm font-medium text-dk-on-primary">
            {t.nav.buyCoins}
          </Link>
        )}
        {checkoutEnabled && ready && (
          current ? (
            <button onClick={session.signOut} className="text-sm text-dk-muted hover:text-dk-ink">
              {current.name && (
                <>
                  <span className="hidden max-w-32 truncate align-bottom sm:inline-block">{current.name}</span>
                  <span className="hidden sm:inline"> · </span>
                </>
              )}
              {t.auth.signOut}
            </button>
          ) : (
            <Link href={`${base}/signin`} className="text-sm font-medium text-dk-primary-ink hover:underline">
              {t.auth.signIn}
            </Link>
          )
        )}
        <Link
          href={otherLangPath(pathname)}
          lang={lang === "en" ? "bn" : "en"}
          aria-label={t.lang.switchLabel}
          className="rounded-full border border-dk-line-strong px-3 py-1 text-sm hover:bg-dk-primary-soft"
        >
          {t.lang.switchTo}
        </Link>
        </div>
      </div>
    </header>
  )
}
