import { useEffect, useState } from "react"
import { copyToClipboard, PROFILE, WORKS, type WorkItem } from "@/data/portfolio"

export interface WorksPageProps {
  dark: boolean
  onToggleDark: () => void
  onNavigateHome: (sectionId?: string) => void
}

type FilterKey = "all" | "Matchday & Club" | "Campaign & Wide"

export default function WorksPage({ dark, onToggleDark, onNavigateHome }: WorksPageProps) {
  const [filter, setFilter] = useState<FilterKey>("all")
  const [active, setActive] = useState<number | null>(null)
  const [copied, setCopied] = useState<"email" | "phone" | null>(null)

  const copy = (kind: "email" | "phone", val: string) => {
    void copyToClipboard(val)
    setCopied(kind)
    window.setTimeout(() => setCopied((c) => (c === kind ? null : c)), 1800)
  }

  const filtered: WorkItem[] =
    filter === "all" ? WORKS : WORKS.filter((w) => w.category === filter)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
  }, [])

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null)
      if (e.key === "ArrowRight") setActive((i) => (i === null ? null : (i + 1) % filtered.length))
      if (e.key === "ArrowLeft")
        setActive((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length))
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [active, filtered.length])

  const mail = "mailto:" + PROFILE.email
  const activeItem = active !== null ? filtered[active] : null

  return (
    <div className={"wk-root" + (dark ? " ea-dark" : "")}>
      <style>{WORKS_CSS}</style>

      <header className="ea-nav ea-solid">
        <a
          className="ea-brand"
          href="#/"
          aria-label="Hariharan Sekar, home"
          onClick={(e) => {
            e.preventDefault()
            onNavigateHome()
          }}
        >
          <span className="ea-logo">
            <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 19c1-6 4-10 9-12M14 7c-1 3-1 6 1 8M14 7c3-1 5 0 6 2M14 7c-2-2-5-2-7 0M14 7c0-2 1-3 3-4" />
            </svg>
          </span>
          Hariharan
        </a>

        <nav className="ea-links" aria-label="Main">
          <a
            className="ea-link"
            href="#/"
            onClick={(e) => {
              e.preventDefault()
              onNavigateHome()
            }}
          >
            Home
          </a>
          <a
            className="ea-link"
            href="#work"
            onClick={(e) => {
              e.preventDefault()
              onNavigateHome("work")
            }}
          >
            Selected Work
          </a>
          <a
            className="ea-link"
            href="#process"
            onClick={(e) => {
              e.preventDefault()
              onNavigateHome("process")
            }}
          >
            Process
          </a>
          <a
            className="ea-link"
            href="#story"
            onClick={(e) => {
              e.preventDefault()
              onNavigateHome("story")
            }}
          >
            Highlights
          </a>
          <a
            className="ea-link"
            href="#experience"
            onClick={(e) => {
              e.preventDefault()
              onNavigateHome("experience")
            }}
          >
            Experience
          </a>
          <a className="ea-link wk-active" href="#/works" aria-current="page">
            <i className="ea-dot" aria-hidden="true" />
            Works
          </a>
          <a className="ea-link" href={mail}>
            Contact
          </a>
        </nav>

        <div className="ea-tools">
          <a className="ea-round" href={mail} aria-label="Write to Hariharan Sekar">
            <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20c1-4 4-6 7-6s6 2 7 6" />
            </svg>
          </a>
          <button
            type="button"
            className="ea-round"
            aria-label={dark ? "Light theme" : "Dark theme"}
            aria-pressed={dark}
            onClick={onToggleDark}
          >
            <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          </button>
        </div>
      </header>

      <main className="wk-main">
        <div className="wk-wrap">
          <div className="wk-head">
            <div>
              <p className="wk-eyebrow">PORTFOLIO ARCHIVE · {WORKS.length} CREATIVES</p>
              <h1 className="wk-h1">Selected Works</h1>
              <p className="wk-sub">
                Matchday posters, social creatives, club announcements and print spreads crafted for Bengaluru FC, BFC Soccer Schools, JSW Sports &amp; CricTracker.
              </p>
            </div>
            <button
              type="button"
              className="wk-back"
              onClick={() => onNavigateHome()}
            >
              ← Back to Home
            </button>
          </div>

          <div className="wk-filters" role="tablist" aria-label="Filter works">
            {(
              [
                { key: "all", label: `All (${WORKS.length})` },
                {
                  key: "Matchday & Club",
                  label: `Matchday & Club (${WORKS.filter((w) => w.category === "Matchday & Club").length})`,
                },
                {
                  key: "Campaign & Wide",
                  label: `Print & Editorial (${WORKS.filter((w) => w.category === "Campaign & Wide").length})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={filter === tab.key}
                className={"wk-tab" + (filter === tab.key ? " on" : "")}
                onClick={() => {
                  setFilter(tab.key)
                  setActive(null)
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="wk-grid">
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={"wk-card " + (item.aspect === "landscape" ? "wk-wide" : "wk-tall")}
                onClick={() => setActive(idx)}
              >
                <div className="wk-imgbox">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="wk-meta">
                  <span className="wk-title">{item.title}</span>
                  <span className="wk-cat">
                    {item.category === "Campaign & Wide" ? "Print & Editorial" : item.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>

      <footer className="wk-foot">
        <div className="wk-wrap wk-foot-inner">
          <div>
            <strong>{PROFILE.name}</strong>
            <span> · {PROFILE.title} · {PROFILE.location}</span>
          </div>
          <div className="wk-foot-links">
            <button type="button" title="Click to copy email" onClick={() => copy("email", PROFILE.email)}>
              {copied === "email" ? `Copied: ${PROFILE.email}` : PROFILE.email}
            </button>
            <button type="button" title="Click to copy phone number" onClick={() => copy("phone", PROFILE.phone)}>
              {copied === "phone" ? `Copied: ${PROFILE.phone}` : PROFILE.phone}
            </button>
            <button type="button" onClick={() => onNavigateHome()}>
              Home
            </button>
          </div>
        </div>
      </footer>

      {activeItem && (
        <div
          className="wk-lb"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActive(null)}
        >
          <div className="wk-lb-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="wk-lb-close"
              aria-label="Close preview"
              onClick={() => setActive(null)}
            >
              ✕
            </button>
            <img src={activeItem.src} alt={activeItem.title} />
            <div className="wk-lb-bar">
              <div>
                <strong>{activeItem.title}</strong>
                <span>
                  {activeItem.category === "Campaign & Wide" ? "Print & Editorial" : activeItem.category}
                </span>
              </div>
              <div className="wk-lb-nav">
                <button
                  type="button"
                  aria-label="Previous work"
                  onClick={() =>
                    setActive((i) => (i === null ? 0 : (i - 1 + filtered.length) % filtered.length))
                  }
                >
                  ←
                </button>
                <span>
                  {(active ?? 0) + 1} / {filtered.length}
                </span>
                <button
                  type="button"
                  aria-label="Next work"
                  onClick={() =>
                    setActive((i) => (i === null ? 0 : (i + 1) % filtered.length))
                  }
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const WORKS_CSS =
  ".wk-root{--bg:#f5f5f5;--ink:#141414;--mute:#7a7a7a;--card:#ffffff;--line:rgba(20,20,20,.1);--foot:#efefef;background:var(--bg);color:var(--ink);font-family:EaSans,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;min-height:100svh;display:flex;flex-direction:column;transition:background .4s ease,color .4s ease}" +
  ".wk-root.ea-dark{--bg:#0f0f10;--ink:#f4f4f4;--mute:#9a9a9a;--card:#1a1a1c;--line:rgba(255,255,255,.12);--foot:#161618}" +
  ".wk-root *{box-sizing:border-box}" +
  ".wk-root a{color:inherit;text-decoration:none}" +
  ".wk-root .ea-nav{position:sticky;top:0;z-index:50;height:80px;padding:12px clamp(20px,5vw,64px);display:flex;align-items:center;justify-content:space-between;backdrop-filter:blur(14px);background:rgba(245,245,245,.82);border-bottom:1px solid var(--line)}" +
  ".wk-root.ea-dark .ea-nav{background:rgba(15,15,16,.82)}" +
  ".wk-root .ea-brand{display:inline-flex;align-items:center;gap:10px;font-weight:600;font-size:15px;letter-spacing:-.02em}" +
  ".wk-root .ea-logo{width:34px;height:34px;border-radius:10px;background:var(--ink);color:var(--bg);display:grid;place-items:center}" +
  ".wk-root .ea-links{display:flex;align-items:center;gap:28px;font-size:13.5px;font-weight:500}" +
  ".wk-root .ea-link{display:inline-flex;align-items:center;gap:6px;opacity:.75;transition:opacity .2s}" +
  ".wk-root .ea-link:hover,.wk-root .ea-link.wk-active{opacity:1}" +
  ".wk-root .ea-dot{width:6px;height:6px;border-radius:50%;background:#ef3f6b;display:inline-block}" +
  ".wk-root .ea-tools{display:flex;align-items:center;gap:8px}" +
  ".wk-root .ea-round{width:34px;height:34px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);display:grid;place-items:center;cursor:pointer}" +
  ".wk-main{flex:1;padding:clamp(36px,6vh,72px) 0 clamp(60px,9vh,100px)}" +
  ".wk-wrap{width:min(1260px,calc(100% - 2*clamp(20px,5vw,64px)));margin:0 auto}" +
  ".wk-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;flex-wrap:wrap;margin-bottom:32px}" +
  ".wk-eyebrow{font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--mute);margin:0 0 10px}" +
  ".wk-h1{font-size:clamp(36px,5.4vw,64px);line-height:1.02;letter-spacing:-.04em;font-weight:600;margin:0}" +
  ".wk-sub{font-size:15px;line-height:1.55;color:var(--mute);max-width:560px;margin:14px 0 0}" +
  ".wk-back{padding:11px 20px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:13px;font-weight:500;cursor:pointer;transition:transform .2s}" +
  ".wk-back:hover{transform:translateY(-2px)}" +
  ".wk-filters{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:32px}" +
  ".wk-tab{padding:9px 18px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--mute);font-size:13px;font-weight:500;cursor:pointer;transition:all .2s}" +
  ".wk-tab.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}" +
  ".wk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:22px}" +
  ".wk-card{text-align:left;border:1px solid var(--line);background:var(--card);border-radius:18px;padding:12px;cursor:pointer;display:flex;flex-direction:column;gap:12px;transition:transform .28s cubic-bezier(.22,1,.36,1),box-shadow .28s}" +
  ".wk-card:hover{transform:translateY(-4px);box-shadow:0 18px 36px -18px rgba(0,0,0,.22)}" +
  ".wk-imgbox{width:100%;aspect-ratio:3/4;border-radius:12px;overflow:hidden;background:var(--bg)}" +
  ".wk-wide .wk-imgbox{aspect-ratio:4/3}" +
  ".wk-imgbox img{width:100%;height:100%;object-fit:cover;object-position:50% 25%;display:block;transition:transform .45s cubic-bezier(.22,1,.36,1)}" +
  ".wk-card:hover .wk-imgbox img{transform:scale(1.04)}" +
  ".wk-meta{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 4px 2px}" +
  ".wk-title{font-size:13px;font-weight:600;letter-spacing:-.01em;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
  ".wk-cat{font-size:11px;color:var(--mute);white-space:nowrap}" +
  ".wk-foot{background:var(--foot);border-top:1px solid var(--line);padding:26px 0;font-size:13px;color:var(--mute)}" +
  ".wk-foot-inner{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}" +
  ".wk-foot strong{color:var(--ink)}" +
  ".wk-foot-links{display:flex;align-items:center;gap:20px;flex-wrap:wrap}" +
  ".wk-foot-links button{background:none;border:none;color:var(--ink);font-weight:600;cursor:pointer;padding:0}" +
  ".wk-lb{position:fixed;inset:0;z-index:100;background:rgba(10,10,12,.86);backdrop-filter:blur(10px);display:grid;place-items:center;padding:20px}" +
  ".wk-lb-inner{position:relative;max-width:min(92vw,900px);max-height:90svh;display:flex;flex-direction:column;gap:12px;background:var(--card);color:var(--ink);padding:14px;border-radius:20px;border:1px solid var(--line)}" +
  ".wk-lb-inner img{max-width:100%;max-height:calc(90svh - 90px);object-fit:contain;border-radius:12px;background:#0a0a0c}" +
  ".wk-lb-close{position:absolute;top:22px;right:22px;width:34px;height:34px;border-radius:50%;border:none;background:rgba(0,0,0,.65);color:#fff;font-size:15px;cursor:pointer;display:grid;place-items:center}" +
  ".wk-lb-bar{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:0 6px}" +
  ".wk-lb-bar strong{display:block;font-size:14px}" +
  ".wk-lb-bar span{font-size:12px;color:var(--mute)}" +
  ".wk-lb-nav{display:flex;align-items:center;gap:10px}" +
  ".wk-lb-nav button{width:32px;height:32px;border-radius:50%;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;display:grid;place-items:center}" +
  "@media (max-width:767px){.wk-root .ea-links{display:none}}"
