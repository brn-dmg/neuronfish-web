// What an app (Dikkha, later Poshra and BCS) hands to the shared Checkout.
// Colors are not here: they come from the CSS variables (--ck-*) the app's layout defines.

export type CheckoutCopy = {
  title: string
  account: string // {name}
  pickPackage: string
  coins: string // {coins}
  bonus: string // {bonus}
  partnerLine: string
  scanQr: string
  qrAlt: string
  merchantNumber: string
  orderCode: string
  payBefore: string // {time}
  payHint: string
  trxLabel: string
  payerLabel: string
  submit: string
  changePackage: string
  openOrder: string
  expiredTitle: string
  expiredBody: string
  newOrder: string
  doneAddedTitle: string
  doneAddedBody: string
  donePendingTitle: string
  donePendingBody: string
  balance: string // {coins}
  backHome: string
  loading: string
  retry: string
  step: string // {n}
  balanceNow: string // {coins}
  suggested: string
  continue: string // {amount}
  once: string
  copy: string
  copied: string
  heads: { packs: string; pay: string; added: string; pending: string; expired: string }
  errors: {
    invalidPayer: string
    invalidTrx: string
    duplicateTrx: string
    paymentInProgress: string
    tooManyAttempts: string
    orderNotOpen: string
    orderNotFound: string
    invalidPackage: string
    payNotReady: string
    network: string
    generic: string
  }
}

/** The screens that can carry a picture beside the card. */
export type CheckoutScreen = "signin" | "code" | "setup" | "loading" | "packs" | "pay" | "notready" | "added" | "pending" | "expired" | "error"

export type CheckoutBrand = {
  art?: Partial<Record<CheckoutScreen, string>> // image URL per screen
  name: string
  /** For digits and times, e.g. "bn-BD". Omit for plain Latin digits and the browser's time format. */
  locale?: string
  homeHref: string
  copy: CheckoutCopy
}
