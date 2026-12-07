import type { Metadata } from "next"
import { CheckoutPage } from "@/components/dikkha/CheckoutPage"
import { getContent } from "@/content/dikkha"

export const metadata: Metadata = { title: getContent("bn").checkout.title, robots: { index: false } }

export default function Page() {
  return <CheckoutPage lang="bn" />
}
