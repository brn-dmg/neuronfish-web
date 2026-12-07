"use client"

import { useEffect, useRef, useState } from "react"
import { getContent } from "@/content/dikkha"
import { digits } from "@/content/dikkha/digits"
import type { Lang } from "@/content/dikkha/lang"
import { Blobs, Fox, Heading, vars } from "./shared"

// [Bangla, English]
type Pair = [string, string]
const COMMON: Pair[] = [["গণিত", "Maths"], ["বাংলা", "Bangla"], ["ইংরেজি", "English"], ["ICT", "ICT"]]
const GROUPS: { name: Pair; chapter: Pair; subjects: Pair[] }[] = [
  { name: ["বিজ্ঞান", "Science"], chapter: ["অধ্যায় ৩ · বল", "Chapter 3 · Force"], subjects: [["পদার্থবিজ্ঞান", "Physics"], ["রসায়ন", "Chemistry"], ["জীববিজ্ঞান", "Biology"], ["উচ্চতর গণিত", "Higher Maths"], ...COMMON] },
  { name: ["ব্যবসায় শিক্ষা", "Business Studies"], chapter: ["অধ্যায় ২ · হিসাব সমীকরণ", "Chapter 2 · The accounting equation"], subjects: [["হিসাববিজ্ঞান", "Accounting"], ["ফিন্যান্স ও ব্যাংকিং", "Finance and Banking"], ["ব্যবসায় উদ্যোগ", "Business Entrepreneurship"], ...COMMON] },
  { name: ["মানবিক", "Humanities"], chapter: ["অধ্যায় ২ · জনসংখ্যা ও ঘনত্ব", "Chapter 2 · Population and density"], subjects: [["ভূগোল", "Geography"], ["ইতিহাস", "History"], ["পৌরনীতি ও নাগরিকতা", "Civics"], ["অর্থনীতি", "Economics"], ...COMMON] },
]
// Sample progress per row: chapters done, chapters in all, state.
const PROGRESS: [number, number, "s" | "w" | "n"][] = [[4, 12, "w"], [7, 11, "s"], [2, 13, "w"], [0, 10, "n"], [8, 14, "s"], [5, 12, "w"], [0, 10, "n"], [3, 9, "s"]]
const STATE: Record<"s" | "w" | "n", [string, Pair]> = { s: ["✓", ["ভালোভাবে পারি", "Know it well"]], w: ["◐", ["আরও দরকার", "Needs work"]], n: ["–", ["শুরু হয়নি", "Not started"]] }
const SIDES = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [1, -1], [-1, 1]]

