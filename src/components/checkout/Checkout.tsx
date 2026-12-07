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
  | { v: "packages"; packages: Package[]; notice?: ErrKey }
  | { v: "order"; order: Order }
  | { v: "expired" }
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
      return { v: "packages", packages: await api.listPackages(), notice }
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
  useEffect(() => {
    if (Number.isNaN(orderExpiry)) return
    const id = setTimeout(() => setView({ v: "expired" }), Math.min(2 ** 31 - 1, Math.max(0, orderExpiry - Date.now())))
    return () => clearTimeout(id)
  }, [orderExpiry])

  async function pick(pkg: Package) {
    try {
      setView({ v: "order", order: await api.createOrder(pkg.package_id) })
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
        setView({ v: "expired" })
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

  return (
    <Shell title={t.title} lead={studentName ? fill(t.account, { name: studentName }) : undefined} art={brand.art?.[screen]} result={screen === "added" || screen === "pending" || screen === "expired"}>
      {view.v === "loading" && <p className="ck-muted" role="status">{t.loading}</p>}

      {view.v === "error" && (
        <>
          <p role="alert" className="ck-err">{t.errors[view.key]}</p>
          <button className="ck-btn" onClick={() => go()}>{t.retry}</button>
        </>
      )}

      {view.v === "packages" && (
        <>
          <h2>{t.pickPackage}</h2>
          {view.notice && <p role="alert" className="ck-err">{t.errors[view.notice]}</p>}
          {view.packages.map((p) => (
            <button key={p.package_id} onClick={() => pick(p)} className="ck-pack">
              <span>
                <span className="ck-tag">{fill(t.coins, { coins: num(p.coins, brand.locale) })}</span>
                {p.bonus_coins > 0 && <small>{fill(t.bonus, { bonus: num(p.bonus_coins, brand.locale) })}</small>}
              </span>
              <span className="ck-price">৳{num(p.amount_bdt, brand.locale)}</span>
            </button>
          ))}
        </>
      )}

      {view.v === "order" && !canPay(view.order) && (
        <>
          <p role="alert" className="ck-err">{t.errors.payNotReady}</p>
          <button className="ck-btn" onClick={() => go()}>{t.retry}</button>
        </>
      )}

      {view.v === "order" && canPay(view.order) && <OrderView key={view.order.order_code} order={view.order} t={t} locale={brand.locale} onSubmit={submit} onChange={() => changePackage(view.order)} />}

      {view.v === "expired" && (
        <>
          <span className="ck-badge ck-warn" aria-hidden>!</span>
          <h2>{t.expiredTitle}</h2>
          <p className="ck-muted">{t.expiredBody}</p>
          <button className="ck-btn" onClick={() => go()}>{t.newOrder}</button>
        </>
      )}

      {view.v === "done" && <Done payment={view.payment} balance={view.balance} brand={brand} />}
    </Shell>
  )
}

function OrderView({ order, t, locale, onSubmit, onChange }: { order: Order; t: CheckoutCopy; locale?: string; onSubmit: (o: Order, trx: string, payer: string) => Promise<ErrKey | null>; onChange: () => Promise<ErrKey | null> }) {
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
      <div className="ck-row">
        <span className="ck-tag">{fill(t.coins, { coins: num(order.coins, locale) })}</span>
        <span className="ck-amount">৳{num(order.amount_bdt, locale)}</span>
      </div>
      <p className="ck-partner">{t.partnerLine}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={order.qr_image_url} alt={t.qrAlt} width={240} height={240} className="ck-qr" />
      <p className="ck-muted">{t.scanQr}</p>
      <dl>
        <div className="ck-kv"><dt>{t.merchantNumber}</dt><dd>{order.merchant_number}</dd></div>
        <div className="ck-kv"><dt>{t.orderCode}</dt><dd>{order.order_code}</dd></div>
      </dl>
      <p className="ck-muted ck-small">{fill(t.payBefore, { time })}</p>

      <form onSubmit={send} className="ck-form ck-divided">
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
      <span className={added ? "ck-badge" : "ck-badge ck-warn"} aria-hidden>{added ? "✓" : "…"}</span>
      <h2>{added ? t.doneAddedTitle : t.donePendingTitle}</h2>
      <p className="ck-muted">{added ? t.doneAddedBody : t.donePendingBody}</p>
      <p className="ck-muted">{t.orderCode}: {payment.order_code}</p>
      <div className="ck-balance">{fill(t.balance, { coins: num(balance, brand.locale) })}</div>
      <a className="ck-btn" href={brand.homeHref}>{t.backHome}</a>
    </>
  )
}
