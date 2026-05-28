import { useState, useEffect, useRef } from "react";

// ── Katana SVG ──────────────────────────────────────────────────────────────
const KatanaSVG = ({ style, className }) => (
  <svg viewBox="0 0 120 900" style={style} className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bladeGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#d0d0d0"/>
        <stop offset="35%" stopColor="#f0f0f0"/>
        <stop offset="65%" stopColor="#f8f8f8"/>
        <stop offset="100%" stopColor="#c8c8c8"/>
      </linearGradient>
      <linearGradient id="bladeShine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0"/>
        <stop offset="45%" stopColor="#ffffff" stopOpacity="0.9"/>
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0"/>
      </linearGradient>
      <linearGradient id="habakiGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#e8d49a"/>
        <stop offset="50%" stopColor="#c8a855"/>
        <stop offset="100%" stopColor="#a08030"/>
      </linearGradient>
      <linearGradient id="tsubaGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5a4f3e"/>
        <stop offset="100%" stopColor="#2e2518"/>
      </linearGradient>
    </defs>
    {/* Blade body */}
    <polygon points="57,2 63,2 67,818 53,818" fill="url(#bladeGrad)" opacity="0.22"/>
    {/* Shine line */}
    <polygon points="59,2 61,2 62,818 58,818" fill="url(#bladeShine)" opacity="0.5"/>
    {/* Ha (cutting edge) */}
    <line x1="63" y1="2" x2="67" y2="818" stroke="#e8e8e8" strokeWidth="0.4" opacity="0.7"/>
    {/* Mune (spine) */}
    <line x1="57" y1="2" x2="53" y2="818" stroke="#b0b0b0" strokeWidth="0.3" opacity="0.4"/>
    {/* Hi (fuller) */}
    <line x1="59.5" y1="15" x2="55.5" y2="790" stroke="#c8c8c8" strokeWidth="0.5" opacity="0.3"/>
    {/* Boshi (tip area highlight) */}
    <ellipse cx="60" cy="8" rx="3" ry="6" fill="#f8f8f8" opacity="0.4"/>

    {/* Habaki (collar) */}
    <rect x="49" y="818" width="22" height="20" rx="1.5" fill="url(#habakiGrad)" opacity="0.85"/>
    <line x1="49" y1="826" x2="71" y2="826" stroke="#a08030" strokeWidth="0.5" opacity="0.5"/>
    <line x1="49" y1="832" x2="71" y2="832" stroke="#e8d49a" strokeWidth="0.3" opacity="0.4"/>

    {/* Tsuba (guard) */}
    <ellipse cx="60" cy="846" rx="30" ry="11" fill="url(#tsubaGrad)" opacity="0.9"/>
    <ellipse cx="60" cy="844" rx="27" ry="8" fill="#4a3f2e" opacity="0.7"/>
    <ellipse cx="60" cy="843" rx="7" ry="5" fill="#1a1510" opacity="1"/>
    {/* Tsuba detail lines */}
    <ellipse cx="60" cy="846" rx="30" ry="11" fill="none" stroke="#6b5a40" strokeWidth="0.5" opacity="0.5"/>
    <line x1="32" y1="846" x2="88" y2="846" stroke="#6b5a40" strokeWidth="0.3" opacity="0.3"/>

    {/* Tsuka (handle) */}
    <rect x="54" y="857" width="12" height="38" rx="2" fill="#1a1208" opacity="0.9"/>
    {/* Tsuka-ito (handle wrap) diamond pattern */}
    {[0,6,12,18,24,30].map(y => (
      <g key={y}>
        <line x1="53" y1={860+y} x2="67" y2={860+y} stroke="#7a6040" strokeWidth="1.5" opacity="0.6"/>
        <line x1="53" y1={863+y} x2="67" y2={863+y} stroke="#5a4020" strokeWidth="0.5" opacity="0.3"/>
      </g>
    ))}
    {/* Menuki (ornament) */}
    <ellipse cx="60" cy="876" rx="3" ry="1.5" fill="#c8a855" opacity="0.5"/>

    {/* Kashira (pommel) */}
    <ellipse cx="60" cy="896" rx="8" ry="5" fill="url(#tsubaGrad)" opacity="0.85"/>
    <ellipse cx="60" cy="895" rx="6" ry="3" fill="#2e2518" opacity="0.7"/>
    <ellipse cx="60" cy="895" rx="8" ry="5" fill="none" stroke="#5a4030" strokeWidth="0.5" opacity="0.4"/>
  </svg>
);

