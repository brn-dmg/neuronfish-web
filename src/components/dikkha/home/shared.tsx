import type { CSSProperties } from "react"
import { DIKKHA_PLAY_STORE_URL } from "@/lib/constants"

/** CSS custom properties in a style prop. */
export const vars = (v: Record<string, string | number>) => v as CSSProperties

const SIDES = [[-1, 0], [1, 0], [0, -1], [0, 1]]

/** Words that arrive one by one. Whole words only, so Bangla conjuncts are never split. */
export const words = (text: string) =>
  text.split(/\s+/).map((w, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="wd" aria-hidden style={vars({ "--i": i, "--sx": SIDES[i % 4][0], "--sy": SIDES[i % 4][1] })}>{w}</span>
    </span>
  ))

export function Heading({ id, text }: { id?: string; text: string }) {
  return <h2 id={id} data-words="" aria-label={text}>{words(text)}</h2>
}

export const Blobs = () => <div className="blobs" aria-hidden><i /><i /></div>

const POSE_SIZE = { width: 490, height: 705 }

/** Professor Foxie. Decorative unless given an `alt`. */
export function Fox({ pose, alt = "", ...props }: { pose: string; alt?: string; className?: string; style?: CSSProperties; "data-r"?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/dikkha/fox/${pose}.webp`} alt={alt} {...POSE_SIZE} {...props} />
}

export function PlayButton({ label }: { label: string }) {
  return (
    <div className="stores">
      <a className="store" href={DIKKHA_PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" aria-label={label}>
        <svg viewBox="0 0 24 24" aria-hidden><path d="M5 3.6c0-.9 1-1.5 1.8-1l13.1 7.6c.8.5.8 1.6 0 2.1L6.8 20c-.8.5-1.8-.1-1.8-1z" /></svg>
        <span><small>GET IT ON</small><b>Google Play</b></span>
      </a>
    </div>
  )
}
