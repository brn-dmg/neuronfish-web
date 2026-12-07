import { dikkhaJsonLd } from "@/content/dikkha/seo"
import type { Lang } from "@/content/dikkha/lang"
import { JsonLd } from "./JsonLd"
import { ChapterMap } from "./home/ChapterMap"
import { Faq } from "./home/Faq"
import { FinalCta } from "./home/FinalCta"
import { Groups } from "./home/Groups"
import { Hero } from "./home/Hero"
import { LearningStyle } from "./home/LearningStyle"
import { Motion } from "./home/Motion"
import { Parents } from "./home/Parents"
import { Pricing } from "./home/Pricing"
import { Questions } from "./home/Questions"
import { Story } from "./home/Story"
import { Today } from "./home/Today"
import { Tools } from "./home/Tools"

// The product page. The header and footer are in the layout.
export function DikkhaHome({ lang }: { lang: Lang }) {
  return (
    <>
      <div lang={lang} className="dk-home">
        <JsonLd data={dikkhaJsonLd(lang)} />
        <div className="progress" aria-hidden />
        <Hero lang={lang} />
        <Questions lang={lang} />
        <Story lang={lang} />
        <LearningStyle lang={lang} />
        <ChapterMap lang={lang} />
        <Today lang={lang} />
        <Tools lang={lang} />
        <Groups lang={lang} />
        <Parents lang={lang} />
        <Faq lang={lang} />
        <FinalCta lang={lang} />
        <Motion />
      </div>
      {/* Outside .dk-home, so the page's section styles do not reach into the pop-up. */}
      <Pricing lang={lang} />
    </>
  )
}
