import assert from "node:assert/strict"
import { test } from "node:test"
import { canPay } from "./canPay.ts"

test("an order can be paid only with both a QR and a merchant number", () => {
  assert.equal(canPay({ merchant_number: "01700000000", qr_image_url: "https://x/qr.png" }), true)
  assert.equal(canPay({ merchant_number: "", qr_image_url: "https://x/qr.png" }), false)
  assert.equal(canPay({ merchant_number: "01700000000", qr_image_url: "" }), false)
})
