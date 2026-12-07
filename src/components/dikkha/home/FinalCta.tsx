import Link from "next/link"
import { getContent } from "@/content/dikkha"
import type { Lang } from "@/content/dikkha/lang"
import { checkoutEnabled } from "@/lib/checkout/flag"
import { Blobs, Fox, Heading, PlayButton } from "./shared"

export function FinalCta({ lang }: { lang: Lang }) {
  const { cta, hero } = getContent(lang).home
  return (
    <section className="tone-mint final" aria-labelledby="fi-t">
      <Blobs />
      <div className="wrap fgr">
        <div className="txt" data-r="left">
          <Heading id="fi-t" text={cta.title} />
          <p className="lead">{cta.body}</p>
          <PlayButton label={hero.playLabel} />
          {checkoutEnabled && (
            <Link className="buy" href={lang === "en" ? "/dikkha/en/checkout" : "/dikkha/checkout"}>
              <span>{hero.buy}</span> <span aria-hidden>→</span>
            </Link>
          )}
        </div>
        <Fox pose="wave" className="final-fox" data-r="right" alt={cta.foxAlt} />
      </div>
    </section>
  )
}
