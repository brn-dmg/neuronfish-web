"use client"

import { useEffect, useRef, useState } from "react"
import { getContent } from "@/content/dikkha"
import { digits } from "@/content/dikkha/digits"
import type { Lang } from "@/content/dikkha/lang"
import { Blobs, Fox, Heading, vars } from "./shared"

// Sample data. [Bangla, English]
type Pair = [string, string]
type State = "s" | "w" | "n"
type Often = "vh" | "h" | "m" | "l"
const STATE: Record<State, [string, Pair]> = { s: ["✓", ["ভালোভাবে পারি", "Know it well"]], w: ["◐", ["আরও দরকার", "Needs work"]], n: ["–", ["শুরু হয়নি", "Not started"]] }
const OFTEN: Record<Often, Pair> = { vh: ["বোর্ডে খুব বেশি আসে", "Very common in boards"], h: ["বোর্ডে বেশি আসে", "Common in boards"], m: ["বোর্ডে মাঝারি আসে", "Fairly common in boards"], l: ["বোর্ডে কম আসে", "Less common in boards"] }
const MAP: { name: Pair; chapters: [Pair, State, Often][] }[] = [
  { name: ["পদার্থবিজ্ঞান", "Physics"], chapters: [[["ভৌত রাশি ও পরিমাপ", "Quantities and measurement"], "s", "vh"], [["গতি", "Motion"], "w", "vh"], [["বল", "Force"], "n", "h"], [["কাজ, ক্ষমতা ও শক্তি", "Work, power, energy"], "n", "h"], [["পদার্থের অবস্থা ও চাপ", "States of matter, pressure"], "w", "l"], [["তাপ", "Heat"], "s", "l"]] },
  { name: ["রসায়ন", "Chemistry"], chapters: [[["পদার্থের অবস্থা", "States of matter"], "s", "vh"], [["মৌলের পর্যায়বৃত্ত", "Periodic table"], "w", "vh"], [["রাসায়নিক বন্ধন", "Chemical bonds"], "n", "h"], [["মোলের ধারণা", "The mole"], "n", "m"], [["রাসায়নিক বিক্রিয়া", "Chemical reactions"], "s", "l"], [["অম্ল-ক্ষারক", "Acids and bases"], "n", "l"]] },
  { name: ["গণিত", "Maths"], chapters: [[["সেট", "Sets"], "n", "vh"], [["বীজগণিতীয় রাশি", "Algebraic expressions"], "s", "vh"], [["সূচক ও লগ", "Indices and logs"], "w", "h"], [["সমীকরণ", "Equations"], "n", "m"], [["জ্যামিতি", "Geometry"], "w", "l"], [["ত্রিকোণমিতি", "Trigonometry"], "s", "l"]] },
]
const GAINS: [Pair, Pair, Pair][] = [
  [["সেট", "Sets"], ["গণিত · বোর্ডে খুব বেশি আসে · শুরু হয়নি", "Maths · Very common in boards · Not started"], ["+১১%", "+11%"]],
  [["বল", "Force"], ["পদার্থবিজ্ঞান · বোর্ডে বেশি আসে · শুরু হয়নি", "Physics · Common in boards · Not started"], ["+৬%", "+6%"]],
  [["রাসায়নিক বন্ধন", "Chemical bonds"], ["রসায়ন · বোর্ডে বেশি আসে · শুরু হয়নি", "Chemistry · Common in boards · Not started"], ["+৬%", "+6%"]],
]
const SIDES = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1]]

