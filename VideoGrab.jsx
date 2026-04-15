import { useState, useRef } from "react";

const platforms = [
  { id: "youtube", label: "YouTube", color: "#FF0000", icon: "▶" },
  { id: "tiktok", label: "TikTok", color: "#00f2ea", icon: "♪" },
  { id: "instagram", label: "Instagram", color: "#E1306C", icon: "◈" },
  { id: "facebook", label: "Facebook", color: "#1877F2", icon: "f" },
  { id: "twitter", label: "Twitter/X", color: "#1DA1F2", icon: "✕" },
];

const qualities = ["1080p HD", "720p HD", "480p", "360p", "Audio Only (MP3)"];

function detectPlatform(url) {
  if (!url) return null;
  if (url.includes("youtube.com") || url.includes("youtu.be")) return "youtube";
  if (url.includes("tiktok.com")) return "tiktok";
  if (url.includes("instagram.com")) return "instagram";
  if (url.includes("facebook.com") || url.includes("fb.watch")) return "facebook";
  if (url.includes("twitter.com") || url.includes("x.com")) return "twitter";
  return null;
}

function isValidUrl(url) {
  try { new URL(url); return true; } catch { return false; }
}

export default function VideoGrab() {
  const [url, setUrl] = useState("");
  const [quality, setQuality] = useState("1080p HD");
  const [stage, setStage] = useState("idle"); // idle | fetching | ready | error
  const [progress, setProgress] = useState(0);
  const [videoInfo, setVideoInfo] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const inputRef = useRef(null);

  const detected = detectPlatform(url);
  const detectedPlatform = platforms.find(p => p.id === detected);

  const mockFetch = () => {
    if (!isValidUrl(url)) {
      setErrorMsg("Please enter a valid video URL.");
      setStage("error");
      return;
    }
    if (!detected) {
      setErrorMsg("Unsupported platform. Paste a link from YouTube, TikTok, Instagram, Facebook, or Twitter/X.");
      setStage("error");
      return;
    }

    setStage("fetching");
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setVideoInfo({
            title: `${detectedPlatform.label} Video`,
            duration: "3:42",
            thumbnail: null,
            platform: detectedPlatform,
          });
          setStage("ready");
          return 100;
        }
        return prev + Math.random() * 18;
      });
    }, 120);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch {
      inputRef.current?.focus();
    }
  };

  const reset = () => {
    setUrl("");
    setStage("idle");
    setProgress(0);
    setVideoInfo(null);
    setErrorMsg("");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080c14",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'DM Mono', 'Courier New', monospace",
      padding: "2rem",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(0,255,180,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,255,180,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      }} />

      {/* Glow blob */}
      <div style={{
        position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
        width: 600, height: 300,
        background: "radial-gradient(ellipse, rgba(0,255,180,0.08) 0%, transparent 70%)",
        zIndex: 0, pointerEvents: "none",
      }} />

      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 680 }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            background: "rgba(0,255,180,0.08)", border: "1px solid rgba(0,255,180,0.2)",
            borderRadius: 99, padding: "4px 14px", marginBottom: "1rem",
            fontSize: 11, color: "#00ffb4", letterSpacing: "0.15em", textTransform: "uppercase",
          }}>
            ⚡ Lightning Fast Downloads
          </div>
          <h1 style={{
            fontSize: "clamp(2.2rem, 6vw, 3.6rem)",
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 800,
            color: "#fff",
            margin: 0,
            letterSpacing: "-0.03em",
            lineHeight: 1,
          }}>
            Video<span style={{ color: "#00ffb4" }}>Grab</span>
          </h1>
          <p style={{
            marginTop: "0.75rem", color: "#4a5568",
            fontSize: "0.9rem", letterSpacing: "0.05em",
          }}>
            Paste any link. Pick quality. Done.
          </p>
        </div>

        {/* Platform badges */}
        <div style={{
          display: "flex", gap: "0.5rem", justifyContent: "center",
          flexWrap: "wrap", marginBottom: "2rem",
        }}>
          {platforms.map(p => (
            <div key={p.id} style={{
              padding: "4px 12px", borderRadius: 99,
              border: `1px solid ${detected === p.id ? p.color : "rgba(255,255,255,0.08)"}`,
              background: detected === p.id ? `${p.color}18` : "rgba(255,255,255,0.02)",
              color: detected === p.id ? p.color : "#555",
              fontSize: 12, fontWeight: 600, letterSpacing: "0.04em",
              transition: "all 0.2s",
            }}>
              {p.icon} {p.label}
            </div>
          ))}
        </div>

        {/* Main card */}
        <div style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 20,
          padding: "2rem",
          backdropFilter: "blur(12px)",
        }}>

          {stage === "idle" || stage === "error" ? (
            <>
              {/* URL input */}
              <div style={{
                display: "flex", gap: "0.5rem", alignItems: "stretch",
                background: "rgba(255,255,255,0.04)",
                border: `1px solid ${stage === "error" ? "#ff4d4d" : "rgba(255,255,255,0.1)"}`,
                borderRadius: 12, padding: "4px",
              }}>
                <input
                  ref={inputRef}
                  value={url}
                  onChange={e => { setUrl(e.target.value); if (stage === "error") setStage("idle"); }}
                  placeholder="https://youtube.com/watch?v=..."
                  style={{
                    flex: 1, background: "transparent", border: "none", outline: "none",
                    color: "#fff", fontSize: "0.9rem", padding: "10px 14px",
                    fontFamily: "inherit",
                  }}
                />
                <button onClick={handlePaste} style={{
                  background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                  color: "#888", borderRadius: 8, padding: "8px 14px", cursor: "pointer",
                  fontSize: 12, whiteSpace: "nowrap",
                }}>
                  Paste
                </button>
              </div>

              {stage === "error" && (
                <p style={{ color: "#ff6b6b", fontSize: 13, margin: "0.5rem 0 0", paddingLeft: 4 }}>
                  ⚠ {errorMsg}
                </p>
              )}

              {/* Quality selector */}
              <div style={{ marginTop: "1.25rem" }}>
                <div style={{ color: "#555", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                  Quality
                </div>
                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                  {qualities.map(q => (
                    <button key={q} onClick={() => setQuality(q)} style={{
                      padding: "6px 14px", borderRadius: 8, cursor: "pointer",
                      border: quality === q ? "1px solid #00ffb4" : "1px solid rgba(255,255,255,0.08)",
                      background: quality === q ? "rgba(0,255,180,0.1)" : "rgba(255,255,255,0.02)",
                      color: quality === q ? "#00ffb4" : "#666",
                      fontSize: 12, fontFamily: "inherit", fontWeight: 600,
                      transition: "all 0.15s",
                    }}>
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Download button */}
              <button onClick={mockFetch} style={{
                width: "100%", marginTop: "1.5rem",
                background: "linear-gradient(135deg, #00ffb4, #00c896)",
                border: "none", borderRadius: 12, padding: "14px",
                color: "#080c14", fontWeight: 800, fontSize: "0.95rem",
                fontFamily: "inherit", letterSpacing: "0.05em", cursor: "pointer",
                textTransform: "uppercase",
                boxShadow: "0 0 30px rgba(0,255,180,0.25)",
              }}>
                ⬇ Grab Video
              </button>
            </>
          ) : stage === "fetching" ? (
            <div style={{ textAlign: "center", padding: "1.5rem 0" }}>
              <div style={{ color: "#00ffb4", fontSize: 13, letterSpacing: "0.1em", marginBottom: "1rem" }}>
                FETCHING VIDEO...
              </div>
              <div style={{
                height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 99, overflow: "hidden",
              }}>
                <div style={{
                  height: "100%", width: `${Math.min(progress, 100)}%`,
                  background: "linear-gradient(90deg, #00ffb4, #00c896)",
                  borderRadius: 99, transition: "width 0.1s",
                  boxShadow: "0 0 12px rgba(0,255,180,0.5)",
                }} />
              </div>
              <div style={{ color: "#555", fontSize: 12, marginTop: "0.75rem" }}>
                {Math.min(Math.round(progress), 100)}%
              </div>
            </div>
          ) : stage === "ready" && videoInfo ? (
            <div>
              {/* Video info */}
              <div style={{
                display: "flex", gap: "1rem", alignItems: "center",
                padding: "1rem", background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12,
                marginBottom: "1.5rem",
              }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 10, flexShrink: 0,
                  background: `${videoInfo.platform.color}22`,
                  border: `1px solid ${videoInfo.platform.color}44`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, color: videoInfo.platform.color,
                }}>
                  {videoInfo.platform.icon}
                </div>
                <div style={{ flex: 1, overflow: "hidden" }}>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: "0.9rem", marginBottom: 3 }}>
                    {videoInfo.title}
                  </div>
                  <div style={{ color: "#555", fontSize: 12 }}>
                    {videoInfo.platform.label} · {videoInfo.duration} · {quality}
                  </div>
                </div>
                <div style={{
                  background: "rgba(0,255,180,0.1)", border: "1px solid rgba(0,255,180,0.2)",
                  color: "#00ffb4", borderRadius: 99, fontSize: 11, padding: "3px 10px",
                }}>
                  Ready
                </div>
              </div>

              {/* Download & New buttons */}
              <div style={{ display: "flex", gap: "0.75rem" }}>
                <a
                  href={url}
                  download
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    flex: 2,
                    background: "linear-gradient(135deg, #00ffb4, #00c896)",
                    border: "none", borderRadius: 12, padding: "13px",
                    color: "#080c14", fontWeight: 800, fontSize: "0.9rem",
                    fontFamily: "inherit", letterSpacing: "0.05em", cursor: "pointer",
                    textTransform: "uppercase", textAlign: "center", textDecoration: "none",
                    display: "block",
                    boxShadow: "0 0 30px rgba(0,255,180,0.25)",
                  }}>
                  ⬇ Download Now
                </a>
                <button onClick={reset} style={{
                  flex: 1, background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 12, padding: "13px",
                  color: "#888", fontWeight: 600, fontSize: "0.85rem",
                  fontFamily: "inherit", cursor: "pointer",
                }}>
                  New
                </button>
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer */}
        <p style={{ textAlign: "center", marginTop: "1.5rem", color: "#2a3444", fontSize: 12 }}>
          YouTube · TikTok · Instagram · Facebook · Twitter/X
        </p>
      </div>

      {/* Font imports */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700;800&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        input::placeholder { color: #2a3444; }
        button:active { transform: scale(0.98); }
      `}</style>
    </div>
  );
}
