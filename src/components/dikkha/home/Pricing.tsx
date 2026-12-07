import { createCheckoutApi, type Package } from "@/lib/checkout"
import type { Lang } from "@/content/dikkha/lang"
import { PricingDialog } from "./PricingDialog"

// Packs come from the same client as the checkout. Before the live API exists this is the mock
// list, which matches the real packs.
async function loadPackages(): Promise<Package[]> {
  try {
    return await createCheckoutApi(() => null).listPackages()
  } catch (e) {
    // The pop-up still opens without the pack list; the log says why it is missing.
    console.error("Pricing: could not load the Coin packs", e)
    return []
  }
}

export async function Pricing({ lang }: { lang: Lang }) {
  return <PricingDialog lang={lang} packages={await loadPackages()} />
}
