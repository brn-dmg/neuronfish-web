import assert from "node:assert/strict"
import { test } from "node:test"
import { bn, en, getContent } from "./index.ts"
import { langFromPath, otherLangPath } from "./lang.ts"

test("Bangla overrides English and missing keys fall back to English", () => {
  const c = getContent("bn")
  assert.equal(c.footer.privacy, bn.footer?.privacy)
  assert.equal(c.brand, en.brand) // not translated yet: falls back
  assert.equal(getContent("en").footer.privacy, "Privacy")
})

test("language paths", () => {
  assert.equal(langFromPath("/dikkha"), "bn")
  assert.equal(langFromPath("/dikkha/checkout"), "bn")
  assert.equal(langFromPath("/dikkha/en"), "en")
  assert.equal(langFromPath("/dikkha/en/checkout"), "en")
  assert.equal(otherLangPath("/dikkha"), "/dikkha/en")
  assert.equal(otherLangPath("/dikkha/checkout"), "/dikkha/en/checkout")
  assert.equal(otherLangPath("/dikkha/en"), "/dikkha")
  assert.equal(otherLangPath("/dikkha/en/checkout"), "/dikkha/checkout")
})

test("Bangla lists replace the English list as a whole", () => {
  const c = getContent("bn")
  assert.ok(Array.isArray(c.home.story.steps))
  assert.equal(c.home.story.steps.length, 4)
  assert.equal(c.home.story.steps[0].title, bn.home?.story?.steps?.[0]?.title)
  assert.equal(getContent("en").home.story.steps[0].title, "Stuck on a line? Ask right there")
})

test("sign-in and checkout have Bangla for every string", () => {
  const missing = (e: object, b: object | undefined, path: string): string[] =>
    Object.entries(e).flatMap(([k, v]) => {
      const other = (b as Record<string, unknown> | undefined)?.[k]
      if (typeof v === "object") return missing(v, other as object | undefined, `${path}.${k}`)
      return other ? [] : [`${path}.${k}`]
    })
  assert.deepEqual(missing(en.checkout, bn.checkout, "checkout"), [])
  assert.deepEqual(missing(en.auth, bn.auth, "auth"), [])
})
