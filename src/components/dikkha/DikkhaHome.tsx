import { dikkhaJsonLd } from "@/content/dikkha/seo"
import type { Lang } from "@/content/dikkha/lang"
import { JsonLd } from "./JsonLd"
import { Faq } from "./home/Faq"
import { FinalCta } from "./home/FinalCta"
import { Groups } from "./home/Groups"
import { Hero } from "./home/Hero"
import { Motion } from "./home/Motion"
import { Parents } from "./home/Parents"
import { Prices } from "./home/Prices"
import { Questions } from "./home/Questions"
import { Story } from "./home/Story"
import { Tools } from "./home/Tools"

// The product page. The header and footer are in the layout.
export function DikkhaHome({ lang }: { lang: Lang }) {
  return (
    <div lang={lang} className="dk-home">
      <JsonLd data={dikkhaJsonLd(lang)} />
      <div className="progress" aria-hidden />
      <Hero lang={lang} />
      <Questions lang={lang} />
      <Story lang={lang} />
      <Tools lang={lang} />
      <Groups lang={lang} />
      <Prices lang={lang} />
      <Parents lang={lang} />
      <Faq lang={lang} />
      <FinalCta lang={lang} />
      <Motion />
    </div>
  )
}