// ── Custom Cursor ───────────────────────────────────────────────────────────
const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const mouse = useRef({ x: -200, y: -200 });
  const ring = useRef({ x: -200, y: -200 });
  const hover = useRef(false);
  const showLabel = useRef(false);
  const raf = useRef(null);

  useEffect(() => {
    const move = (e) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", move);

    const obs = new MutationObserver(() => attachHovers());
    obs.observe(document.body, { childList: true, subtree: true });

    function attachHovers() {
      document.querySelectorAll("button, a, [data-hover]").forEach(el => {
        if (el._kHover) return;
        el._kHover = true;
        el.addEventListener("mouseenter", () => {
          hover.current = true;
          showLabel.current = el.dataset.label || false;
        });
        el.addEventListener("mouseleave", () => {
          hover.current = false;
          showLabel.current = false;
        });
      });
    }
    attachHovers();

    const tick = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.1;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.1;

      if (dotRef.current) {
        dotRef.current.style.left = (mouse.current.x - 4) + "px";
        dotRef.current.style.top = (mouse.current.y - 4) + "px";
      }
      if (ringRef.current) {
        const s = hover.current ? 2.5 : 1;
        ringRef.current.style.left = (ring.current.x - 20) + "px";
        ringRef.current.style.top = (ring.current.y - 20) + "px";
        ringRef.current.style.transform = `scale(${s})`;
        ringRef.current.style.borderColor = hover.current ? "#8b0000" : "rgba(0,0,0,0.4)";
        ringRef.current.style.background = hover.current ? "rgba(139,0,0,0.05)" : "transparent";
      }
      if (labelRef.current) {
        labelRef.current.style.left = (mouse.current.x + 16) + "px";
        labelRef.current.style.top = (mouse.current.y - 8) + "px";
        labelRef.current.style.opacity = showLabel.current ? "1" : "0";
        if (showLabel.current) labelRef.current.textContent = showLabel.current;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf.current);
      obs.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={dotRef} style={{
        position:"fixed", width:8, height:8, borderRadius:"50%",
        background:"#000", pointerEvents:"none", zIndex:10000,
        mixBlendMode:"difference", transition:"transform 0.15s"
      }}/>
      <div ref={ringRef} style={{
        position:"fixed", width:40, height:40, borderRadius:"50%",
        border:"1.5px solid rgba(0,0,0,0.4)", pointerEvents:"none", zIndex:9999,
        transition:"transform 0.3s cubic-bezier(0.34,1.56,0.64,1), border-color 0.3s, background 0.3s"
      }}/>
      <div ref={labelRef} style={{
        position:"fixed", pointerEvents:"none", zIndex:10001,
        fontFamily:"'Space Grotesk', monospace", fontSize:"0.5rem",
        letterSpacing:"0.3em", color:"#fff", background:"#000",
        padding:"4px 8px", opacity:0, transition:"opacity 0.2s", whiteSpace:"nowrap"
      }}/>
    </>
  );
};

// ── Intersection-observer reveal hook ──────────────────────────────────────
const useReveal = (threshold = 0.12) => {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, [threshold]);
  return [ref, vis];
};

// ── Word-by-word reveal ─────────────────────────────────────────────────────
const WordReveal = ({ text, className, delay = 0 }) => {
  const [ref, vis] = useReveal(0.1);
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} style={{
          display:"inline-block", marginRight:"0.28em",
          opacity: vis ? 1 : 0,
          transform: vis ? "translateY(0)" : "translateY(14px)",
          transition: `opacity 0.55s ease ${delay + i * 0.045}s, transform 0.55s ease ${delay + i * 0.045}s`
        }}>{w}</span>
      ))}
    </p>
  );
};