export function Groups({ lang }: { lang: Lang }) {
  const t = getContent(lang).home.groups
  const tr = (p: Pair) => p[lang === "en" ? 1 : 0]
  const [group, setGroup] = useState(0)
  const [auto, setAuto] = useState(true) // stops once the visitor picks a group
  const [run, setRun] = useState(false)
  const scene = useRef<HTMLDivElement>(null)
  const g = GROUPS[group]

  // The phone only animates while it is on screen.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setRun(e.isIntersecting), { threshold: 0.25 })
    io.observe(scene.current!)
    return () => io.disconnect()
  }, [])

  return (
    <section id="groups" className="tone-mint" aria-labelledby="gr-t">
      <Blobs />
      <div className="wrap ggrid">
        <div>
          <div className="head">
            <p data-r="top" className="kicker">{t.kicker}</p>
            <Heading id="gr-t" text={t.title} />
            <p className="lead" data-r="zoom">{t.lead}</p>
          </div>
          <div className="gtabs" role="tablist" aria-label={t.kicker} data-r="left">
            {GROUPS.map((item, i) => (
              <button key={item.name[1]} type="button" role="tab" aria-selected={i === group} onClick={() => { setGroup(i); setAuto(false) }}>
                {tr(item.name)}
              </button>
            ))}
          </div>
          <div className="chips" role="tabpanel">
            {g.subjects.map((s, i) => (
              <span key={`${group}-${s[1]}`} className="sub-chip" style={vars({ "--i": i, "--cx": `${SIDES[i % 8][0] * 48}px`, "--cy": `${SIDES[i % 8][1] * 48}px` })}>{tr(s)}</span>
            ))}
          </div>
        </div>
        <div className={run ? "gscene run" : "gscene"} ref={scene} aria-hidden>
          <i className="gshape gs1" data-r="left" />
          <i className="gshape gs2" data-r="right" />
          <div className="gphone" data-r="right">
            <div className="ph">
              <div className="sc">
                <div className="gscr g1">
                  <div className="apphead"><div className="h"><small>{tr(g.name)} · SSC {digits(2027, lang)}</small><b>{tr(["বিষয়", "Subjects"])}</b></div><span className="apill coinp"><i className="cdot" />{digits(85, lang)}</span></div>
                  <div className="glist">
                    {g.subjects.map((s, i) => {
                      const [done, all, state] = PROGRESS[i]
                      const [icon, label] = STATE[state]
                      return (
                        <div key={`${group}-${s[1]}`} className="grow2" style={vars({ "--i": i })}>
                          <b>{tr(s)}</b>
                          <span className={`gst ${state}`}>{icon} {tr(label)}</span>
                          <small style={{ gridColumn: "1/-1" }}>{digits(done, lang)}/{digits(all, lang)} {tr(["অধ্যায়", "chapters"])}</small>
                          <span className="gbar"><i style={vars({ "--i": i, "--w": `${Math.round((done / all) * 100)}%` })} /></span>
                        </div>
                      )
                    })}
                  </div>
                  <div className="tabbar"><span>{tr(["হোম", "Home"])}</span><b>{tr(["বিষয়", "Subjects"])}</b><span>{tr(["চ্যাট", "Chat"])}</span><span>{tr(["খাতা", "Khata"])}</span></div>
                  <i className="tapdot" />
                </div>
                <div className="gscr g2" onAnimationIteration={() => auto && setGroup((n) => (n + 1) % GROUPS.length)}>
                  <div className="apphead"><span className="back">←</span><div className="h"><small>{tr(g.subjects[0])}</small><b>{tr(g.chapter)}</b></div></div>
                  <div className="appbody">
                    <div className="segm"><span>{tr(["শিখো", "Learn"])}</span><b>{tr(["চর্চা", "Practise"])}</b><span>{tr(["বই", "Book"])}</span></div>
                    <div className="chero">
                      <span className="fr">{tr(["সবসময় ফ্রি", "Always free"])}</span>
                      <b>{tr(["নিজেকে যাচাই করো", "Check yourself"])}</b>
                      <small>{tr(["এই অধ্যায় থেকে ১০টি প্রশ্ন, কোনো সময়ের চাপ নেই।", "10 questions from this chapter, with no time pressure."])}</small>
                      <span className="cbtn">{tr(["যাচাই শুরু করো", "Start the check"])}</span>
                    </div>
                    <div className="clist">
                      <div className="crow"><b>{tr(["MCQ কুইজ", "MCQ quiz"])}</b><small>{tr(["বোর্ডের ধাঁচে ৫টি প্রশ্ন", "5 board-style questions"])}</small></div>
                      <div className="crow"><b>{tr(["সৃজনশীল প্রশ্ন", "Creative Question"])}</b><small>{tr(["কাগজে লেখো, ছবি তুললে নম্বর বসানো হবে", "Write on paper, a photo gets it marked"])}</small></div>
                      <div className="crow"><b>{tr(["এই অধ্যায়ের বোর্ড প্রশ্ন", "This chapter's board questions"])}</b><small>{tr(["অধ্যায় ধরে সাজানো", "Sorted by chapter"])}</small></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Fox pose="phone" className="gfox" data-r="left" />
        </div>
      </div>
    </section>
  )
}
