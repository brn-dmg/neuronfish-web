import type { CheckoutBrand } from "@/components/checkout/brand"
import { getContent } from "@/content/dikkha"
import type { Lang } from "@/content/dikkha/lang"

// Professor Foxie's pose on each sign-in and checkout screen.
const fox = (pose: string) => `/dikkha/fox/${pose}.webp`
export const dikkhaArt: NonNullable<CheckoutBrand["art"]> = {
  signin: fox("wave"), code: fox("phone"), setup: fox("phone"), loading: fox("think"), packs: fox("wave"), pay: fox("coin"),
  notready: fox("shrug"), added: fox("cheer"), pending: fox("think"), expired: fox("shrug"), error: fox("shrug"),
}

export function dikkhaBrand(lang: Lang): CheckoutBrand {
  return { name: "Dikkha", art: dikkhaArt, locale: lang === "bn" ? "bn-BD" : undefined, homeHref: lang === "en" ? "/dikkha/en" : "/dikkha", copy: getContent(lang).checkout }
}
