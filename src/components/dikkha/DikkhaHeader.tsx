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
    <header className="nav" lang={lang}>
      <div className="wrap">
        <div className="top">
          <Link href={base} className="logo">{t.brand}</Link>
          <nav className="links">
            {(["how", "prices", "parents", "faq"] as const).map((id) => (
              <Link key={id} href={`${base}#${id}`}>{t.nav[id]}</Link>
            ))}
          </nav>
          <div className="right">
            <div className="lang" data-lang={lang}>
              {(["bn", "en"] as const).map((l) => (
                <Link
                  key={l}
                  href={l === lang ? pathname : otherLangPath(pathname)}
                  lang={l}
                  aria-current={l === lang ? "true" : undefined}
                  aria-label={l === lang ? undefined : t.lang.switchLabel}
                >
                  {l === "bn" ? "বাং" : "EN"}
                </Link>
              ))}
            </div>
            {checkoutEnabled && <Link href={`${base}/checkout`} className="buytop">{t.nav.buyCoins}</Link>}
            {checkoutEnabled && ready && (current ? (
              <>
                {current.name && <span className="who">{current.name}</span>}
                <button type="button" className="signin" onClick={session.signOut}>{t.auth.signOut}</button>
              </>
            ) : (
              <Link href={`${base}/signin`} className="signin">
                <svg viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6" /></svg>
                <span>{t.auth.signIn}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
