import "./checkout.css"

// The frame of every checkout screen: a dark brand panel beside one card. Colors come from the
// layout's --ck-* variables, so a new app only defines those and passes its own picture.
export function Shell({ title, art, result, children }: { title: string; art?: string; result?: boolean; children: React.ReactNode }) {
  return (
    <div className="ck-shell">
      <div className="ck-side">
        <div className="ck-title">
          <h1>{title}</h1>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {art && <img src={art} alt="" width={490} height={705} />}
      </div>
      <div className="ck-pane">
        <div className={result ? "ck-card ck-result" : "ck-card"}>{children}</div>
      </div>
    </div>
  )
}
