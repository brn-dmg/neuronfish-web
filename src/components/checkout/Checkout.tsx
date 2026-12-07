"use client"

import { useEffect, useState } from "react"
import { latinDigits, normalizePhone } from "@/lib/auth/types"
import { canPay } from "@/lib/checkout/canPay"
import { CheckoutApiError } from "@/lib/checkout/errors"
import type { CheckoutApi, Order, Package, Payment } from "@/lib/checkout/types"
import type { CheckoutBrand, CheckoutCopy, CheckoutScreen } from "./brand"
import { Shell } from "./Shell"

type ErrKey = keyof CheckoutCopy["errors"]

type View =
  | { v: "loading" }
  | { v: "error"; key: ErrKey }
  | { v: "packages"; packages: Package[]; balance: number | null; notice?: ErrKey }
  | { v: "order"; order: Order }
  | { v: "expired"; code: string }
  | { v: "done"; payment: Payment; balance: number }

const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""))

function errKey(e: unknown): ErrKey {
  if (!(e instanceof CheckoutApiError)) return "generic"
  switch (e.detail) {
    case "network_error": return "network"
    case "trx_id_invalid": return "invalidTrx"
    case "payer_msisdn_invalid": return "invalidPayer"
    case "trx_id_duplicate": return "duplicateTrx"
    case "payment_in_progress": return "paymentInProgress"
    case "too_many_attempts": return "tooManyAttempts"
    case "order_not_open":
    case "order_expired": return "orderNotOpen"
    case "order_not_found": return "orderNotFound"
    case "invalid_package": return "invalidPackage"
    default: return "generic"
  }
}

const num = (n: number, locale?: string) => (locale ? n.toLocaleString(locale, { useGrouping: false }) : String(n))

