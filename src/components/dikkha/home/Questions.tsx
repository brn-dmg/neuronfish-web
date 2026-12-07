import { getContent } from "@/content/dikkha"
import type { Lang } from "@/content/dikkha/lang"
import { Blobs, Fox, Heading } from "./shared"

// Sample student questions. The mix of languages is the point, so both pages show the same list.
const ROWS = [
  ["ei onko ta bujhi nai, step by step bolo", "ত্বরণ আর বেগের পার্থক্য গল্পে বোঝাও", "mole concept ta ektu sohoj kore", "এই বাক্যটার মানে কী?", "সৃজনশীলের গ অংশে কীভাবে লিখব?", "Why is the sky blue? Bangla te bolo"],
  ["হিসাববিজ্ঞানের রেওয়ামিল কী?", "ei kobitar mane ki", "পলাশীর যুদ্ধ এক লাইনে বলো", "sin 30 keno 1/2 hoy", "কোষ বিভাজন ছবি দিয়ে বোঝাও", "ei cq er answer ta check koro"],
]
const HIGHLIGHT = [[0, 4], [1, 4]]

export function Questions({ lang }: { lang: Lang }) {
  const t = getContent(lang).home.ask
  return (
    <section className="tone-mint ask" aria-labelledby="ask-t">
      <Blobs />
      <div className="wrap">
        <Fox pose="shrug" className="gf gf-c" data-r="right" style={{ top: -40, height: 210 }} />
        <div className="head">
          <p data-r="top" className="kicker">{t.kicker}</p>
          <Heading id="ask-t" text={t.title} />
        </div>
      </div>
      <div className="mq-wrap">
        {ROWS.map((row, r) => (
          <div key={r} data-r={r ? "right" : "left"}>
            {/* Each list is repeated once so the loop has no gap. */}
            <div className={r ? "mq rev" : "mq"} aria-label={r ? undefined : t.label} aria-hidden={r ? true : undefined}>
              {[...row, ...row].map((q, i) => (
                <span key={i} className={HIGHLIGHT[r].includes(i % row.length) ? "q hi" : "q"} aria-hidden={i >= row.length || undefined}>{q}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
