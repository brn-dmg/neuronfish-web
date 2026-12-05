# Web checkout API contract (Dikkha)

> Copied from `Dikkha_AI_Backend` branch `origin/ssc-sugg` (`docs/checkout-api-contract.md`) on 2026-12-05. The backend repo is the source of truth; update this copy when it changes.

**Status:** agreed with Junaid on 2026-11-27 except the items under "To confirm". Built to the manual QR + TrxID flow, which Risad (the CTO) decided in the Dev Tasks brief. Junaid's design assumed a gateway redirect, so he adjusts to this flow. A gateway comes later as another provider behind the same API.
**For:** Junaid (neuronfish-web, `/dikkha/checkout`). **Backend:** Mrittika. See `docs/PRD-m1-m2-m3.md`.

All endpoints are under `/api` and need `Authorization: Bearer <access token>` (the same Dikkha sign-in as the app: Google or phone OTP through `/api/auth`), **except `GET /api/checkout/packages`, which is public** so the product page can list the packs to visitors who are not signed in. Errors use the existing envelope: `code`, `retryable`, `charged`, `detail`; the `detail` is the code to map to Bangla copy. An expired token gives the normal `401`.

## Sign-in (existing `/api/auth` endpoints)

| Endpoint | Request | Response |
|---|---|---|
| `POST /api/auth/send-otp` | `{ "phone" }` | `{ "success", "message" }` |
| `POST /api/auth/verify-otp` | `{ "phone", "otp" }` | `access_token`, `refresh_token`, `needs_profile`, `is_new`, and `user` when the profile is complete. Ignore the older `token` and `is_new_user` fields (kept for the old app). |
| `POST /api/auth/google` | `{ "id_token" }` | `access_token`, `refresh_token`, `is_new`, `needs_profile` |
| `POST /api/auth/refresh` | `{ "refresh_token" }` | `access_token`, `refresh_token`, `expires_in` |

The access token lasts 1 hour and the refresh token 90 days. Refresh tokens rotate: use the new one from each refresh. The backend verifies Google ID tokens against one configured web client ID. Allowing `neuronfish.dev` as an authorized origin on that OAuth client is a Google Cloud setting, and the website uses the same client ID, so no backend change is needed. Risad approved the origin change (see "To confirm"). Auth errors use the same `code`, `retryable`, `charged`, `detail` envelope.

## Flow

1. Student picks a package, the page creates an order and shows the QR, the merchant number and the order code.
2. The Student pays in the bKash app (a parent may pay, from a different number).
3. The Student enters the TrxID and the bKash number the payment came from. The backend stores the payment.
4. Ordinary accounts get the Coins at once (`unverified`). An account that has had a revoked payment gets them only after verification (`pending`).
5. The merchant statement is uploaded by an admin later. A match makes the payment `verified`. Verification usually takes about a day, and can take up to two days. The page must not promise a time or show a countdown.

## Packages

`GET /api/checkout/packages` (no token needed, short `Cache-Control: public, max-age=60`) returns `[{ "package_id", "label", "coins", "bonus_coins", "amount_bdt" }]`. `coins` is the total the Student gets; `bonus_coins` is the part of it that is a bonus (for display only); `label` is the Bangla name of the pack. Packs and prices are **not final**: they come from one config table and Junaid sends the final list when decided. The server always takes the amount and Coins from this table.

## Orders

Order object (returned by create and get):

```json
{
  "order_code": "DK-4821",
  "status": "open",
  "package_id": "pack_100",
  "coins": 110,
  "amount_bdt": 100,
  "merchant_number": "01XXXXXXXXX",
  "qr_image_url": "https://...",
  "created_at": "2026-11-28T10:00:00Z",
  "expires_at": "2026-11-28T11:00:00Z"
}
```

`status`: `open`, `submitted` (a TrxID was entered), `expired`, `cancelled`.

| Endpoint | Purpose |
|---|---|
| `POST /api/checkout/orders` `{ "package_id" }` | Creates an order. A Student has one open order at a time: creating a new one cancels the previous open order. |
| `GET /api/checkout/orders/open` | Returns the Student's current open order, or `404` with `order_not_found` when there is none. Use it when the browser lost the order code. |
| `GET /api/checkout/orders/{order_code}` | Returns the order so the page can resume after a reload. When a TrxID was submitted it also includes the `payment`. |
| `POST /api/checkout/orders/{order_code}/cancel` | Cancels an unpaid order. Only while the order is `open`. |
| `POST /api/checkout/orders/{order_code}/trx` `{ "trx_id", "payer_msisdn" }` | One step: TrxID and the bKash number it came from. Returns `{ "payment", "coins_balance" }`. The order becomes `submitted`. An ordinary account gets the Coins at once (`unverified`); an account that has had a revoked payment gets `pending` and no Coins until the payment is verified. |

`merchant_number` and `qr_image_url` come from environment config. The real values arrive Sunday, so build against placeholders until then. They are the same for every order today, but they can change later (for example when NeuronFish's own merchant account replaces the partner's), so always read them from the order response and never hardcode them.

`payer_msisdn` may be different from the Student's own number (parents often pay). The payment confirmation SMS always goes to the Student's own OTP-verified phone, never to the payer's number, so the page must not promise an SMS to the payer.

