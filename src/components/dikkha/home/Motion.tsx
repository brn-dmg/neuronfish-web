"use client"

import { useEffect } from "react"

// Scroll reveals and the hero phone's lean. Content is fully visible without it:
// the hidden start state only applies once this adds `js` to the page wrapper.
export function Motion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".dk-home")
    if (!root) return
    root.classList.add("js")
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add("in")
          io.unobserve(e.target)
        }),
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    )
    root.querySelectorAll("[data-r],[data-words]").forEach((el) => io.observe(el))

    const scene = root.querySelector<HTMLElement>(".scene")
    const phone = root.querySelector<HTMLElement>(".hero-phone")
    const lean = matchMedia("(hover:hover) and (min-width:900px) and (prefers-reduced-motion:no-preference)").matches
    const move = (e: PointerEvent) => {
      const r = scene!.getBoundingClientRect()
      phone!.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 16 - 3).toFixed(2)}deg`)
      phone!.style.setProperty("--rx", `${(-((e.clientY - r.top) / r.height - 0.5) * 9).toFixed(2)}deg`)
    }
    const reset = () => {
      phone!.style.removeProperty("--ry")
      phone!.style.removeProperty("--rx")
    }
    if (lean && scene && phone) {
      scene.addEventListener("pointermove", move)
      scene.addEventListener("pointerleave", reset)
    }
    return () => {
      io.disconnect()
      scene?.removeEventListener("pointermove", move)
      scene?.removeEventListener("pointerleave", reset)
    }
  }, [])
  return null
}
