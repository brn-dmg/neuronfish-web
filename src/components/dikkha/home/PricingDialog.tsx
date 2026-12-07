"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { getContent } from "@/content/dikkha"
import { digits } from "@/content/dikkha/digits"
import type { Lang } from "@/content/dikkha/lang"
import type { Package } from "@/lib/checkout"
import { checkoutEnabled } from "@/lib/checkout/flag"
import { DIKKHA_PLAY_STORE_URL } from "@/lib/constants"
import { useSession } from "../SessionProvider"
import { Fox } from "./shared"

const POSES = ["wave", "coin", "thumbs", "cheer"]
const perCoin = (p: Package) => p.amount_bdt / p.coins

// Opens from any link ending in #prices (header, hero, final section), and on load with that hash.
// No weekly counts or per-feature Coin costs here: they are not confirmed.
export function PricingDialog({ lang, packages }: { lang: Lang; packages: Package[] }) {
  const { home, nav } = getContent(lang)
  const L = (bn: string, en: string) => (lang === "en" ? en : bn)
  const { current } = useSession()
  const dialog = useRef<HTMLDialogElement>(null)
  const packsAt = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const [pose, setPose] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const best = packages.length > 1 ? Math.min(...packages.map(perCoin)) : null
  const picked = pick === null ? null : packages[pick]

  useEffect(() => {
    const show = () => {
      if (dialog.current?.open) return
      dialog.current?.showModal()
      setOpen(true)
    }
    // Capture phase: runs before Next's <Link>, which then leaves the click alone.
    const click = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.('a[href$="#prices"]') || e.metaKey || e.ctrlKey || e.shiftKey) return
      e.preventDefault()
      show()
    }
    if (location.hash === "#prices") show()
    document.addEventListener("click", click, true)
    return () => document.removeEventListener("click", click, true)
  }, [])

  useEffect(() => {
    if (!open || matchMedia("(prefers-reduced-motion:reduce)").matches) return
    const id = setInterval(() => setPose((p) => (p + 1) % POSES.length), 3200)
    return () => clearInterval(id)
  }, [open])

  const closed = () => {
    setOpen(false)
    if (location.hash === "#prices") history.replaceState(null, "", location.pathname + location.search)
  }

  const say = [L("ফ্রিতে শুরু করো", "Start for free"), L("দরকার হলে কয়েন", "Coins when you need them"), L("একবারই পেমেন্ট", "Just one payment"), L("অ্যাপে আর ওয়েবে একই", "Same on app and web")]
  const free = [L("প্র্যাকটিস আর বোর্ড প্রশ্ন", "Practice and Board Questions"), L("মডেল টেস্ট", "Model tests"), L("আজকের কাজ", "Today's tasks")]
  const uses = [
    [L("চ্যাট", "Chat"), L("পড়ার যেকোনো প্রশ্নে ধাপে ধাপে উত্তর", "Step-by-step answers to any study question"), <path key="p" d="M4 5h16v11H9l-5 4z" />],
    [L("CQ ছবি তুলে নম্বর", "CQ marking by photo"), L("হাতের লেখা দেখে পয়েন্ট ধরে নম্বর", "Marks point by point from your handwriting"), <g key="p"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></g>],
    [L("ফ্ল্যাশকার্ড সেট", "Flashcard set"), L("সূত্র আর সংজ্ঞা মনে রাখার কার্ড", "Cards for formulas and definitions"), <g key="p"><path d="M7 4h11v14H7z" /><path d="M4 7v13h11" /></g>],
    [L("রিভিশন শিট", "Revision Sheet"), L("পরীক্ষার আগে এক পাতায় ঝালিয়ে নেওয়া", "One page to revise before exams"), <g key="p"><path d="M6 3h9l4 4v14H6z" /><path d="M9 11h7M9 15h7" /></g>],
    [L("ইনফোগ্রাফিক", "Infographic"), L("একটি বিষয় এক নজরে বোঝার ছবি", "A picture that explains a topic at a glance"), <path key="p" d="M4 20V10M10 20V4M16 20v-7M21 20H3" />],
  ] as const

  return (
    <dialog ref={dialog} className="dk-pop" lang={lang} aria-labelledby="pop-t" onClose={closed} onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
      <div className="dlg">
        <button type="button" className="x" aria-label={L("বন্ধ করো", "Close")} onClick={() => dialog.current?.close()}>✕</button>
        <div className="body">
          <section className="hero">
            <div>
              <small>{nav.prices}</small>
              <h2 id="pop-t">{L("ফ্রিতে শুরু করো, দরকার হলে ", "Start free, ")}<em>{L("কয়েন কিনে নাও", "buy Coins")}</em>{L("", " when you need them")}</h2>
              <p>{checkoutEnabled ? L("কোনো সাবস্ক্রিপশন নেই। একবারই পেমেন্ট, বিকাশ দিয়ে।", "No subscription. One payment, with bKash.") : home.prices.payNoteSoon}</p>
              <div className="hacts">
                <a className="btn" href={DIKKHA_PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">{L("অ্যাপ ডাউনলোড করো, ফ্রিতে শুরু করো", "Get the app, start free")}</a>
                {packages.length > 0 && <button type="button" className="btn2" onClick={() => packsAt.current?.scrollIntoView({ behavior: "smooth" })}>{L("প্যাক দেখো", "See packs")} ↓</button>}
              </div>
            </div>
            <div className="foxst" aria-hidden>
              <i className="disc" /><i className="fc" /><i className="fc" /><i className="fc" />
              <div key={pose} className="say">{say[pose]}</div>
              <div className="foxb">{POSES.map((p, i) => <Fox key={p} pose={p} className={i === pose ? "fx on" : "fx"} />)}</div>
            </div>
          </section>

          <section className="free">
            <div>
              <h3>{L("সবসময় ফ্রি", "Always free")}</h3>
              <ul className="ticks">{free.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
            <div>
              <h3>{L("প্রতি সপ্তাহে ফ্রি AI সাহায্য", "Free AI help every week")}</h3>
              <p>{L("AI-এর কাজে কিছু ফ্রি ব্যবহার, প্রতি সপ্তাহে নতুন করে। এগুলো শেষ হলে তবেই কয়েন লাগে।", "Some free use of the AI features, renewed weekly. Coins are needed only after that runs out.")}</p>
            </div>
          </section>

          {packages.length > 0 && (
            <section ref={packsAt}>
              <div className="sh">
                <h3>{L("ফ্রি আর কয়েনের প্যাক", "Free and Coin packs")}</h3>
                <p>{checkoutEnabled ? L("প্যাক বেছে নিলেও পেমেন্টের আগে কিছু কাটে না।", "Choosing a pack charges nothing until you pay.") : home.prices.payNoteSoon}</p>
              </div>
              <div className="packs">
                <article className="pk free">
                  <span className="ribbon">{L("সবসময়", "Always")}</span>
                  <span className="cn"><i className="ic0" />{L("ফ্রি", "Free")}</span>
                  <span className="pr num">৳{digits(0, lang)}</span>
                  <span className="per">{L("কোনো কয়েন বা পেমেন্ট লাগে না", "No Coins or payment needed")}</span>
                  <span className="eq">{L("প্রতি সপ্তাহে কিছু ফ্রি AI সাহায্য", "Some free AI help every week")}</span>
                  <a className="sel" href={DIKKHA_PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">{L("অ্যাপ ডাউনলোড করো", "Get the app")}</a>
                </article>
                {packages.map((p, i) => {
                  const ribbon = perCoin(p) === best ? L("প্রতি কয়েনে সবচেয়ে কম দাম", "Lowest price per Coin") : packages.length === 3 && i === 1 ? L("বেশিরভাগের জন্য", "For most students") : null
                  const card = (
                    <>
                      {ribbon && <span className="ribbon">{ribbon}</span>}
                      <span className="cn"><i className="cd" />{home.prices.pack.replace("{coins}", digits(p.coins, lang))}</span>
                      <span className="pr num">৳{digits(p.amount_bdt, lang)}</span>
                      <span className="per">{L(`প্রতি কয়েনে ≈ ৳${digits(perCoin(p).toFixed(2), lang)}`, `≈ ৳${perCoin(p).toFixed(2)} per Coin`)}</span>
                      <span className="tags">
                        {p.bonus_coins > 0 ? <span className="bon">{home.prices.bonus.replace("{bonus}", digits(p.bonus_coins, lang))}</span> : <span className="nob">{L("বোনাস নেই", "No bonus")}</span>}
                      </span>
                    </>
                  )
                  // A pack can be chosen only once the checkout is on.
                  return checkoutEnabled ? (
                    <button key={p.package_id} type="button" className="pk" aria-pressed={pick === i} onClick={() => setPick(pick === i ? null : i)}>
                      {card}
                      <span className="sel">{pick === i ? L("✓ বেছে নেওয়া হয়েছে", "✓ Selected") : L("এই প্যাক নাও", "Choose this pack")}</span>
                    </button>
                  ) : (
                    <article key={p.package_id} className="pk">{card}</article>
                  )
                })}
              </div>
              <div className="chips">
                <span>{L("প্র্যাকটিস সবসময় ফ্রি", "Practice is always free")}</span>
                <span>{L("একবারই পেমেন্ট", "One payment")}</span>
                <span>{L("কোনো সাবস্ক্রিপশন নেই", "No subscription")}</span>
              </div>
            </section>
          )}

          <section>
            <div className="sh">
              <h3>{L("কয়েন দিয়ে কী হয়", "What Coins do")}</h3>
              <p>{L("ফ্রি সীমা শেষ হলে তবেই এগুলোতে কয়েন খরচ হয়।", "These cost Coins only after the free limit.")}</p>
            </div>
            <div className="uses">
              {uses.map(([name, about, icon]) => (
                <div key={name} className="use">
                  <span className="ic"><svg viewBox="0 0 24 24" aria-hidden>{icon}</svg></span>
                  <div><b>{name}</b><br /><small>{about}</small></div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {checkoutEnabled && (
          <div className="buybar">
            <div>
              {picked ? (
                <>
                  <small>{L("অ্যাপের অ্যাকাউন্ট দিয়েই সাইন ইন করো", "Sign in with your app account")}</small>
                  <b className="num">{home.prices.pack.replace("{coins}", digits(picked.coins, lang))} · ৳{digits(picked.amount_bdt, lang)}</b>
                </>
              ) : packages.length === 0 ? (
                <small>{L("অ্যাপের অ্যাকাউন্ট দিয়েই সাইন ইন করো", "Sign in with your app account")}</small>
              ) : (
                <>
                  <small>{L("একটি প্যাক বেছে নাও", "Choose a pack")}</small>
                  <b>{L("পেমেন্টের আগে কিছু কাটে না", "Nothing is charged before you pay")}</b>
                </>
              )}
            </div>
            <Link
              className="btn"
              href={lang === "en" ? "/dikkha/en/checkout" : "/dikkha/checkout"}
              // Checkout preselects this pack, also after the sign-in step in between.
              onClick={() => (picked ? sessionStorage.setItem("ck-pack", picked.package_id) : sessionStorage.removeItem("ck-pack"))}
            >
              {current ? nav.buyCoins : L("সাইন ইন করে কেনো", "Sign in to buy")}
            </Link>
          </div>
        )}
      </div>
    </dialog>
  )
}
