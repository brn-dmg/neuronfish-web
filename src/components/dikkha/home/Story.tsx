"use client"

import { useEffect, useRef, useState } from "react"
import { getContent } from "@/content/dikkha"
import { digits } from "@/content/dikkha/digits"
import type { Lang } from "@/content/dikkha/lang"
import { Blobs, Fox, Heading, vars } from "./shared"

export function Story({ lang }: { lang: Lang }) {
  const t = getContent(lang).home.story
  const L = (bn: string, en: string) => (lang === "en" ? en : bn)
  const [cur, setCur] = useState(0)
  const steps = useRef<HTMLDivElement>(null)

  // The step that has crossed the middle of the screen picks the phone screen.
  useEffect(() => {
    const onScroll = () => {
      const line = innerHeight * (innerWidth < 900 ? 0.72 : 0.6)
      let index = 0
      Array.from(steps.current?.children ?? []).forEach((el, i) => {
        if (el.getBoundingClientRect().top < line) index = i
      })
      setCur(index)
    }
    addEventListener("scroll", onScroll, { passive: true })
    const first = requestAnimationFrame(onScroll) // a reload can land mid-section
    return () => {
      cancelAnimationFrame(first)
      removeEventListener("scroll", onScroll)
    }
  }, [])

  const scr = (i: number) => (cur === i ? "scr on" : "scr")
  const acts = [L("খাতায় রাখো", "Save to Khata"), L("আরও সহজ করে", "Simpler")].map((a) => <span key={a}>{a}</span>)
  return (
    <section className="tone-white story" id="how" aria-labelledby="story-t">
      <Blobs />
      <div className="wrap">
        <div className="story-grid">
          <div className="head">
            <p data-r="top" className="kicker">{t.kicker}</p>
            <Heading id="story-t" text={t.title} />
          </div>
          <div className="stage" data-s={cur} aria-hidden>
            {t.steps.map((s, i) => <span key={s.n} className={cur === i ? "bign on" : "bign"}>{digits(i + 1, lang)}</span>)}
            <div className="ph">
              <div className="sc">
                <div className={scr(0)}>
                  <div className="apphead"><div className="h"><small>{L("পদার্থবিজ্ঞান · অধ্যায় ৩", "Physics · Chapter 3")}</small><b>{L("বল", "Force")}</b></div></div>
                  <div className="bookp">
                    <h4>{L("৩.৩ নিউটনের গতির দ্বিতীয় সূত্র", "3.3 Newton's second law")}</h4>
                    <span>{L("বস্তুর ওপর বল প্রয়োগ করলে তার ভরবেগ বদলায়।", "A force on an object changes its momentum.")}</span>{" "}
                    <span className="hl">{L("ভরবেগের পরিবর্তনের হার প্রযুক্ত বলের সমানুপাতিক", "The rate of change of momentum is proportional to the applied force")}</span>{" "}
                    <span>{L("এবং বল যেদিকে ক্রিয়া করে পরিবর্তনও সেদিকে ঘটে।", "and happens in the direction of the force.")}</span>
                    <span className="bkf en">F = ma</span>
                    <span>{L("একই ভরের দুটি বস্তুর একটিতে দ্বিগুণ বল দিলে তার ত্বরণও দ্বিগুণ হয়।", "Give one of two equal masses double the force and its acceleration doubles too.")}</span>
                    <h4 className="bkh2">{L("৩.৪ বলের একক", "3.4 The unit of force")}</h4>
                    <span>{L("বলের SI একক নিউটন (N)। ১ নিউটন বল ১ kg ভরের বস্তুতে ১ m/s² ত্বরণ সৃষ্টি করে।", "The SI unit of force is the newton (N). 1 N gives a 1 kg mass an acceleration of 1 m/s².")}</span>
                  </div>
                  <span className="sel">{L("ব্যাখ্যা করো", "Explain")}</span>
                  <div className="sheet">
                    <span className="grab" />
                    <h4>{L("ব্যাখ্যা", "Explain")}</h4>
                    <span>{L("মানে, যত জোরে ধাক্কা দেবে, বস্তুর গতি তত তাড়াতাড়ি বদলাবে। দ্বিগুণ বল, দ্বিগুণ দ্রুত বদল।", "The harder you push, the faster its motion changes. Double the force, double the change.")}</span>
                    <div className="acts">{acts}</div>
                  </div>
                </div>
                <div className={scr(1)}>
                  <div className="apphead"><div className="h"><b>{L("ছবি তুলে জিজ্ঞেস করো", "Ask with a photo")}</b></div></div>
                  <div className="paper"><span>{L("একটি বাস ২ ঘণ্টায় ১৪৪ km পথ যায়। বাসটির গড় দ্রুতি কত m/s?", "A bus covers 144 km in 2 hours. What is its average speed in m/s?")}</span><span className="scan" /></div>
                  <div className="sols">
                    {[[L("দেওয়া আছে:", "Given:"), "s = 144000 m, t = 7200 s"], [L("সূত্র:", "Formula:"), "v = s / t"], [L("বসাই:", "Substitute:"), "v = 144000 / 7200"], [L("উত্তর:", "Answer:"), "v = 20 m/s"]].map(([label, value], i) => (
                      <div key={value} className="sol" style={vars({ "--i": i })}><span>{label}</span> <span className="en">{value}</span></div>
                    ))}
                  </div>
                  <div className="acts pacts">{acts}</div>
                </div>
                <div className={scr(2)}>
                  <div className="apphead"><div className="h"><small>{L("পদার্থবিজ্ঞান", "Physics")}</small><b>{L("চ্যাট", "Chat")}</b></div></div>
                  <div className="chat">
                    <div className="me">bol ar toron kivabe mile?</div>
                    <div className="thinking"><Fox pose="think" /><span>{L("প্রশ্ন বুঝছি…", "Understanding your question…")}</span></div>
                    <div className="ai">
                      <b className="en">F = ma</b>
                      <span>{L("। একই বল দিলে হালকা বস্তুর ত্বরণ বেশি হয়, ভারী বস্তুর কম।", ". With the same force, a lighter object accelerates more and a heavier one less.")}</span>
                      <br />
                      <span className="src">{L("অধ্যায় ৩ · টপিক ৩.৩ থেকে", "From Chapter 3 · Topic 3.3")}</span>
                    </div>
                    <div className="me">ar ektu sohoj kore bolo</div>
                    <div className="ai"><span>{L("ধরো একটা খালি ঠেলাগাড়ি আর একটা ভরা ঠেলাগাড়ি। সমান জোরে ঠেললে খালিটা তাড়াতাড়ি গতি পায়।", "Think of an empty cart and a full one. Push both equally hard, and the empty one speeds up faster.")}</span></div>
                  </div>
                  <div className="chatbar"><span>{L("প্রশ্ন লেখো…", "Type a question…")}</span></div>
                </div>
                <div className={scr(3)}>
                  <div className="apphead"><div className="h"><small>{L("সৃজনশীল প্রশ্ন · গ অংশ", "Creative Question · part C")}</small><b>{L("ফলাফল", "Result")}</b></div></div>
                  <div className="appbody">
                    <div className="acard">
                      <div className="row"><span>{L("নম্বর", "Marks")}</span><span className="score">{L("২ / ৩", "2 / 3")}</span></div>
                      <div className="mp" style={vars({ "--i": 0, marginTop: ".5em" })}><i>✓</i><span><span>{L("সূত্রটি ঠিকভাবে লিখেছ", "Formula written correctly")}</span><small>{L("জ্ঞান · পেয়েছ", "Knowledge · earned")}</small></span></div>
                      <div className="mp" style={vars({ "--i": 1 })}><i>✓</i><span><span>{L("মান বসিয়ে হিসাব ঠিক আছে", "Substitution is right")}</span><small>{L("প্রয়োগ · পেয়েছ", "Application · earned")}</small></span></div>
                      <div className="mp" style={vars({ "--i": 2 })}><i className="x">✕</i><span><span>{L("শেষে একক লেখা হয়নি", "The unit at the end is missing")}</span><small>{L("প্রয়োগ · পাওনি", "Application · missed")}</small></span></div>
                    </div>
                    <div className="acard tipnote"><b>{L("পুরো নম্বর পেতে", "For full marks")}</b><br /><span>{L("উত্তরের শেষে একক লিখবে।", "Write the unit at the end.")}</span></div>
                    <div className="acard"><b>{L("একই ধরনের আরেকটি প্রশ্ন", "A similar question")}</b><br /><small>{L("একই টপিক থেকে, আবার চেষ্টা করো।", "Same Topic, so you can try again.")}</small><span className="cbtn">{L("লিখে ফেলো", "Write it")}</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="steps" ref={steps}>
            {t.steps.map((step, i) => (
              <article key={step.n} className={cur === i ? "step now" : "step"}>
                <p className="n">{step.n}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