## Payments

`GET /api/checkout/payments` returns the Student's payments, newest first:

```json
{
  "id": "...",
  "order_code": "DK-4821",
  "package_id": "pack_100",
  "coins": 110,
  "amount_bdt": 100,
  "status": "unverified",
  "payer_msisdn_masked": "********789",
  "reject_reason": null,
  "created_at": "2026-11-28T10:05:00Z"
}
```

`status`: `unverified` (Coins added, waiting for the statement), `pending` (no Coins yet, added on verification), `verified`, `rejected`, `revoked`.
`reject_reason` is set only when `status` is `rejected`: `amount_mismatch`, `not_found_in_statement`, `wrong_account`, `other`.
`payer_msisdn_masked` shows only the last 3 digits.

## Balance

After a payment the page reads the balance from `GET /api/coins/wallet` (`coins_balance`).

## Coins history (for the app's Coins page)

`GET /api/coins/transactions?limit=50&before=<created_at>` returns the Coin ledger, newest first:

```json
[{ "id": "...", "amount": 110, "reason": "purchase", "created_at": "2026-11-28T10:05:00Z", "balance_after": 160 }]
```

`amount` is signed: `welcome_gift`, `purchase` and `streak_reward` are positive; `refund` (Coins taken back after a Google Play refund), `revoked` and `spend` are negative; `adjustment` can be either. Label by the sign of `amount`, not by the reason alone. `reason`: `welcome_gift`, `purchase`, `refund`, `streak_reward`, `spend`, `adjustment`, `revoked`. Payment statuses (verified, rejected) are read from `GET /api/checkout/payments`, not from this list.

## Errors

| `detail` | HTTP | When |
|---|---|---|
| `invalid_package` | 400 | Unknown `package_id` |
| `order_not_found` | 404 | Unknown order code, or not this Student's order |
| `order_expired` | 409 | The order passed `expires_at` |
| `order_not_open` | 409 | Submit or cancel on an order that is `submitted`, `cancelled` or `expired` |
| `trx_id_invalid` | 422 | TrxID format is wrong (8 to 12 letters and digits; lowercase is accepted and read as uppercase) |
| `payer_msisdn_invalid` | 422 | The payer number is not a valid Bangladesh mobile number (`01XXXXXXXXX`, `+8801XXXXXXXXX` and `8801XXXXXXXXX` are accepted) |
| `trx_id_duplicate` | 409 | This TrxID was already used (across all apps) |
| `payment_in_progress` | 409 | The Student already has an unverified or pending payment |
| `too_many_attempts` | 429 | Too many failed TrxID tries, or too many orders created (see limits). `retryable: true`; every other checkout error has `retryable: false`. |
| `401` | 401 | Expired or missing token (normal) |

`amount_mismatch` is **not** an error at submit time. The client never sends an amount, because the server takes it from the package. A mismatch is only found when the statement is matched, and it then shows as `reject_reason: amount_mismatch` on the payment.

## Limits and timers (proposed defaults)

- **Order expiry:** 60 minutes from creation (a parent may pay later). An expired order holds nothing and costs nothing.
- **TrxID tries:** at most 5 failed attempts per order and 10 per hour per Student, then `too_many_attempts`. A failed attempt is a TrxID or payer number that was refused (`trx_id_invalid`, `trx_id_duplicate`, `payer_msisdn_invalid`). While blocked, even a correct TrxID is refused until the hour passes.
- **Order creation:** at most 10 orders per hour per Student, then `too_many_attempts`.
- **Verification timeout:** none shown to the Student. Behind the scenes (every 15 minutes) a payment that no statement has matched gets a push after 24h (notification kind `payment_unmatched`, data `payment_id` and `order_code`: "we could not match your payment, check your TrxID") and is revoked after 48h (`status` becomes `revoked`; Coins history gets a negative `revoked` row for as many of the Coins as the Student still has, never below zero). This only happens if a statement uploaded **after** the payment covers the whole stretch from when its order was opened until the TrxID was submitted. With no such statement, nothing is noticed or revoked. If the first covering statement only arrives after 48h, the notice and the revoke happen in the same run. A Student with an unverified payment cannot send a corrected TrxID between the notice and the revoke (`payment_in_progress`); after the revoke they send the correct TrxID on a new order, and that payment is `pending` and gets its Coins when a statement matches it. If the Student has no Coins left (or a negative balance) the `revoked` row is not written, so Coins history shows nothing for the revoke; the payment's `status` is still `revoked`.

## CORS

Allowed origins in production: `https://neuronfish.dev` and `https://www.neuronfish.dev`. Nothing else: no wildcard, no `dikkha.ai`, no `localhost` and no Vercel previews. There is no staging backend, so build against mocks that follow this contract until M2 ships.

## To confirm

- Final packs and prices (Junaid).
- Google sign-in for the website: Mrittika adds `https://neuronfish.dev` and `https://www.neuronfish.dev` as authorized JavaScript origins on the existing web OAuth client (Firebase project `dikkha-74a15`), so the website uses the same client ID as the app.
- OpenAPI: `/docs` is off in production. An `openapi.json` generated from the code is shared once the checkout is built.