export function Checkout({ brand, api, studentName }: { brand: CheckoutBrand; api: CheckoutApi; studentName: string | null }) {
  const t = brand.copy
  const [view, setView] = useState<View>({ v: "loading" })

  // Resume the open order if there is one, otherwise show the packages.
  async function resolve(notice?: ErrKey): Promise<View> {
    try {
      return { v: "order", order: await api.getOpenOrder() }
    } catch (e) {
      if (!(e instanceof CheckoutApiError && e.detail === "order_not_found")) return { v: "error", key: errKey(e) }
    }
    try {
      // The balance is a nicety: without it the packs still show.
      const [packages, balance] = await Promise.all([api.listPackages(), api.getWallet().then((w) => w.coins_balance, () => null)])
      return { v: "packages", packages, balance, notice }
    } catch (e) {
      return { v: "error", key: errKey(e) }
    }
  }
  const go = async (notice?: ErrKey) => {
    setView({ v: "loading" })
    setView(await resolve(notice))
  }

  useEffect(() => {
    let alive = true
    resolve().then((v) => alive && setView(v))
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // An open order expires after 60 minutes; show it as soon as it does.
  const orderExpiry = view.v === "order" ? Date.parse(view.order.expires_at) : NaN
  const orderCode = view.v === "order" ? view.order.order_code : ""
  useEffect(() => {
    if (Number.isNaN(orderExpiry)) return
    const id = setTimeout(() => setView({ v: "expired", code: orderCode }), Math.min(2 ** 31 - 1, Math.max(0, orderExpiry - Date.now())))
    return () => clearTimeout(id)
  }, [orderExpiry, orderCode])

  async function pick(pkg: Package) {
    try {
      const order = await api.createOrder(pkg.package_id)
      sessionStorage.removeItem("ck-pack")
      setView({ v: "order", order })
    } catch (e) {
      await go(errKey(e))
    }
  }

  async function changePackage(order: Order): Promise<ErrKey | null> {
    try {
      await api.cancelOrder(order.order_code)
    } catch (e) {
      const key = errKey(e)
      // An order that is already closed is fine: the reload below shows the right state.
      if (key !== "orderNotOpen" && key !== "orderNotFound") return key
    }
    await go()
    return null
  }

  async function submit(order: Order, trx: string, payer: string): Promise<ErrKey | null> {
    try {
      const r = await api.submitTrx(order.order_code, { trx_id: latinDigits(trx).trim().toUpperCase(), payer_msisdn: payer })
      const balance = await api.getWallet().then((w) => w.coins_balance, () => r.coins_balance)
      setView({ v: "done", payment: r.payment, balance })
      return null
    } catch (e) {
      if (e instanceof CheckoutApiError && e.detail === "order_expired") {
        setView({ v: "expired", code: order.order_code })
        return null
      }
      const key = errKey(e)
      if (key === "orderNotOpen" || key === "orderNotFound") {
        await go(key)
        return null
      }
      return key
    }
  }

  const screen: CheckoutScreen =
    view.v === "packages" ? "packs"
    : view.v === "order" ? (canPay(view.order) ? "pay" : "notready")
    : view.v === "done" ? (coinsAdded(view.payment) ? "added" : "pending")
    : view.v

  const account = studentName ? (
    <div className="ck-acct">
      <span aria-hidden>{[...studentName][0]}</span>
      <p>{fill(t.account, { name: studentName })}</p>
    </div>
  ) : null
  const title = screen === "packs" || screen === "pay" || screen === "added" || screen === "pending" || screen === "expired" ? t.heads[screen] : t.title

  return (
    <Shell title={title} art={brand.art?.[screen]} result={screen === "added" || screen === "pending" || screen === "expired"}>
      {view.v === "loading" && <p className="ck-muted" role="status">{t.loading}</p>}

      {view.v === "error" && (
        <>
          <p role="alert" className="ck-err">{t.errors[view.key]}</p>
          <button className="ck-btn" onClick={() => go()}>{t.retry}</button>
        </>
      )}

      {view.v === "packages" && <Packs packages={view.packages} balance={view.balance} account={account} notice={view.notice} brand={brand} onPick={pick} />}

      {view.v === "order" && !canPay(view.order) && (
        <>
          <p role="alert" className="ck-err">{t.errors.payNotReady}</p>
          <button className="ck-btn" onClick={() => go()}>{t.retry}</button>
        </>
      )}

      {view.v === "order" && canPay(view.order) && <OrderView key={view.order.order_code} order={view.order} t={t} locale={brand.locale} account={account} onSubmit={submit} onChange={() => changePackage(view.order)} />}

      {view.v === "expired" && (
        <>
          <span className="ck-badge ck-warn" aria-hidden>!</span>
          <h2>{t.expiredTitle}</h2>
          <p className="ck-muted">{t.expiredBody}</p>
          <Copyable label={t.orderCode} value={view.code} t={t} />
          <button className="ck-btn" onClick={() => go()}>{t.newOrder}</button>
        </>
      )}

      {view.v === "done" && <Done payment={view.payment} balance={view.balance} brand={brand} />}
    </Shell>
  )
}

function Progress({ step, t, locale }: { step: number; t: CheckoutCopy; locale?: string }) {
  return (
    <div className="ck-steps">
      {[1, 2, 3].map((i) => <i key={i} className={i <= step ? "on" : undefined} />)}
      <span>{fill(t.step, { n: num(step, locale) })}</span>
    </div>
  )
}

/** A value the student retypes in bKash, with a copy button. */
function Copyable({ label, value, t }: { label: string; value: string; t: CheckoutCopy }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="ck-kv">
      <span>{label}</span>
      <b>{value}</b>
      {/* No clipboard (old browser, http): the value stays selectable. */}
      <button type="button" onClick={() => navigator.clipboard?.writeText(value).then(() => setCopied(true), () => {})}>
        {copied ? t.copied : t.copy}
      </button>
    </div>
  )
}

function Packs({ packages, balance, account, notice, brand, onPick }: { packages: Package[]; balance: number | null; account: React.ReactNode; notice?: ErrKey; brand: CheckoutBrand; onPick: (p: Package) => Promise<void> }) {
  const t = brand.copy
  const middle = packages.length === 3 ? 1 : 0
  const [selected, setSelected] = useState(() => {
    const wanted = packages.findIndex((p) => p.package_id === sessionStorage.getItem("ck-pack"))
    return wanted < 0 ? middle : wanted
  })
  const [busy, setBusy] = useState(false)
  const chosen = packages[selected]
  return (
    <>
      <Progress step={1} t={t} locale={brand.locale} />
      <h2>{t.pickPackage}</h2>
      {balance !== null && <p className="ck-muted">{fill(t.balanceNow, { coins: num(balance, brand.locale) })}</p>}
      {account}
      {notice && <p role="alert" className="ck-err">{t.errors[notice]}</p>}
      {packages.map((p, i) => (
        <button key={p.package_id} type="button" className="ck-pack" aria-pressed={i === selected} onClick={() => { sessionStorage.setItem("ck-pack", p.package_id); setSelected(i) }}>
          <i aria-hidden />
          <span>
            <span>
              <b>{fill(t.coins, { coins: num(p.coins, brand.locale) })}</b>
              {packages.length === 3 && i === middle && <span className="ck-tag ck-green">{t.suggested}</span>}
            </span>
            {p.bonus_coins > 0 && <span className="ck-tag">{fill(t.bonus, { bonus: num(p.bonus_coins, brand.locale) })}</span>}
          </span>
          <span className="ck-price">৳{num(p.amount_bdt, brand.locale)}</span>
        </button>
      ))}
      {chosen && (
        <button type="button" className="ck-btn" disabled={busy} onClick={async () => { setBusy(true); await onPick(chosen); setBusy(false) }}>
          {fill(t.continue, { amount: num(chosen.amount_bdt, brand.locale) })}
        </button>
      )}
      <p className="ck-muted ck-small ck-center">{t.once}</p>
    </>
  )
}

function OrderView({ order, t, locale, account, onSubmit, onChange }: { order: Order; t: CheckoutCopy; locale?: string; account: React.ReactNode; onSubmit: (o: Order, trx: string, payer: string) => Promise<ErrKey | null>; onChange: () => Promise<ErrKey | null> }) {
  // A different pack was chosen elsewhere, but an unpaid order is still open.
  const [otherPack] = useState(() => (sessionStorage.getItem("ck-pack") ?? order.package_id) !== order.package_id)
  const [trx, setTrx] = useState("")
  const [payer, setPayer] = useState("")
  const [error, setError] = useState<ErrKey | null>(null)
  const [busy, setBusy] = useState(false)
  const time = new Date(order.expires_at).toLocaleTimeString(locale ?? [], { hour: "2-digit", minute: "2-digit" })

  async function send(e: React.FormEvent) {
    e.preventDefault()
    const payerNumber = normalizePhone(payer) // canonical +8801XXXXXXXXX, the same form sign-in uses
    if (!payerNumber) return setError("invalidPayer")
    setBusy(true)
    setError(await onSubmit(order, trx, payerNumber))
    setBusy(false)
  }

  return (
    <>
      <Progress step={2} t={t} locale={locale} />
      {/* Two columns on wide screens (QR side, form side) so the step fits one screen. */}
      <div className="ck-pay">
        <div className="ck-col">
          <div className="ck-row">
            <span className="ck-tag">{fill(t.coins, { coins: num(order.coins, locale) })}</span>
            <span className="ck-amount">৳{num(order.amount_bdt, locale)}</span>
          </div>
          {otherPack && <p role="status" className="ck-partner">{t.openOrder}</p>}
          <p className="ck-partner">{t.partnerLine}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={order.qr_image_url} alt={t.qrAlt} width={240} height={240} className="ck-qr" />
          <p className="ck-muted ck-small">{t.scanQr}</p>
          <Copyable label={t.merchantNumber} value={order.merchant_number} t={t} />
          <Copyable label={t.orderCode} value={order.order_code} t={t} />
          <p className="ck-muted ck-small">{fill(t.payBefore, { time })}</p>
        </div>

        <form onSubmit={send} className="ck-form ck-divided">
          {account}
          <p className="ck-muted ck-small">{t.payHint}</p>
          <label>
            {t.trxLabel}
            <input value={trx} onChange={(e) => setTrx(e.target.value)} autoCapitalize="characters" autoComplete="off" required />
          </label>
          <label>
            {t.payerLabel}
            <input type="tel" inputMode="tel" placeholder="01XXXXXXXXX" value={payer} onChange={(e) => setPayer(e.target.value)} required />
          </label>
          {error && <p role="alert" className="ck-err">{t.errors[error]}</p>}
          <button className="ck-btn" disabled={busy}>{t.submit}</button>
          <button type="button" className="ck-link" disabled={busy} onClick={async () => { setBusy(true); setError(await onChange()); setBusy(false) }}>{t.changePackage}</button>
        </form>
      </div>
    </>
  )
}

// Anything else (pending, rejected, revoked) has no Coins yet.
const coinsAdded = (p: Payment) => p.status === "unverified" || p.status === "verified"

function Done({ payment, balance, brand }: { payment: Payment; balance: number; brand: CheckoutBrand }) {
  const t = brand.copy
  const added = coinsAdded(payment)
  return (
    <>
      <Progress step={3} t={t} locale={brand.locale} />
      <span className={added ? "ck-badge" : "ck-badge ck-warn"} aria-hidden>{added ? "✓" : "…"}</span>
      <h2>{added ? t.doneAddedTitle : t.donePendingTitle}</h2>
      <p className="ck-muted">{added ? t.doneAddedBody : t.donePendingBody}</p>
      <div className="ck-balance">{fill(t.balance, { coins: num(balance, brand.locale) })}</div>
      <Copyable label={t.orderCode} value={payment.order_code} t={t} />
      <a className="ck-btn" href={brand.homeHref}>{t.backHome}</a>
    </>
  )
}
