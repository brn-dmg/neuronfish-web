import Link from "next/link"
import { getContent } from "@/content/dikkha"
import { digits } from "@/content/dikkha/digits"
import type { Lang } from "@/content/dikkha/lang"
import { checkoutEnabled } from "@/lib/checkout/flag"
import { ExamCountdown } from "./ExamCountdown"
import { Fox, PlayButton, vars } from "./shared"

const Tick = () => (
  <span className="tk"><svg viewBox="0 0 24 24"><path d="M5 13l5 5 9-11" /></svg></span>
)

// No "start on the web" button and no App Store button: J2 has no web app and there is no App Store link yet.
export function Hero({ lang }: { lang: Lang }) {
  const t = getContent(lang).home.hero
  const L = (bn: string, en: string) => (lang === "en" ? en : bn)
  let word = 0
  const line = (text: string) =>
    text.split(" ").map((w, i) => (
      <span key={i}>
        {i > 0 && " "}
        <span className="wd" style={vars({ "--i": word++ })}>{w}</span>
      </span>
    ))
  return (
    <div className="hero">
      <div className="wrap hero-grid">
        <div className="copy">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 aria-label={t.title.join(" ")}>
            {t.title.map((text, i) => (
              <span key={text} className="ln" aria-hidden>
                {i === t.highlight ? <em>{line(text)}</em> : line(text)}
              </span>
            ))}
          </h1>
          <p className="sub">{t.body}</p>
          <ExamCountdown lang={lang} text={t.daysLeft} fallback="" className="sr-only" />
          <PlayButton label={t.playLabel} />
          {/* Always here: narrow screens hide the header links, so this opens pricing on phones. */}
          <Link className="buy" href={lang === "en" ? "/dikkha/en#prices" : "/dikkha#prices"}>
            <span>{checkoutEnabled ? t.buy : getContent(lang).nav.prices}</span> <span aria-hidden>→</span>
          </Link>
        </div>

        {/* A sample of the app, for show only. */}
        <div className="scene" aria-hidden>
          <div className="tiles">{Array.from({ length: 6 }, (_, i) => <i key={i} className="tile" />)}</div>
          <div className="hero-phone">
            <div className="ph">
              <div className="sc day">
                <div className="apphead"><div className="h"><small>{L("শুভ সন্ধ্যা", "Good evening")}</small><b>{L("রাফি", "Rafi")}</b></div><span className="apill streak">{L("টানা ৬ দিন", "6 days in a row")}</span><span className="apill coinp"><i className="cdot" />{digits(85, lang)}</span></div>
                <div className="appbody">
                  <div className="acard">
                    <div className="row"><b>{L("আজকের কাজ", "Today's tasks")}</b><span><span className="cnt day-n" />/{digits(3, lang)}</span></div>
                    <div className="bars"><i /><i /><i /></div>
                    <div className="task"><div className="t"><span className="lbl">{L("পড়া", "Reading")}</span><b>{L("নিউটনের দ্বিতীয় সূত্র", "Newton's second law")}</b><small>{L("গত কুইজে এখানে ২টি ভুল হয়েছিল", "You got 2 wrong here in the last quiz")}</small></div><Tick /></div>
                    <div className="task"><div className="t"><span className="lbl w">{L("MCQ কুইজ", "MCQ quiz")}</span><b>{L("বল ও গতি · ৫টি প্রশ্ন", "Force and motion · 5 questions")}</b><small>{L("বোর্ডে প্রায়ই আসে", "Comes up often in boards")}</small></div><Tick /></div>
                    <div className="task"><div className="t"><span className="lbl n">{L("সৃজনশীল", "Creative")}</span><b>{L("ভরবেগের সংরক্ষণ", "Conservation of momentum")}</b><small>{L("পুরো নম্বর পেতে লেখার অভ্যাস দরকার", "Practise writing for full marks")}</small></div><Tick /></div>
                  </div>
                  <div className="ssc row"><b>SSC {digits(2027, lang)}</b><ExamCountdown lang={lang} text={t.daysLeft} fallback="" className="days" /></div>
                  <div className="acard row" style={{ justifyContent: "flex-start", gap: "1em" }}>
                    <div className="gauge"><svg viewBox="0 0 100 58"><path d="M8 54a42 42 0 0 1 84 0" stroke="#E6E9E4" /><path className="fg day-g" pathLength={100} d="M8 54a42 42 0 0 1 84 0" /></svg><b><span className="cnt day-p" />%</b></div>
                    <div><b>{L("প্রস্তুতি", "Readiness")}</b><br /><span className="up">{L("▲ এই সপ্তাহে +৩%", "▲ +3% this week")}</span></div>
                  </div>
                  <div className="acard">
                    <b>{L("এই দুই বিষয়ে আরও সময় দাও", "Give these two more time")}</b>
                    {[L("গণিত", "Maths"), L("ইংরেজি", "English")].map((s) => (
                      <div key={s} className="row" style={{ marginTop: ".25em" }}><span>{s}</span><span className="needs">{L("আরও দরকার", "Needs work")}</span></div>
                    ))}
                  </div>
                </div>
                <div className="tabbar"><b>{L("হোম", "Home")}</b><span>{L("বিষয়", "Subjects")}</span><span>{L("চ্যাট", "Chat")}</span><span>{L("খাতা", "Khata")}</span></div>
              </div>
            </div>
          </div>
          <div className="foxes">
            <div className="hop">
              {["wave", "think", "phone", "thumbs", "coin", "cheer"].map((pose, i) => <Fox key={pose} pose={pose} className={`p${i + 1}`} />)}
            </div>
          </div>
          <div className="say">
            <span>{L("আমি Professor Foxie", "I'm Professor Foxie")}</span>
            <span>{L("বুঝিনি? চ্যাটে জিজ্ঞেস করো", "Didn't get it? Ask in Chat")}</span>
            <span>{L("ছবি তুলে জিজ্ঞেস করো", "Ask with a photo")}</span>
            <span>{L("ঠিক হয়েছে!", "That's right!")}</span>
            <span><i className="cdot" />{L("কয়েন উপহার", "Coin gift")}</span>
            <span>{L("আজকের কাজ শেষ", "Today's tasks done")}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
