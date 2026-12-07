import { getContent } from "@/content/dikkha"
import type { Lang } from "@/content/dikkha/lang"
import { checkoutEnabled } from "@/lib/checkout/flag"
import { Blobs, Fox, Heading, vars, words } from "./shared"

export function Parents({ lang }: { lang: Lang }) {
  const t = getContent(lang).home.parents
  return (
    <section className="tone-sprout" id="parents" aria-labelledby="pa-t">
      <Blobs />
      <div className="wrap par">
        <div>
          <p data-r="top" className="kicker">{t.kicker}</p>
          <Heading id="pa-t" text={t.title} />
          <div className="pts">
            {t.points.map((point, i) => (
              <div key={point.title} data-r="left" style={vars({ "--st": i })}>
                <b>{point.title}</b>
                <span>{(!checkoutEnabled && point.bodySoon) || point.body}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="sms parfox" data-r="right">
          <Fox pose="thumbs" />
          <small>{t.smsLabel}</small>
          <div className="bubble"><span className="sr-only">{t.sms}</span><span aria-hidden>{words(t.sms)}</span></div>
        </div>
      </div>
    </section>
  )
}
