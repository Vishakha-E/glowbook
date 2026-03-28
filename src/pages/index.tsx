import { useState, useEffect } from "react";

const GOLD = "#C9A84C";
const OFF  = "#f5f0e8";
const DIM  = "rgba(245,240,232,0.42)";

const SLIDES = [
  { img: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=1920&q=85", tag: "Spa & Wellness", headline: ["The art of", "knowing", "your glow."] },
  { img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1920&q=85", tag: "Facial Rituals", headline: ["Skin restored", "to its most", "luminous state."] },
  { img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920&q=85", tag: "Hair Atelier", headline: ["Every strand,", "perfectly", "reconsidered."] },
];

const SERVICES = [
  { id: "I",   name: "Silk Hydration Ritual",  cat: "FACIAL",   price: "₹3,500",  dur: "60 MIN",  img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80", desc: "A precise infusion of hyaluronic acid and vitamin C serums. The skin is restored to its most luminous state." },
  { id: "II",  name: "Keratin Transformation", cat: "HAIR",     price: "₹8,500",  dur: "120 MIN", img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80", desc: "The architecture of every strand reconsidered. Frizz eliminated. Silk restored for up to three months." },
  { id: "III", name: "Scalp Renewal Therapy",  cat: "MASSAGE",  price: "₹2,800",  dur: "45 MIN",  img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80", desc: "Warm oil applied with calibrated pressure at every tension point. The mind empties. The body follows." },
  { id: "IV",  name: "Express Luminescence",   cat: "FACIAL",   price: "₹2,200",  dur: "45 MIN",  img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=80", desc: "An enzyme peel and LED light sequence that restores radiance in under an hour. No downtime. Only glow." },
  { id: "V",   name: "Bridal Atelier",         cat: "COMPLETE", price: "₹18,000", dur: "4 HRS",   img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80", desc: "Every detail attended to. Facial, hair, nails, makeup. A complete transformation for your most important day." },
];

const QUIZ = [
  { q: "What does your skin or hair need most?", opts: [{ v: "dry", l: "Deep hydration" }, { v: "frizzy", l: "Smoothness & silk" }, { v: "stress", l: "Restoration & calm" }, { v: "dull", l: "Radiance & light" }, { v: "occasion", l: "Complete transformation" }] },
  { q: "How long would you like to stay?",       opts: [{ v: "quick", l: "45 minutes" }, { v: "moderate", l: "Up to two hours" }, { v: "luxe", l: "A full afternoon" }] },
  { q: "What is your intention today?",          opts: [{ v: "refreshed", l: "To be refreshed" }, { v: "relaxed", l: "To deeply unwind" }, { v: "transformed", l: "To be transformed" }] },
];

const REC: Record<string, { name: string; cat: string; desc: string; price: string; img: string }> = {
  dry:      { name: "Silk Hydration Ritual",  cat: "FACIAL",   desc: "Hyaluronic infusion with vitamin C. Your skin, returned to its most luminous state.",   price: "₹3,500",  img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80" },
  frizzy:   { name: "Keratin Transformation", cat: "HAIR",     desc: "Every strand reconsidered. Frizz eliminated. Silk restored for three months.",           price: "₹8,500",  img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80" },
  stress:   { name: "Scalp Renewal Therapy",  cat: "MASSAGE",  desc: "Warm oil, calibrated pressure, every tension point addressed. The mind empties.",        price: "₹2,800",  img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80" },
  dull:     { name: "Express Luminescence",   cat: "FACIAL",   desc: "Enzyme peel and LED therapy. Radiance in under an hour. No downtime. Only glow.",        price: "₹2,200",  img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&q=80" },
  occasion: { name: "Bridal Atelier",         cat: "COMPLETE", desc: "Every detail attended to. Facial, hair, nails, makeup. A complete transformation.",      price: "₹18,000", img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80" },
};

export default function HomePage() {
  const [slide,  setSlide]  = useState(0);
  const [step,   setStep]   = useState(0);
  const [ans,    setAns]    = useState<Record<string,string>>({});
  const [rec,    setRec]    = useState<null | typeof REC[string]>(null);
  const [booked, setBooked] = useState(false);
  const [hovSvc, setHovSvc] = useState<string | null>(null);
  const [hovOpt, setHovOpt] = useState<string | null>(null);
  const [fade,   setFade]   = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setSlide(s => (s + 1) % SLIDES.length);
        setFade(true);
      }, 600);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const pick = (idx: number, val: string) => {
    const next = { ...ans, [String(idx)]: val };
    setAns(next);
    if (idx < QUIZ.length - 1) setStep(idx + 1);
    else setRec(REC[next["0"]] || REC["dull"]);
  };

  const cur = SLIDES[slide];

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", background: "#000", color: OFF, overflowX: "hidden" }}>
      <style>{\`
        * { box-sizing: border-box; margin: 0; }
        ::placeholder { color: rgba(245,240,232,0.22); letter-spacing: 2px; font-size: 0.78rem; font-family: inherit; }
        option { background: #0a0a0a; color: #f5f0e8; }
        input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.5) sepia(1) saturate(2) hue-rotate(10deg); opacity: 0.5; }
        @keyframes shimmer { 0%,100% { opacity: 0.5; } 50% { opacity: 1; } }
        @keyframes slideDown { from { opacity:0; transform: translateY(-10px); } to { opacity:1; transform: translateY(0); } }
      \`}</style>

      {/* ══ HERO SLIDESHOW ══ */}
      <section style={{ height: "100vh", position: "relative", overflow: "hidden" }}>
        {/* Background image with crossfade */}
        <div style={{ position: "absolute", inset: 0, transition: "opacity 0.8s ease", opacity: fade ? 1 : 0 }}>
          <img src={cur.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.2) 100%)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 40%)" }} />
        </div>

        {/* Content */}
        <div style={{ position: "relative", zIndex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 9vw" }}>
          <p style={{ fontSize: 10, letterSpacing: 8, textTransform: "uppercase", color: GOLD, marginBottom: 36, animation: "slideDown 0.6s ease both" }}>{cur.tag} · GlowBook Mumbai</p>
          <h1 style={{ fontSize: "clamp(3.5rem, 8vw, 9rem)", fontWeight: 300, lineHeight: 0.95, letterSpacing: -3, transition: "opacity 0.6s ease", opacity: fade ? 1 : 0 }}>
            {cur.headline[0]}<br />
            <em style={{ color: GOLD, fontStyle: "italic" }}>{cur.headline[1]}</em><br />
            {cur.headline[2]}
          </h1>
          <div style={{ width: 48, height: 1, background: GOLD, margin: "40px 0", opacity: 0.5 }} />
          <p style={{ fontSize: "0.95rem", color: DIM, letterSpacing: 1.5, marginBottom: 52, lineHeight: 1.9, maxWidth: 380 }}>Three questions. A single perfect treatment.<br />Reserved for you alone.</p>
          <div style={{ display: "flex", gap: 20 }}>
            <a href="#quiz" style={{ border: \`1px solid \${GOLD}\`, color: GOLD, padding: "15px 48px", textDecoration: "none", fontSize: "0.72rem", letterSpacing: 5, textTransform: "uppercase" }}>Find My Treatment</a>
            <a href="#services" style={{ color: "rgba(245,240,232,0.45)", padding: "15px 32px", textDecoration: "none", fontSize: "0.72rem", letterSpacing: 5, textTransform: "uppercase" }}>Our Rituals</a>
          </div>
        </div>

        {/* Slide indicators */}
        <div style={{ position: "absolute", bottom: 40, left: "9vw", display: "flex", gap: 10, zIndex: 2 }}>
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => { setFade(false); setTimeout(() => { setSlide(i); setFade(true); }, 300); }}
              style={{ width: i === slide ? 36 : 18, height: 2, background: i === slide ? GOLD : "rgba(201,168,76,0.3)", border: "none", cursor: "pointer", transition: "all 0.4s", padding: 0 }} />
          ))}
        </div>

        {/* Scroll cue */}
        <div style={{ position: "absolute", bottom: 36, right: "9vw", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, zIndex: 2 }}>
          <div style={{ height: 48, width: 1, background: \`linear-gradient(to bottom, rgba(201,168,76,0.6), transparent)\` }} />
          <span style={{ fontSize: 9, letterSpacing: 4, color: \`\${GOLD}70\`, textTransform: "uppercase", writingMode: "vertical-rl" }}>Scroll</span>
        </div>
      </section>

      {/* ══ PHILOSOPHY ══ */}
      <section style={{ padding: "140px 9vw", background: "#050505", borderTop: \`1px solid rgba(201,168,76,0.1)\` }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <p style={{ fontSize: 10, letterSpacing: 6, textTransform: "uppercase", color: GOLD, marginBottom: 36 }}>Our Philosophy</p>
            <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 4rem)", fontWeight: 300, lineHeight: 1.2, color: OFF }}>
              Luxury is not excess.<br />It is <em style={{ color: GOLD }}>precision</em> — the exact right treatment, for you.
            </h2>
          </div>
          <div style={{ position: "relative", height: 420, overflow: "hidden" }}>
            <img src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=900&q=85" alt="Luxury spa" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(5,5,5,0.4) 0%, transparent 50%)" }} />
          </div>
        </div>
      </section>

      {/* ══ SERVICES ══ */}
      <section id="services" style={{ padding: "140px 9vw", background: "#000", borderTop: \`1px solid rgba(201,168,76,0.08)\` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 80, paddingBottom: 40, borderBottom: \`1px solid rgba(201,168,76,0.1)\` }}>
          <div>
            <p style={{ fontSize: 10, letterSpacing: 6, textTransform: "uppercase", color: GOLD, marginBottom: 20 }}>The Collection</p>
            <h2 style={{ fontSize: "clamp(3rem, 5vw, 5.5rem)", fontWeight: 300, lineHeight: 1.0, letterSpacing: -2 }}>Our<br /><em style={{ color: GOLD }}>Rituals</em></h2>
          </div>
          <p style={{ fontSize: "0.85rem", color: DIM, maxWidth: 240, lineHeight: 2, textAlign: "right" }}>Each ritual is an exercise in precision. Nothing is incidental.</p>
        </div>
        {SERVICES.map((sv) => (
          <div key={sv.id}
            onMouseEnter={() => setHovSvc(sv.id)}
            onMouseLeave={() => setHovSvc(null)}
            style={{ display: "grid", gridTemplateColumns: "52px 1fr 300px 140px 100px", alignItems: "center", gap: 32, padding: "0", borderTop: \`1px solid rgba(201,168,76,\${hovSvc === sv.id ? "0.2" : "0.07"})\`, transition: "all 0.4s", cursor: "default", overflow: "hidden", maxHeight: hovSvc === sv.id ? "200px" : "96px" }}>
            <span style={{ fontSize: "0.9rem", fontStyle: "italic", color: hovSvc === sv.id ? GOLD : \`\${GOLD}40\`, transition: "color 0.4s", padding: "32px 0" }}>{sv.id}</span>
            <div style={{ padding: "32px 0" }}>
              <div style={{ fontSize: "clamp(1.3rem, 2vw, 2rem)", fontWeight: 300, color: hovSvc === sv.id ? OFF : "rgba(245,240,232,0.8)", transition: "color 0.3s", marginBottom: 6, letterSpacing: -0.3 }}>{sv.name}</div>
              <div style={{ fontSize: 9, letterSpacing: 5, textTransform: "uppercase", color: hovSvc === sv.id ? GOLD : \`\${GOLD}45\`, transition: "color 0.3s", marginBottom: hovSvc === sv.id ? 10 : 0 }}>{sv.cat}</div>
              {hovSvc === sv.id && <p style={{ fontSize: "0.85rem", color: DIM, lineHeight: 1.8, maxWidth: 420 }}>{sv.desc}</p>}
            </div>
            <div style={{ padding: "32px 0" }}>
              {hovSvc === sv.id && (
                <img src={sv.img} alt={sv.name} style={{ width: "100%", height: 120, objectFit: "cover", opacity: 0.85 }} />
              )}
            </div>
            <div style={{ textAlign: "right", padding: "32px 0" }}>
              <div style={{ fontSize: "1.5rem", fontWeight: 300, color: hovSvc === sv.id ? GOLD : OFF, transition: "color 0.3s", marginBottom: 4 }}>{sv.price}</div>
            </div>
            <div style={{ textAlign: "right", padding: "32px 0" }}>
              <div style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: DIM }}>{sv.dur}</div>
            </div>
          </div>
        ))}
        <div style={{ borderTop: \`1px solid rgba(201,168,76,0.07)\` }} />
      </section>

      {/* ══ FULL-BLEED IMAGE BREAK ══ */}
      <div style={{ height: "55vh", position: "relative", overflow: "hidden" }}>
        <img src="https://images.unsplash.com/photo-1583241800698-e8ab01830a07?w=1920&q=85" alt="Spa treatment" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
          <div style={{ width: 48, height: 1, background: GOLD, opacity: 0.5, marginBottom: 32 }} />
          <p style={{ fontSize: "clamp(1.5rem, 3vw, 3rem)", fontWeight: 300, fontStyle: "italic", color: OFF, textAlign: "center", maxWidth: 700, lineHeight: 1.5 }}>
            "The only appointment that matters<br />is the one you keep — with yourself."
          </p>
          <div style={{ width: 48, height: 1, background: GOLD, opacity: 0.5, marginTop: 32 }} />
        </div>
      </div>

      {/* ══ AI QUIZ ══ */}
      <section id="quiz" style={{ padding: "140px 9vw", background: "#050505", borderTop: \`1px solid rgba(201,168,76,0.08)\` }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 100, alignItems: "start" }}>
          <div style={{ position: "sticky", top: "80px" }}>
            <p style={{ fontSize: 10, letterSpacing: 6, textTransform: "uppercase", color: GOLD, marginBottom: 32 }}>AI Treatment Intelligence</p>
            <h2 style={{ fontSize: "clamp(2.5rem, 4vw, 5rem)", fontWeight: 300, lineHeight: 1.0, letterSpacing: -2, marginBottom: 32 }}>Three<br />questions.<br /><em style={{ color: GOLD }}>One answer.</em></h2>
            <div style={{ width: 40, height: 1, background: GOLD, opacity: 0.4, marginBottom: 32 }} />
            <p style={{ fontSize: "0.9rem", color: DIM, lineHeight: 2, marginBottom: 48 }}>Our algorithm reads your needs — not just your answers — to identify the single treatment that will genuinely transform you.</p>
            <img src="https://images.unsplash.com/photo-1552693673-1bf958298935?w=700&q=85" alt="Spa" style={{ width: "100%", height: 260, objectFit: "cover", objectPosition: "center", opacity: 0.7 }} />
          </div>
          <div>
            {!rec ? (
              <>
                <div style={{ display: "flex", gap: 6, marginBottom: 56 }}>
                  {["Concern", "Duration", "Intention"].map((lab, i) => (
                    <div key={lab} style={{ flex: 1 }}>
                      <div style={{ height: 1, background: i <= step ? GOLD : "rgba(201,168,76,0.15)", marginBottom: 8, transition: "background 0.4s" }} />
                      <span style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: i <= step ? GOLD : \`\${GOLD}30\`, transition: "color 0.4s" }}>{lab}</span>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: 9, letterSpacing: 4, textTransform: "uppercase", color: \`\${GOLD}60\`, marginBottom: 24 }}>{step + 1} / {QUIZ.length}</p>
                <h3 style={{ fontSize: "clamp(1.5rem, 2.5vw, 2.5rem)", fontWeight: 300, lineHeight: 1.3, marginBottom: 48, color: OFF, letterSpacing: -0.5 }}>{QUIZ[step].q}</h3>
                <div>
                  {QUIZ[step].opts.map((o) => (
                    <button key={o.v}
                      onMouseEnter={() => setHovOpt(o.v)}
                      onMouseLeave={() => setHovOpt(null)}
                      onClick={() => pick(step, o.v)}
                      style={{ display: "flex", alignItems: "center", gap: 20, width: "100%", background: "transparent", border: "none", borderBottom: \`1px solid rgba(201,168,76,\${hovOpt === o.v ? "0.3" : "0.1"})\`, padding: "20px 0", cursor: "pointer", textAlign: "left", fontFamily: "inherit", transition: "all 0.2s" }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: hovOpt === o.v ? GOLD : "transparent", border: \`1px solid \${hovOpt === o.v ? GOLD : "rgba(201,168,76,0.3)"}\`, flexShrink: 0, transition: "all 0.2s" }} />
                      <span style={{ fontSize: "1.1rem", fontWeight: 300, color: hovOpt === o.v ? OFF : DIM, transition: "color 0.2s" }}>{o.l}</span>
                      <span style={{ marginLeft: "auto", color: hovOpt === o.v ? GOLD : "transparent", transition: "color 0.2s" }}>→</span>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div>
                <img src={rec.img} alt={rec.name} style={{ width: "100%", height: 260, objectFit: "cover", marginBottom: 40, opacity: 0.85 }} />
                <p style={{ fontSize: 9, letterSpacing: 5, textTransform: "uppercase", color: GOLD, marginBottom: 12 }}>Your Perfect Ritual</p>
                <p style={{ fontSize: 9, letterSpacing: 4, textTransform: "uppercase", color: DIM, marginBottom: 28 }}>{rec.cat}</p>
                <h3 style={{ fontSize: "clamp(2rem, 3vw, 3rem)", fontWeight: 300, letterSpacing: -1, marginBottom: 24, lineHeight: 1.1 }}>{rec.name}</h3>
                <p style={{ fontSize: "0.95rem", color: DIM, lineHeight: 2, marginBottom: 32 }}>{rec.desc}</p>
                <div style={{ fontSize: "3rem", fontWeight: 300, color: GOLD, marginBottom: 48, letterSpacing: -1 }}>{rec.price}</div>
                <a href="#booking" style={{ display: "block", border: \`1px solid \${GOLD}\`, color: GOLD, padding: "18px", textAlign: "center", textDecoration: "none", fontSize: "0.72rem", letterSpacing: 5, textTransform: "uppercase", marginBottom: 14 }}>Reserve This Ritual</a>
                <button onClick={() => { setRec(null); setStep(0); setAns({}); setHovOpt(null); }} style={{ display: "block", width: "100%", background: "transparent", border: "none", color: DIM, padding: "12px", cursor: "pointer", fontSize: "0.72rem", letterSpacing: 4, textTransform: "uppercase", fontFamily: "inherit" }}>Begin Again</button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section style={{ background: "#000", borderTop: \`1px solid rgba(201,168,76,0.08)\` }}>
        {/* Large pull quote */}
        <div style={{ padding: "120px 9vw", textAlign: "center" }}>
          <div style={{ width: 40, height: 1, background: GOLD, opacity: 0.4, margin: "0 auto 48px" }} />
          <blockquote style={{ fontSize: "clamp(1.8rem, 3.5vw, 3.5rem)", fontWeight: 300, fontStyle: "italic", lineHeight: 1.4, color: OFF, maxWidth: 880, margin: "0 auto 48px", letterSpacing: -0.5 }}>
            "The AI recommendation was uncannily accurate. My skin has not looked this good in years."
          </blockquote>
          <p style={{ fontSize: 10, letterSpacing: 6, textTransform: "uppercase", color: GOLD }}>Priya Mehta · Marketing Director · Mumbai</p>
          <div style={{ width: 40, height: 1, background: GOLD, opacity: 0.4, margin: "48px auto 0" }} />
        </div>

        {/* Image + quote grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2, padding: "0 9vw 140px" }}>
          {[
            { img: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=600&q=80", name: "Aisha Rahman", role: "Bride · Delhi", text: "The Bridal Atelier was nothing short of extraordinary. I felt completely transformed." },
            { img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80", name: "James Thomas", role: "Wellness Enthusiast · Bangalore", text: "I was skeptical about an AI quiz. It knew exactly what I needed. Completely converted." },
            { img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80", name: "Meera Nair", role: "Executive · Pune", text: "The Keratin Transformation lasted four months. Worth every rupee. I will not go elsewhere." },
          ].map((r) => (
            <div key={r.name} style={{ background: "#0a0a0a", border: \`1px solid rgba(201,168,76,0.06)\`, overflow: "hidden" }}>
              <img src={r.img} alt={r.name} style={{ width: "100%", height: 220, objectFit: "cover", objectPosition: "center top", filter: "grayscale(20%) brightness(0.85)" }} />
              <div style={{ padding: "36px 32px" }}>
                <div style={{ width: 28, height: 1, background: GOLD, opacity: 0.4, marginBottom: 28 }} />
                <p style={{ fontSize: "1rem", fontWeight: 300, fontStyle: "italic", lineHeight: 1.85, color: "rgba(245,240,232,0.72)", marginBottom: 28 }}>"{r.text}"</p>
                <p style={{ fontSize: "0.88rem", color: OFF, marginBottom: 4 }}>{r.name}</p>
                <p style={{ fontSize: 9, letterSpacing: 4, textTransform: "uppercase", color: GOLD }}>{r.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ BOOKING ══ */}
      <section id="booking" style={{ borderTop: \`1px solid rgba(201,168,76,0.08)\`, background: "#050505" }}>
        {/* Full-bleed top image */}
        <div style={{ height: "35vh", position: "relative", overflow: "hidden" }}>
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=85" alt="Reserve" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 60%" }} />
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)" }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <p style={{ fontSize: 10, letterSpacing: 8, textTransform: "uppercase", color: GOLD, marginBottom: 20 }}>Reserve</p>
            <h2 style={{ fontSize: "clamp(2.5rem, 5vw, 6rem)", fontWeight: 300, letterSpacing: -2, color: OFF, textAlign: "center", lineHeight: 1 }}>Your appointment <em style={{ color: GOLD }}>awaits.</em></h2>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
          {/* Info */}
          <div style={{ padding: "80px 9vw 80px", borderRight: \`1px solid rgba(201,168,76,0.08)\` }}>
            <p style={{ fontSize: "0.9rem", color: DIM, lineHeight: 2, marginBottom: 48 }}>Every appointment is a promise — to you, from us. Reserve your time and we will attend to everything else.</p>
            {[["Location", "12 Blossom Lane\\nBandra West, Mumbai 400 050"], ["Hours", "Tuesday — Sunday\\n10:00 — 20:00"], ["Telephone", "+91 98765 43210"], ["Electronic Mail", "hello@glowbook.in"]].map(([lab, val]) => (
              <div key={lab} style={{ display: "flex", gap: 28, borderTop: \`1px solid rgba(201,168,76,0.07)\`, padding: "22px 0" }}>
                <span style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: \`\${GOLD}55\`, minWidth: 100, paddingTop: 2, lineHeight: 1.8 }}>{lab}</span>
                <span style={{ fontSize: "0.88rem", color: DIM, lineHeight: 1.9, whiteSpace: "pre-line" }}>{val}</span>
              </div>
            ))}
          </div>
          {/* Form */}
          <div style={{ padding: "80px 9vw 80px" }}>
            {!booked ? (
              <form onSubmit={(e) => { e.preventDefault(); setBooked(true); }}>
                <p style={{ fontSize: 9, letterSpacing: 5, textTransform: "uppercase", color: GOLD, marginBottom: 52 }}>Appointment Details</p>
                {[["Full Name","text"],["Electronic Mail","email"],["Telephone","tel"]].map(([ph, tp]) => (
                  <div key={ph} style={{ borderBottom: \`1px solid rgba(201,168,76,0.15)\`, marginBottom: 36 }}>
                    <input required placeholder={ph} type={tp} style={{ width: "100%", background: "transparent", border: "none", color: OFF, fontSize: "1rem", padding: "14px 0", outline: "none", fontFamily: "inherit", letterSpacing: 0.5 }} />
                  </div>
                ))}
                <div style={{ borderBottom: \`1px solid rgba(201,168,76,0.15)\`, marginBottom: 36 }}>
                  <select required style={{ width: "100%", background: "transparent", border: "none", color: DIM, fontSize: "0.78rem", padding: "14px 0", outline: "none", fontFamily: "inherit", appearance: "none", letterSpacing: 2 }}>
                    <option value="">SELECT A RITUAL</option>
                    {SERVICES.map(sv => <option key={sv.id} value={sv.name}>{sv.name} — {sv.price}</option>)}
                  </select>
                </div>
                <div style={{ borderBottom: \`1px solid rgba(201,168,76,0.15)\`, marginBottom: 56 }}>
                  <input required type="date" style={{ width: "100%", background: "transparent", border: "none", color: DIM, fontSize: "0.78rem", padding: "14px 0", outline: "none", fontFamily: "inherit", letterSpacing: 2 }} />
                </div>
                <button type="submit"
                  style={{ width: "100%", background: "transparent", border: \`1px solid \${GOLD}\`, color: GOLD, padding: "20px", fontSize: "0.72rem", letterSpacing: 6, textTransform: "uppercase", cursor: "pointer", fontFamily: "inherit" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = GOLD; (e.currentTarget as HTMLElement).style.color = "#000"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = GOLD; }}>
                  Confirm Reservation
                </button>
              </form>
            ) : (
              <div>
                <div style={{ width: 32, height: 1, background: GOLD, opacity: 0.5, marginBottom: 48 }} />
                <p style={{ fontSize: 9, letterSpacing: 5, textTransform: "uppercase", color: GOLD, marginBottom: 28 }}>Reservation Confirmed</p>
                <h3 style={{ fontSize: "2.5rem", fontWeight: 300, marginBottom: 24, letterSpacing: -0.5, lineHeight: 1.2 }}>We shall<br />expect you.</h3>
                <p style={{ color: DIM, lineHeight: 2, fontSize: "0.9rem" }}>Your appointment has been confirmed. A note has been sent to your address. We look forward to welcoming you.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}