// ── 3D Tilt Card ────────────────────────────────────────────────────────────
const TiltCard = ({ children, className, style }) => {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    el.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateZ(16px)`;
    el.style.boxShadow = `${-x * 12}px ${y * 12}px 40px rgba(0,0,0,0.12)`;
  };
  const leave = () => {
    if (ref.current) {
      ref.current.style.transform = "perspective(900px) rotateY(0) rotateX(0) translateZ(0)";
      ref.current.style.boxShadow = "none";
    }
  };
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave}
      className={className} style={{ ...style, transition:"transform 0.08s ease-out, box-shadow 0.2s ease" }}>
      {children}
    </div>
  );
};

// ── Products data ───────────────────────────────────────────────────────────
const PRODUCTS = [
  { id:1, name:"MINDSET HOODIE", sub:"Colección Disciplina", price:"€189", tag:"BESTSELLER", bg:"#eeebe5" },
  { id:2, name:"KAIZEN TEE", sub:"Mejora Continua", price:"€89", tag:"NUEVO", bg:"#e8e5df" },
  { id:3, name:"OPTIMIZED BLAZER", sub:"Presencia Ejecutiva", price:"€349", tag:"ED. LIMITADA", bg:"#f0ece6" },
  { id:4, name:"FOCUS JOGGER", sub:"Movimiento Preciso", price:"€139", tag:null, bg:"#e5e2dc" },
  { id:5, name:"STOIC COAT", sub:"Armadura de Invierno", price:"€469", tag:"ED. LIMITADA", bg:"#ece8e2" },
  { id:6, name:"CLARITY CAP", sub:"Mente Despejada", price:"€69", tag:null, bg:"#eae6e0" },
];

const ProductCard = ({ p }) => {
  const [hov, setHov] = useState(false);
  return (
    <TiltCard data-hover="true">
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        data-hover="true"
        data-label="VER DETALLE"
        style={{
          background: p.bg, height:260, position:"relative",
          overflow:"hidden", display:"flex", flexDirection:"column", justifyContent:"flex-end"
        }}
      >
        {/* Corner lines */}
        <div style={{position:"absolute",top:12,left:12,width:20,height:1,background:"rgba(0,0,0,0.15)"}}/>
        <div style={{position:"absolute",top:12,left:12,width:1,height:20,background:"rgba(0,0,0,0.15)"}}/>
        <div style={{position:"absolute",top:12,right:12,width:20,height:1,background:"rgba(0,0,0,0.15)"}}/>
        <div style={{position:"absolute",top:12,right:12,width:1,height:20,background:"rgba(0,0,0,0.15)"}}/>

        {/* Center icon placeholder */}
        <div style={{
          position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center",
          opacity: hov ? 0 : 1, transition:"opacity 0.4s"
        }}>
          <div style={{
            width:60, height:80,
            border:"1px solid rgba(0,0,0,0.12)",
            display:"flex", alignItems:"center", justifyContent:"center",
            background:"rgba(255,255,255,0.3)"
          }}>
            <span style={{fontSize:"1.5rem", opacity:0.2}}>K</span>
          </div>
        </div>

        {/* Tag */}
        {p.tag && (
          <span style={{
            position:"absolute", top:14, right:14,
            fontFamily:"'Space Grotesk',monospace", fontSize:"0.52rem",
            letterSpacing:"0.25em", color:"#888",
            border:"1px solid rgba(0,0,0,0.15)", padding:"2px 6px",
            background:"rgba(255,255,255,0.5)"
          }}>{p.tag}</span>
        )}

        {/* Hover overlay */}
        <div style={{
          position:"absolute", inset:0, background:"rgba(0,0,0,0.82)",
          display:"flex", alignItems:"center", justifyContent:"center",
          opacity: hov ? 1 : 0, transition:"opacity 0.4s"
        }}>
          <span style={{
            fontFamily:"'Space Grotesk',monospace", fontSize:"0.55rem",
            letterSpacing:"0.4em", color:"#fff",
            border:"1px solid rgba(255,255,255,0.35)", padding:"8px 16px"
          }}>VER DETALLE</span>
        </div>

        {/* Info */}
        <div style={{
          padding:"16px 20px", background:"rgba(255,255,255,0.6)",
          backdropFilter:"blur(4px)", position:"relative", zIndex:1,
          transform: hov ? "translateY(-4px)" : "translateY(0)", transition:"transform 0.3s"
        }}>
          <p style={{fontFamily:"'Space Grotesk',monospace",fontSize:"0.58rem",letterSpacing:"0.25em",color:"#999",marginBottom:4}}>{p.sub}</p>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline"}}>
            <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.1rem",color:"#000",letterSpacing:"0.05em"}}>{p.name}</h3>
            <span style={{fontFamily:"'Space Grotesk',monospace",fontSize:"0.75rem",color:"#555"}}>{p.price}</span>
          </div>
        </div>
      </div>
    </TiltCard>
  );
};

// ── Pillar ──────────────────────────────────────────────────────────────────
const Pillar = ({ icon, subtitle, title, body, delay }) => {
  const [ref, vis] = useReveal(0.1);
  const [hov, setHov] = useState(false);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      data-hover="true"
      style={{
        padding:"3rem 2.5rem",
        border:"1px solid #e8e5e0",
        background: hov ? "#f5f2ee" : "#fff",
        transition:"background 0.4s, box-shadow 0.4s",
        boxShadow: hov ? "0 8px 40px rgba(0,0,0,0.06)" : "none",
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(30px)",
        transitionProperty:"background,box-shadow,opacity,transform",
        transitionDuration: "0.4s, 0.4s, 0.7s, 0.7s",
        transitionDelay: `0s, 0s, ${delay}s, ${delay}s`
      }}
    >
      <div style={{fontSize:"1.8rem",marginBottom:"1.5rem",opacity:0.7}}>{icon}</div>
      <p style={{fontFamily:"'Space Grotesk',monospace",fontSize:"0.6rem",letterSpacing:"0.4em",color:"#8b0000",marginBottom:"0.5rem"}}>{subtitle}</p>
      <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.8rem",color:"#000",marginBottom:"1.2rem",fontWeight:400}}>{title}</h3>
      <div style={{width:32,height:1,background:"#8b0000",marginBottom:"1.5rem"}}/>
      <p style={{fontFamily:"'Space Grotesk',monospace",fontSize:"0.75rem",color:"#777",lineHeight:1.9,fontWeight:300}}>{body}</p>
    </div>
  );
};

// ── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [navScrolled, setNavScrolled] = useState(false);
  const [heroIn, setHeroIn] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroIn(true), 100);
    const onScroll = () => setNavScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => { clearTimeout(t); window.removeEventListener("scroll", onScroll); };
  }, []);

  const [maniRef, maniVis] = useReveal(0.1);
  const [collRef, collVis] = useReveal(0.05);
  const [footRef, footVis] = useReveal(0.05);

  const ease = "cubic-bezier(0.16,1,0.3,1)";

  return (
    <div style={{ background:"#fafaf8", overflowX:"hidden", minHeight:"100vh" }}>
      <CustomCursor />

      {/* ── NAVBAR ── */}
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:500,
        padding:"1.1rem 3rem",
        background: navScrolled ? "rgba(250,250,248,0.96)" : "transparent",
        borderBottom: navScrolled ? "1px solid #ede9e3" : "1px solid transparent",
        backdropFilter: navScrolled ? "blur(12px)" : "none",
        transition:"all 0.5s ease",
        display:"flex", alignItems:"center", justifyContent:"space-between"
      }}>
        <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.4rem",letterSpacing:"0.2em",color:"#000",fontWeight:400}}>
          KENSEI
        </span>
        <div style={{display:"flex",gap:"2.5rem"}}>
          {["COLECCIÓN","FILOSOFÍA","ESTILO","COMUNIDAD"].map(l => (
            <a key={l} href="#" data-hover="true" style={{
              fontFamily:"'Space Grotesk',monospace",fontSize:"0.6rem",
              letterSpacing:"0.22em",color:"#888",textDecoration:"none",
              transition:"color 0.2s"
            }}
            onMouseEnter={e => e.target.style.color="#000"}
            onMouseLeave={e => e.target.style.color="#888"}>{l}</a>
          ))}
        </div>
        <button data-hover="true" style={{
          fontFamily:"'Space Grotesk',monospace",fontSize:"0.6rem",
          letterSpacing:"0.22em",color:"#000",
          border:"1px solid #000",padding:"0.55rem 1.4rem",
          background:"transparent",transition:"all 0.3s"
        }}
        onMouseEnter={e => { e.currentTarget.style.background="#000"; e.currentTarget.style.color="#fff"; }}
        onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.color="#000"; }}>
          ACCEDER
        </button>
      </nav>

      {/* ── HERO ── */}
      <section style={{
        minHeight:"100vh", position:"relative", overflow:"hidden",
        display:"flex", alignItems:"center", background:"#fafaf8"
      }}>
        {/* Katana — vertical center axis */}
        <div style={{
          position:"absolute", left:"50%", top:"50%",
          transform:`translate(-50%, -50%) scaleY(${heroIn?1:0})`,
          transformOrigin:"top center",
          transition:`transform 2.2s ${ease}, opacity 2s ease`,
          opacity: heroIn ? 0.22 : 0,
          width:90, height:"92vh", zIndex:1, pointerEvents:"none"
        }}>
          <KatanaSVG style={{width:"100%",height:"100%"}}/>
        </div>

        {/* Subtle background texture */}
        <div style={{
          position:"absolute",inset:0,
          background:"radial-gradient(ellipse 80% 80% at 50% 50%, rgba(240,236,228,0.6) 0%, transparent 70%)",
          zIndex:0
        }}/>

        {/* Content grid */}
        <div style={{
          maxWidth:1280, margin:"0 auto", padding:"0 5rem",
          width:"100%", display:"grid", gridTemplateColumns:"1fr 1fr",
          alignItems:"center", gap:"6rem", paddingTop:"8rem", zIndex:2, position:"relative"
        }}>
          {/* Left */}
          <div>
            <p style={{
              fontFamily:"'Space Grotesk',monospace",fontSize:"0.6rem",
              letterSpacing:"0.45em",color:"#8b0000",
              opacity:heroIn?1:0,transform:heroIn?"translateY(0)":"translateY(16px)",
              transition:`all 0.9s ease 0.4s`,marginBottom:"2rem"
            }}>COLECCIÓN 2026 — OPTIMIZACIÓN DEL SER</p>

            <h1 style={{
              fontFamily:"'Cormorant Garamond',serif",
              fontSize:"clamp(3rem,5.5vw,5.2rem)",
              lineHeight:1.03,letterSpacing:"-0.01em",color:"#000",fontWeight:300,
              opacity:heroIn?1:0,transform:heroIn?"translateY(0)":"translateY(50px)",
              transition:`all 1.4s ${ease} 0.6s`,marginBottom:"2rem"
            }}>
              La Armadura<br/>del Ser<br/>
              <em style={{color:"#8b0000",fontStyle:"italic",fontWeight:400}}>Moderno.</em>
            </h1>

            <p style={{
              fontFamily:"'Space Grotesk',monospace",fontSize:"0.72rem",
              color:"#999",lineHeight:2,letterSpacing:"0.04em",maxWidth:400,
              opacity:heroIn?1:0,transform:heroIn?"translateY(0)":"translateY(20px)",
              transition:`all 1s ease 1s`,marginBottom:"3rem"
            }}>
              Cada pieza diseñada como extensión de tu voluntad.<br/>
              Disciplina tejida en cada fibra. Precisión en cada corte.
            </p>

            <div style={{display:"flex",gap:"1rem",flexWrap:"wrap",
              opacity:heroIn?1:0,transform:heroIn?"translateY(0)":"translateY(20px)",
              transition:`all 1s ease 1.2s`}}>
              <button data-hover="true" style={{
                fontFamily:"'Space Grotesk',monospace",fontSize:"0.62rem",letterSpacing:"0.3em",
                background:"#000",color:"#fff",border:"none",padding:"1rem 2.2rem",transition:"background 0.3s"
              }}
              onMouseEnter={e => e.currentTarget.style.background="#8b0000"}
              onMouseLeave={e => e.currentTarget.style.background="#000"}>
                EXPLORAR COLECCIÓN
              </button>
              <button data-hover="true" style={{
                fontFamily:"'Space Grotesk',monospace",fontSize:"0.62rem",letterSpacing:"0.3em",
                background:"transparent",color:"#000",border:"1px solid #000",padding:"1rem 2.2rem",transition:"all 0.3s"
              }}
              onMouseEnter={e => { e.currentTarget.style.background="#f0ece6"; }}
              onMouseLeave={e => { e.currentTarget.style.background="transparent"; }}>
                EL MANIFIESTO
              </button>
            </div>
          </div>

          {/* Right — hero card */}
          <div style={{
            opacity:heroIn?1:0,transform:heroIn?"translateX(0)":"translateX(80px)",
            transition:`all 1.6s ${ease} 0.7s`,
            display:"flex",justifyContent:"center"
          }}>
            <TiltCard style={{width:"min(380px,40vw)"}}>
              <div style={{
                aspectRatio:"3/4",
                background:"linear-gradient(145deg,#ede8e0,#e0dbd2)",
                border:"1px solid #d8d3cc",position:"relative",
                display:"flex",flexDirection:"column",justifyContent:"flex-end"
              }} data-hover="true">
                <div style={{position:"absolute",top:16,left:16,right:16,height:1,background:"rgba(0,0,0,0.08)"}}/>
                <div style={{position:"absolute",bottom:16,left:16,right:16,height:1,background:"rgba(0,0,0,0.08)"}}/>
                {/* Center visual */}
                <div style={{
                  position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"
                }}>
                  <div style={{textAlign:"center"}}>
                    <div style={{
                      width:1,height:120,background:"linear-gradient(to bottom,transparent,rgba(0,0,0,0.12),transparent)",
                      margin:"0 auto 1.5rem"
                    }}/>
                    <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"2.5rem",color:"rgba(0,0,0,0.08)",letterSpacing:"0.1em"}}>K</p>
                  </div>
                </div>
                {/* Info strip */}
                <div style={{padding:"1.2rem 1.5rem",background:"rgba(255,255,255,0.55)",backdropFilter:"blur(8px)"}}>
                  <p style={{fontFamily:"'Space Grotesk',monospace",fontSize:"0.55rem",letterSpacing:"0.3em",color:"#aaa",marginBottom:4}}>COLECCIÓN DISCIPLINA 2026</p>
                  <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.2rem",color:"#000"}}>MINDSET HOODIE</p>
                  <p style={{fontFamily:"'Space Grotesk',monospace",fontSize:"0.7rem",color:"#666",marginTop:2}}>€189</p>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Scroll cue */}
        <div style={{
          position:"absolute",bottom:"2.5rem",left:"50%",transform:"translateX(-50%)",
          display:"flex",flexDirection:"column",alignItems:"center",gap:"0.6rem",
          opacity:heroIn?0.6:0,transition:`opacity 1.5s ease 1.8s`,zIndex:2
        }}>
          <p style={{fontFamily:"'Space Grotesk',monospace",fontSize:"0.5rem",letterSpacing:"0.4em",color:"#aaa"}}>DESPLAZAR</p>
          <div style={{
            width:1,height:52,
            background:"linear-gradient(to bottom,#888,transparent)",
            animation:"pulse-line 2.2s ease-in-out infinite"
          }}/>
        </div>
      </section>

      {/* ── MANIFESTO ── */}
      <section style={{padding:"10rem 5rem",background:"#fff",position:"relative"}}>
        <div style={{maxWidth:940,margin:"0 auto"}}>
          <div ref={maniRef}>
            <p style={{
              fontFamily:"'Space Grotesk',monospace",fontSize:"0.6rem",
              letterSpacing:"0.45em",color:"#8b0000",marginBottom:"4.5rem",
              opacity:maniVis?1:0,transition:"opacity 0.8s ease"
            }}>02 — LA FORJA DEL SER</p>

            <WordReveal
              text="No vestimos el cuerpo. Forjamos la presencia. Cada amanecer es una repetición. Cada decisión, un corte limpio hacia la versión más precisa de ti mismo. El estilo no es vanidad; es el último argumento visible de tu disciplina interior."
              className=""
              style={{
                fontFamily:"'Cormorant Garamond',serif",
                fontSize:"clamp(1.6rem,3vw,2.5rem)",
                lineHeight:1.5,color:"#000",fontWeight:300
              }}
            />

            <div style={{
              marginTop:"6rem",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"5rem",
              borderTop:"1px solid #ede9e3",paddingTop:"4rem",
              opacity:maniVis?1:0,transform:maniVis?"translateY(0)":"translateY(25px)",
              transition:"all 0.8s ease 0.8s"
            }}>
              {[
                {label:"FILOSOFÍA",text:"Inspirados en el Bushido y la metodología Kaizen, cada prenda es el resultado de eliminar lo superfluo. Solo permanece lo esencial. Solo permanece lo que sirve."},
                {label:"PROPÓSITO",text:"Para quienes viven con intención. Para quienes entienden que la excelencia no es un destino, sino el camino diario. KENSEI no es una marca. Es un estándar."}
              ].map(({label,text}) => (
                <div key={label}>
                  <p style={{fontFamily:"'Space Grotesk',monospace",fontSize:"0.58rem",letterSpacing:"0.35em",color:"#bbb",marginBottom:"1rem"}}>{label}</p>
                  <p style={{fontFamily:"'Space Grotesk',monospace",fontSize:"0.76rem",color:"#777",lineHeight:2,fontWeight:300}}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Carmín divider */}
      <div style={{height:1,background:"linear-gradient(to right,transparent,#8b0000 30%,#8b0000 70%,transparent)"}}/>

      {/* ── COLLECTION ── */}
      <section style={{padding:"8rem 5rem",background:"#fafaf8"}}>
        <div ref={collRef} style={{maxWidth:1280,margin:"0 auto"}}>
          <div style={{
            display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:"4rem",
            opacity:collVis?1:0,transform:collVis?"translateY(0)":"translateY(20px)",
            transition:"all 0.8s ease"
          }}>
            <div>
              <p style={{fontFamily:"'Space Grotesk',monospace",fontSize:"0.6rem",letterSpacing:"0.45em",color:"#8b0000",marginBottom:"1rem"}}>03 — LA ARMADURA TEXTIL</p>
              <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(2rem,4vw,3.5rem)",color:"#000",fontWeight:300,lineHeight:1.1}}>
                Colección <em style={{color:"#8b0000",fontStyle:"italic"}}>Disciplina</em> 2026
              </h2>
            </div>
            <button data-hover="true" style={{
              fontFamily:"'Space Grotesk',monospace",fontSize:"0.6rem",letterSpacing:"0.25em",
              border:"1px solid #000",padding:"0.7rem 1.6rem",background:"transparent",
              transition:"all 0.3s"
            }}
            onMouseEnter={e=>{e.currentTarget.style.background="#000";e.currentTarget.style.color="#fff";}}
            onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color="#000";}}>
              VER TODO →
            </button>
          </div>

          <div style={{
            display:"grid",
            gridTemplateColumns:"repeat(3,1fr)",
            gap:"1.5rem",
            opacity:collVis?1:0,
            transform:collVis?"translateY(0)":"translateY(30px)",
            transition:"all 0.9s ease 0.2s"
          }}>
            {PRODUCTS.map(p => <ProductCard key={p.id} p={p}/>)}
          </div>
        </div>
      </section>

      {/* ── PILLARS ── */}
      <section style={{padding:"8rem 5rem",background:"#fff"}}>
        <div style={{maxWidth:1280,margin:"0 auto"}}>
          {(() => {
            const [titleRef, titleVis] = [useRef(null), useReveal];
            return null;
          })()}
          <div style={{textAlign:"center",marginBottom:"5rem"}}>
            <WordReveal
              text="Sistema de Optimización Integral"
              className=""
              style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(1.8rem,3.5vw,3rem)",color:"#000",fontWeight:300}}
            />
            <p style={{fontFamily:"'Space Grotesk',monospace",fontSize:"0.6rem",letterSpacing:"0.45em",color:"#8b0000",marginTop:"1rem"}}>04 — LOS PILARES</p>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:0}}>
            <Pillar icon="▲" subtitle="CUERPO" title="Rendimiento" delay={0.1}
              body="El cuerpo es el primer instrumento de la disciplina. Entrenamiento consciente, recuperación estratégica y movimiento como práctica filosófica. No buscamos la perfección; cultivamos la resiliencia." />
            <Pillar icon="◆" subtitle="MENTE" title="Foco" delay={0.25}
              body="La claridad mental no surge del caos; se construye en el silencio. Protocolos de concentración, eliminación del ruido superfluo y decisiones desde la serenidad absoluta del propósito." />
            <Pillar icon="●" subtitle="ESTILO" title="Presencia" delay={0.4}
              body="El estilo es el lenguaje no verbal de tu estado interno. KENSEI diseña prendas que comunican antes de que hables: control, intención y presencia que no pide permiso." />
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer ref={footRef} style={{background:"#0a0a0a",padding:"9rem 5rem 4rem",position:"relative",overflow:"hidden"}}>
        {/* Katana watermark */}
        <div style={{
          position:"absolute",right:"-10px",top:"50%",transform:"translateY(-50%)",
          width:70,height:"88%",opacity:0.04,pointerEvents:"none"
        }}>
          <KatanaSVG style={{width:"100%",height:"100%",filter:"invert(1)"}}/>
        </div>

        <div style={{maxWidth:960,margin:"0 auto",position:"relative",zIndex:1}}>
          {/* Logotype */}
          <div style={{
            textAlign:"center",marginBottom:"7rem",
            opacity:footVis?1:0,transform:footVis?"translateY(0)":"translateY(40px)",
            transition:"all 1s ease"
          }}>
            <h2 style={{
              fontFamily:"'Cormorant Garamond',serif",
              fontSize:"clamp(5rem,14vw,11rem)",
              color:"#fff",letterSpacing:"-0.02em",lineHeight:0.9,fontWeight:300
            }}>KENSEI</h2>
            <p style={{fontFamily:"'Space Grotesk',monospace",fontSize:"0.58rem",letterSpacing:"0.55em",color:"#444",marginTop:"1.5rem"}}>
              OPTIMIZACIÓN DEL SER — MMXXVI
            </p>
          </div>

          {/* Subscription */}
          <div style={{
            borderTop:"1px solid #1e1e1e",paddingTop:"4rem",marginBottom:"4rem",
            opacity:footVis?1:0,transform:footVis?"translateY(0)":"translateY(20px)",
            transition:"all 0.9s ease 0.25s"
          }}>
            <p style={{fontFamily:"'Space Grotesk',monospace",fontSize:"0.58rem",letterSpacing:"0.4em",color:"#444",textAlign:"center",marginBottom:"2rem"}}>
              05 — EL CÍRCULO / ÚNETE
            </p>
            <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"1.6rem",color:"#fff",textAlign:"center",marginBottom:"3rem",fontWeight:300}}>
              Acceso anticipado. Sin ruido. Solo señal.
            </p>

            {!sent ? (
              <form onSubmit={e=>{e.preventDefault();if(email)setSent(true);}}
                style={{display:"flex",maxWidth:500,margin:"0 auto",borderBottom:"1px solid #333"}}>
                <input
                  type="email" placeholder="tu@correo.com" value={email}
                  onChange={e=>setEmail(e.target.value)}
                  style={{
                    flex:1,background:"transparent",border:"none",outline:"none",
                    color:"#fff",fontFamily:"'Space Grotesk',monospace",fontSize:"0.75rem",
                    letterSpacing:"0.08em",padding:"1rem 0"
                  }}
                />
                <button data-hover="true" type="submit" style={{
                  background:"transparent",border:"none",color:"#8b0000",
                  fontFamily:"'Space Grotesk',monospace",fontSize:"0.62rem",
                  letterSpacing:"0.3em",padding:"1rem 0 1rem 1.5rem",transition:"color 0.3s"
                }}
                onMouseEnter={e=>e.target.style.color="#fff"}
                onMouseLeave={e=>e.target.style.color="#8b0000"}>
                  UNIRSE →
                </button>
              </form>
            ) : (
              <p style={{textAlign:"center",fontFamily:"'Space Grotesk',monospace",fontSize:"0.62rem",letterSpacing:"0.4em",color:"#8b0000"}}>
                — BIENVENIDO AL CÍRCULO —
              </p>
            )}
          </div>

          {/* Bottom bar */}
          <div style={{
            display:"flex",justifyContent:"space-between",alignItems:"center",
            borderTop:"1px solid #161616",paddingTop:"2rem",flexWrap:"wrap",gap:"1.5rem",
            opacity:footVis?1:0,transition:"opacity 0.8s ease 0.5s"
          }}>
            <div style={{display:"flex",gap:"2.5rem"}}>
              {[{l:"IG",url:"#"},{l:"TT",url:"#"},{l:"YT",url:"#"},{l:"X",url:"#"}].map(({l})=>(
                <a key={l} href="#" data-hover="true" style={{
                  fontFamily:"'Space Grotesk',monospace",fontSize:"0.62rem",
                  letterSpacing:"0.2em",color:"#444",textDecoration:"none",transition:"color 0.2s"
                }}
                onMouseEnter={e=>e.target.style.color="#fff"}
                onMouseLeave={e=>e.target.style.color="#444"}>{l}</a>
              ))}
            </div>
            <p style={{fontFamily:"'Space Grotesk',monospace",fontSize:"0.52rem",letterSpacing:"0.2em",color:"#2a2a2a"}}>
              © 2026 KENSEI. TODOS LOS DERECHOS RESERVADOS.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