export function ChapterMap({ lang }: { lang: Lang }) {
  const t = getContent(lang).home.map
  const tr = (p: Pair) => p[lang === "en" ? 1 : 0]
  const [subject, setSubject] = useState(0)
  const [chapter, setChapter] = useState<number | null>(null)
  const [seen, setSeen] = useState(false) // the boxes fly in the first time the map is on screen
  const tree = useRef<HTMLDivElement>(null)
  const picked = chapter === null ? null : MAP[subject].chapters[chapter]
  const word = tr(["অধ্যায়", "Chapter"])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      setSeen(true)
      io.disconnect()
    }, { threshold: 0.2 })
    io.observe(tree.current!)
    return () => io.disconnect()
  }, [])

  return (
    <section className="tone-white" id="map" aria-labelledby="map-t">
      <Blobs />
      <div className="wrap">
        <Fox pose="thumbs" className="gf gf-c" data-r="right" style={{ top: -34, height: 200 }} />
        <div className="head">
          <p data-r="top" className="kicker">{t.kicker}</p>
          <Heading id="map-t" text={t.title} />
          <p className="lead" data-r="zoom">{t.lead}</p>
        </div>
        <div className="mapgrid">
          <div className="mapcard" data-r="left">
            <p className="tag">{tr(["নম্বরের ম্যাপ · নমুনা", "Marks map · Sample"])}</p>
            <div className="subs">
              {MAP.map((m, i) => (
                <button key={m.name[1]} type="button" aria-pressed={i === subject} onClick={() => { setSubject(i); setChapter(null) }}>{tr(m.name)}</button>
              ))}
            </div>
            <div ref={tree} className={seen ? "tree go" : "tree"}>
              {MAP[subject].chapters.map(([name, state], i) => (
                <button
                  key={`${subject}-${i}`}
                  type="button"
                  className={`cell ${state}`}
                  aria-pressed={chapter === i}
                  aria-label={`${word} ${digits(i + 1, lang)}, ${tr(name)}, ${tr(STATE[state][1])}`}
                  style={vars({ "--i": i, "--cx": `${SIDES[i][0] * 64}px`, "--cy": `${SIDES[i][1] * 64}px` })}
                  onClick={() => setChapter(i)}
                >
                  <span className="no">{digits(i + 1, lang)} {STATE[state][0]}</span>
                  <span className="nm">{tr(name)}</span>
                </button>
              ))}
            </div>
            <div className="legend">
              {([["s", "var(--soft)", "var(--primary)"], ["w", "var(--warn-soft)", "var(--warn)"], ["n", "#EEF0EC", "#8F9A95"]] as const).map(([state, fill, line]) => (
                <span key={state}><i style={{ background: fill, boxShadow: `inset 0 0 0 1px ${line}` }} /><span>{tr(STATE[state][1])}</span></span>
              ))}
            </div>
            <div className="pick" aria-live="polite">
              {picked ? (
                <><b>{word} {digits(chapter! + 1, lang)} · {tr(picked[0])}</b>{tr(STATE[picked[1]][1])} · {tr(OFTEN[picked[2]])}</>
              ) : tr(["একটি অধ্যায় বেছে নাও", "Pick a chapter"])}
            </div>
          </div>
          <div className="side">
            <div className="ready" data-r="top">
              <div className="gauge">
                <svg viewBox="0 0 100 58" aria-hidden><path className="bg" d="M8 54a42 42 0 0 1 84 0" /><path className="fg" pathLength={100} d="M8 54a42 42 0 0 1 84 0" /></svg>
                <b><span className="cnt" />%</b>
              </div>
              <div>
                <b style={{ fontSize: 20 }}>{tr(["তোমার SSC প্রস্তুতি", "Your SSC readiness"])}</b><br />
                <span className="up2">{tr(["▲ এই সপ্তাহে +৩%", "▲ +3% this week"])}</span><br />
                <span className="tag">{tr(["নমুনা, এটি গ্রেড নয়", "Sample. This isn't a grade."])}</span>
              </div>
            </div>
            <div className="grow">
              <h3>{tr(["যেখানে সবচেয়ে বেশি বাড়বে", "Where you'll gain the most"])}</h3>
              {GAINS.map(([name, about, plus], i) => (
                <div key={name[1]} className="gain" data-r="right" style={vars({ "--st": i })}>
                  <span><b>{tr(name)}</b><small>{tr(about)}</small></span>
                  <span className="plus">{tr(plus)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
