import type { Order } from "./types.ts"

// The server fills these from its config; until they are set it returns empty strings.
export const canPay = (o: Pick<Order, "merchant_number" | "qr_image_url">): boolean =>
  Boolean(o.merchant_number && o.qr_image_url)
