import Link from "next/link"
import { getContent } from "@/content/dikkha"
import { digits } from "@/content/dikkha/digits"
import type { Lang } from "@/content/dikkha/lang"
import { createCheckoutApi, type Package } from "@/lib/checkout"
import { checkoutEnabled } from "@/lib/checkout/flag"
import { Blobs, Fox, Heading } from "./shared"

const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "")

// Packs come from the same client as the checkout. Before the live API exists this is the mock
// list, which matches the real packs. The contract wants a token for every call, so with the live
// API and no public packs endpoint the call fails and the section simply shows no pack list.
async function loadPackages(): Promise<Package[]> {
  try {
    return await createCheckoutApi(() => null).listPackages()
  } catch (e) {
    // The page keeps rendering without the pack list; the log says why it is missing.
    console.error("Prices: could not load the Coin packs", e)
    return []
  }
}

export async function Prices({ lang }: { lang: Lang }) {
  const { home, nav } = getContent(lang)
  const t = home.prices
  const packages = await loadPackages()
  const checkout = lang === "en" ? "/dikkha/en/checkout" : "/dikkha/checkout"
  return (
    <section className="tone-white" id="prices" aria-labelledby="pr-t">
      <Blobs />
      <div className="wrap">
        <div className="head">
          <Heading id="pr-t" text={t.title} />
          <p className="lead">{t.lead}</p>
        </div>
        <div className="price">
          <div className="free" data-r="left">
            <h3>{t.freeTitle}</h3>
            <p className="lead">{t.freeBody}</p>
            <Fox pose="coin" className="prfox" />
          </div>
          {packages.length > 0 && (
            <div className="packs" data-r="right">
              <h3>{t.packsTitle}</h3>
              {packages.map((p) => {
                const row = (
                  <>
                    <b>{fill(t.pack, { coins: digits(p.coins, lang) })}</b>
                    <span className="tk2">৳{digits(p.amount_bdt, lang)}</span>
                    {p.bonus_coins > 0 && <small>{fill(t.bonus, { bonus: digits(p.bonus_coins, lang) })}</small>}
                  </>
                )
                // A pack is a link only once the checkout is on.
                return checkoutEnabled ? (
                  <Link key={p.package_id} className="pack" href={checkout}>{row}</Link>
                ) : (
                  <div key={p.package_id} className="pack">{row}</div>
                )
              })}
              {checkoutEnabled && <Link className="cta" href={checkout}>{nav.buyCoins}</Link>}
              <p className="small">{checkoutEnabled ? t.payNote : t.payNoteSoon}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
