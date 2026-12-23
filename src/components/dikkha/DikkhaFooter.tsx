"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { getContent } from "@/content/dikkha"
import { langFromPath } from "@/content/dikkha/lang"
import { SOCIALS } from "@/lib/social"

// Privacy and terms are the existing main-site pages (their design is not changed in J2).
export function DikkhaFooter() {
  const pathname = usePathname()
  const lang = langFromPath(pathname)
  const t = getContent(lang)
  const base = lang === "en" ? "/dikkha/en" : "/dikkha"
  const links = [
    { href: "/dikkha-ai/privacy", label: pathname === base ? t.footer.privacyFull : t.footer.privacy },
    { href: "/dikkha-ai/terms", label: pathname === base ? t.footer.termsFull : t.footer.terms },
    { href: "/dikkha-ai/delete-account", label: t.footer.deleteAccount },
  ].map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)
  const socials = Object.entries(SOCIALS.dikkha).map(([name, url]) => (
    <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name}</a>
  ))

  // The product page ends in a floating card; sign-in and checkout use a thin bar.
  if (pathname !== base) {
    return (
      <footer className="foot-thin" lang={lang}>
        <div className="wrap">
          {links}
          <span>{socials}</span>
        </div>
      </footer>
    )
  }
  return (
    <footer className="foot-card-wrap" lang={lang}>
      <div className="fcard">
        <div className="foot">
          <div className="fbrand">
            <div className="fid">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="fmark" src="/dikkha/fox/face.webp" width={56} height={56} alt="" />
              <Link className="logo" href={base}>{t.brand}</Link>
            </div>
            <p>{t.footer.tagline}</p>
            <p className="fsocial">{socials}</p>
          </div>
          <div>
            <h4>{t.footer.policies}</h4>
            <ul>{links.map((a) => <li key={a.key}>{a}</li>)}</ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
