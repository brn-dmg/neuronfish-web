import { getContent } from "@/content/dikkha"
import { digits } from "@/content/dikkha/digits"
import type { Lang } from "@/content/dikkha/lang"
import { Blobs, Fox, Heading } from "./shared"

export function Tools({ lang }: { lang: Lang }) {
  const t = getContent(lang).home.features
  return (
    <section id="features" className="tone-white tools" aria-labelledby="tools-t">
      <Blobs />
      <div className="wrap">
        <Fox pose="wave" className="gf gf-c" data-r="right" style={{ top: -70, height: 180 }} />
        <div className="head">
          <p data-r="top" className="kicker">{t.kicker}</p>
          <Heading id="tools-t" text={t.title} />
        </div>
      </div>
      <div className="rail-wrap" data-r="right">
        <div className="rail">
          {/* Repeated once so the loop has no gap; the copy is hidden on phones and from screen readers. */}
          {[...t.items, ...t.items].map((item, i) => {
            const clone = i >= t.items.length
            return (
              <article key={i} className="tool" aria-hidden={clone || undefined} data-clone={clone ? "" : undefined}>
                <span className="ic">{digits((i % t.items.length) + 1, lang)}</span>
                <h3>{item.name}</h3>
                <p>{item.body}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
