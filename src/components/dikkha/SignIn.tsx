"use client"

import { useEffect, useState } from "react"
import { Shell } from "@/components/checkout/Shell"
import { formLang, getContent } from "@/content/dikkha"
import { dikkhaArt } from "@/content/dikkha/brand"
import { digits } from "@/content/dikkha/digits"
import type { Lang } from "@/content/dikkha/lang"
import { latinDigits, normalizePhone, type VerifyOtpResult } from "@/lib/auth"
import { CheckoutApiError } from "@/lib/checkout/errors"
import { DIKKHA_PLAY_STORE_URL } from "@/lib/constants"
import { GoogleButton } from "./GoogleButton"
import { useSession } from "./SessionProvider"

type Errors = ReturnType<typeof getContent>["auth"]["errors"]

function errorKey(e: unknown): keyof Errors {
  if (!(e instanceof CheckoutApiError)) return "generic"
  switch (e.detail) {
    case "network_error": return "network"
    case "Invalid phone format": return "invalidPhone"
    case "Invalid OTP":
    case "No OTP found for this phone":
    case "OTP already used": return "invalidOtp"
    case "OTP expired": return "otpExpired"
    case "OTP verification locked": return "otpLocked"
    case "Failed to send OTP SMS": return "smsFailed"
    case "Invalid Google token": return "googleFailed"
    case "Google sign-in unavailable": return "googleUnavailable"
    default: return e.status === 429 ? "tooManyRequests" : "generic"
  }
}

const RESEND_SECONDS = 60 // the app waits 60 s too; the backend allows 3 codes per phone per hour

export function SignIn({ lang }: { lang: Lang }) {
  const t = getContent(lang).auth
  const textLang = formLang(lang) // English if the Bangla form text is ever missing
  const { ready, session, current, auth } = useSession()
  const [step, setStep] = useState<"phone" | "otp" | "needs-setup">("phone")
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [error, setError] = useState<keyof Errors | null>(null)
  const [busy, setBusy] = useState(false)
  const [wait, setWait] = useState(0)

  useEffect(() => {
    if (wait <= 0) return
    const id = setTimeout(() => setWait((w) => w - 1), 1000)
    return () => clearTimeout(id)
  }, [wait])

  async function run(fn: () => Promise<void>) {
    setBusy(true)
    setError(null)
    try {
      await fn()
    } catch (e) {
      setError(errorKey(e))
    } finally {
      setBusy(false)
    }
  }

  const send = () =>
    run(async () => {
      const normalized = normalizePhone(phone)
      if (!normalized) throw new CheckoutApiError(400, "Invalid phone format")
      await auth.sendOtp(normalized)
      setStep("otp")
      setWait(RESEND_SECONDS)
    })

  // Phone code and Google give the same result.
  const finish = (r: VerifyOtpResult) => {
    // Accounts that have not finished setup in the app cannot buy Coins: keep no tokens.
    if (r.needs_profile || r.is_new) return setStep("needs-setup")
    session.signIn(r, r.user?.name ?? null)
  }

  const verify = () => run(async () => finish(await auth.verifyOtp(normalizePhone(phone)!, latinDigits(otp.trim()))))
  const google = (idToken: string) => run(async () => finish(await auth.googleSignIn(idToken)))

  if (!ready) return null

  const restart = () => { setStep("phone"); setOtp(""); setError(null); setWait(0) }
  const shell = (screen: "signin" | "code" | "setup", children: React.ReactNode) => (
    <div lang={textLang}>
      <Shell title={screen === "setup" ? t.title : t.heads[screen]} art={dikkhaArt[screen]}>{children}</Shell>
    </div>
  )

  if (current) {
    return shell("signin", (
      <>
        <p>
          {t.signedInAs}{current.name && <> <strong>{current.name}</strong></>}
        </p>
        <button className="ck-btn" onClick={session.signOut}>
          {t.signOut}
        </button>
      </>
    ))
  }

  if (step === "needs-setup") {
    return shell("setup", (
      <>
        <h2>{t.needsSetupTitle}</h2>
        <p className="ck-muted">{t.needsSetupBody}</p>
        <a className="ck-btn" href={DIKKHA_PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
          {t.getApp}
        </a>
        <button type="button" className="ck-link" onClick={restart}>
          {t.changeNumber}
        </button>
      </>
    ))
  }

  return shell(step === "phone" ? "signin" : "code", (
    <>
      <h2>{step === "phone" ? t.title : t.otpLabel}</h2>
      {step === "phone" && <GoogleButton onCredential={google} disabled={busy} orLabel={t.or} />}
      <form
        className="ck-form"
        onSubmit={(e) => {
          e.preventDefault()
          if (step === "phone") send()
          else verify()
        }}
      >
        {step === "phone" ? (
          <label>
            {t.phoneLabel}
            <input type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          </label>
        ) : (
          <input className="ck-code" aria-label={t.otpLabel} placeholder="••••••" inputMode="numeric" autoComplete="one-time-code" value={otp} onChange={(e) => setOtp(e.target.value)} required />
        )}
        {error && (
          <p role="alert" className="ck-err">
            {t.errors[error]}
          </p>
        )}
        <button className="ck-btn" disabled={busy}>
          {step === "phone" ? t.sendCode : t.verify}
        </button>
        {step === "otp" && (
          <div className="ck-links">
            <button type="button" className="ck-link" onClick={send} disabled={busy || wait > 0}>
              {wait > 0 ? t.sendAgainIn.replace("{n}", digits(wait, textLang)) : t.sendAgain}
            </button>
            <button type="button" className="ck-link" onClick={restart}>
              {t.changeNumber}
            </button>
          </div>
        )}
      </form>
    </>
  ))
}
