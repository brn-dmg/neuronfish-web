"use client"

import { useState } from "react"
import { getContent } from "@/content/dikkha"
import { digits } from "@/content/dikkha/digits"
import type { Lang } from "@/content/dikkha/lang"
import { Blobs, Fox, Heading, vars } from "./shared"

// Coins burst out of the reward sheet in a ring.
const SPARKS = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2
  return vars({ "--i": i, "--x": `${Math.round(Math.cos(a) * (90 + (i % 3) * 40))}px`, "--y": `${Math.round(Math.sin(a) * (60 + (i % 3) * 30))}px` })
})

export function Today({ lang }: { lang: Lang }) {
  const t = getContent(lang).home.today
  const L = (bn: string, en: string) => (lang === "en" ? en : bn)
  const [done, setDone] = useState([false, false, false])
  const count = done.filter(Boolean).length
  const tasks = [
    ["lbl", L("পড়া", "Reading"), L("নিউটনের দ্বিতীয় সূত্র", "Newton's second law"), L("গত কুইজে এখানে ২টি ভুল হয়েছিল", "You got 2 wrong here in the last quiz")],
    ["lbl w", L("MCQ কুইজ", "MCQ quiz"), L("বল ও গতি · ৫টি প্রশ্ন", "Force and motion · 5 questions"), L("বোর্ডে প্রায়ই আসে", "Comes up often in boards")],
    ["lbl n", L("সৃজনশীল", "Creative"), L("ভরবেগের সংরক্ষণ", "Conservation of momentum"), L("পুরো নম্বর পেতে লেখার অভ্যাস দরকার", "Practise writing for full marks")],
  ]
  return (
    <section className="tone-sprout" id="today" aria-labelledby="today-t">
      <Blobs />
      <div className="wrap today-grid">
        <div>
          <p data-r="top" className="kicker">{t.kicker}</p>
          <Heading id="today-t" text={t.title} />
          <p className="lead" data-r="zoom">{t.lead}</p>
          <div className="habits">
            {t.habits.map((h, i) => (
              <div key={h.title} className="habit" data-r="left" style={vars({ "--st": i })}><b>{h.title}</b><span>{h.body}</span></div>
            ))}
          </div>
        </div>
        <div className="demo" data-r="right">
          <div className="row">
            <b>{L("আজকের কাজ", "Today's tasks")}</b>
            <span className="apill coinp" style={{ fontSize: 15 }}><i className="cdot" />{digits(85, lang)}</span>
          </div>
          <div className="bars">{done.map((_, i) => <i key={i} className={i < count ? "on" : undefined} />)}</div>
          {tasks.map(([cls, label, title, why], i) => (
            <button key={title} type="button" className={done[i] ? "dt done" : "dt"} aria-pressed={done[i]} onClick={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))}>
              <span className="t"><span className={cls}>{label}</span><b>{title}</b><small>{why}</small></span>
              <span className="tk"><svg viewBox="0 0 24 24" aria-hidden><path d="M5 13l5 5 9-11" /></svg></span>
            </button>
          ))}
          <p className="dnote"><span>{L("সব শেষে", "Finish all for")}</span> <strong>{L("কয়েন উপহার", "a Coin gift")}</strong> · <span>{L("নমুনা ডেমো", "Sample demo")}</span></p>
          <div className={count === 3 ? "reward on" : "reward"} role="status">
            <span className="grab" />
            <Fox pose="cheer" />
            <h4>{L("আজকের সব কাজ শেষ!", "All done for today!")}</h4>
            <p>{L("টানা ৬ দিন", "6 days in a row")}</p>
            <p className="got">{L("কয়েন উপহার", "Coin gift")}</p>
            <button type="button" onClick={() => setDone([false, false, false])}>{L("আবার করে দেখো", "Try it again")}</button>
            {SPARKS.map((style, i) => <i key={i} className="spark" style={style} aria-hidden />)}
          </div>
        </div>
      </div>
    </section>
  )
}
