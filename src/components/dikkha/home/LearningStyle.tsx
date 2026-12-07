"use client"

import { useState } from "react"
import { getContent } from "@/content/dikkha"
import type { Lang } from "@/content/dikkha/lang"
import { Blobs, Fox, Heading } from "./shared"

export function LearningStyle({ lang }: { lang: Lang }) {
  const t = getContent(lang).home.style
  const L = (bn: string, en: string) => (lang === "en" ? en : bn)
  const [cur, setCur] = useState(0)
  const tabs = [
    [L("গল্পে বোঝা", "As a story"), L("কারণটা আগে, তারপর হিসাব", "The why first, then the maths")],
    [L("ধাপে ধাপে", "Step by step"), L("একটার পর একটা ধাপ", "One step after another")],
    [L("এক লাইনে", "In one line"), L("শুধু যা না জানলেই নয়", "Only what you can't skip")],
  ]
  const panel = (i: number) => ({ id: `style-${i}`, role: "tabpanel", className: cur === i ? "panel on" : "panel" })
  return (
    <section className="tone-mint" aria-labelledby="style-t">
      <Blobs />
      <div className="wrap">
        <Fox pose="think" className="gf gf-c" data-r="right" style={{ top: -10 }} />
        <div className="head">
          <p data-r="top" className="kicker">{t.kicker}</p>
          <Heading id="style-t" text={t.title} />
          <p className="lead" data-r="zoom">{t.lead}</p>
        </div>
        <div className="style-grid">
          <div className="seg" role="tablist" aria-label={t.kicker} data-r="left">
            {tabs.map(([name, hint], i) => (
              <button key={name} type="button" role="tab" aria-selected={cur === i} aria-controls={`style-${i}`} onClick={() => setCur(i)}>
                <span>{name}</span>
                <small>{hint}</small>
              </button>
            ))}
          </div>
          <div className="ex" data-r="right">
            <p className="tag">{L("পদার্থবিজ্ঞান · গতি · নমুনা", "Physics · Motion · Sample")}</p>
            <p className="ques">{L("একটি বাস ২ ঘণ্টায় ১৪৪ km পথ যায়। বাসটির গড় দ্রুতি কত m/s?", "A bus covers 144 km in 2 hours. What is its average speed in m/s?")}</p>
            <div className="panelset">
              <div {...panel(0)}>
                <p>
                  {L("বাস ২ ঘণ্টায় ১৪৪ km গেল, তাহলে ঘণ্টায় গেল ৭২ km। কিন্তু প্রশ্ন চাইছে প্রতি সেকেন্ডে কত মিটার। ৭২ km মানে ৭২,০০০ m, আর ১ ঘণ্টা মানে ৩,৬০০ সেকেন্ড। ভাগ করলেই পাবে, বাস প্রতি সেকেন্ডে ", "The bus covers 144 km in 2 hours, so 72 km each hour. But the question wants metres per second. 72 km is 72,000 m, and an hour is 3,600 seconds. Divide them and the bus travels ")}
                  <b>{L("২০ মিটার", "20 metres")}</b>
                  {L(" যায়।", " every second.")}
                </p>
              </div>
              <div {...panel(1)}>
                <ol>
                  {[[L("১. দেওয়া আছে:", "1. Given:"), "s = 144000 m"], [L("২.", "2."), "t = 7200 s"], [L("৩. সূত্র:", "3. Formula:"), "v = s / t"], [L("৪. বসাই:", "4. Substitute:"), "v = 144000 / 7200"], [L("৫. উত্তর:", "5. Answer:"), "v = 20 m/s"]].map(([label, value]) => (
                    <li key={value}><span>{label}</span> <span className="en">{value}</span></li>
                  ))}
                </ol>
              </div>
              <div {...panel(2)}>
                <p className="bigline">v = s / t = 144000 m ÷ 7200 s = 20 m/s</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
