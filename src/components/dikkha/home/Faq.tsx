import { getContent } from "@/content/dikkha"
import type { Lang } from "@/content/dikkha/lang"
import { faqAnswer } from "@/content/dikkha/seo"
import { Blobs, Fox, Heading, vars } from "./shared"

// Plain <details>: no JavaScript, keyboard and screen-reader friendly, one open at a time.
export function Faq({ lang }: { lang: Lang }) {
  const t = getContent(lang).home.faq
  return (
    <section className="tone-white" id="faq" aria-labelledby="fa-t">
      <Blobs />
      <div className="wrap fgrid">
        <div>
          <p data-r="top" className="kicker">{t.kicker}</p>
          <Heading id="fa-t" text={t.title} />
          <Fox pose="shrug" className="faqfox" data-r="left" />
        </div>
        <div>
          {t.items.map((item, i) => (
            <div key={item.q} data-r={i % 2 ? "right" : "left"} className="fi" style={vars({ "--st": Math.min(i, 3) })}>
              <details name="dk-faq" open={i === 0}>
                <summary className="fq"><span>{item.q}</span><i /></summary>
                <p>{faqAnswer(item)}</p>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
