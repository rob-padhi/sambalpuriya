import { useNavigate } from "react-router";
import { ArrowRight, Star } from "lucide-react";
import { products, img1, img2, img4, getProductPath } from "../data/products";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const serif = "'Playfair Display', serif";
const body = "'Cormorant Garamond', serif";
const sans = "'Inter', sans-serif";

// Stepped "bandha" diamond — the signature motif of Sambalpuri ikat
const IKAT_DIAMOND = "12,3 15,3 15,6 18,6 18,9 21,9 21,15 18,15 18,18 15,18 15,21 9,21 9,18 6,18 6,15 3,15 3,9 6,9 6,6 9,6 9,3";

function IkatBand({ id, className = "" }: { id: string; className?: string }) {
  return (
    <svg className={className} width="100%" height="24" aria-hidden="true">
      <defs>
        <pattern id={id} width="48" height="24" patternUnits="userSpaceOnUse">
          <polygon points={IKAT_DIAMOND} fill="#8B1A1A" />
          <polygon points="12,9 15,9 15,12 12,12" fill="#FBF6EE" />
          <rect x="28" y="10" width="4" height="4" fill="#C4922A" />
          <rect x="36" y="10" width="4" height="4" fill="#C4922A" />
        </pattern>
      </defs>
      <rect width="100%" height="24" fill={`url(#${id})`} />
    </svg>
  );
}

function RotatingSeal() {
  return (
    <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#FBF6EE] shadow-[0_10px_30px_-10px_rgba(139,26,26,0.35)] flex items-center justify-center">
      <svg viewBox="0 0 120 120" className="hero-spin absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <path id="seal-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text fill="#8B1A1A" style={{ fontFamily: sans, fontSize: "8.4px", letterSpacing: "0.32em", fontWeight: 600 }}>
          <textPath href="#seal-circle">GI CERTIFIED · HANDWOVEN IN ODISHA ·</textPath>
        </text>
      </svg>
      <div className="text-center">
        <svg viewBox="0 0 24 24" className="w-7 h-7 mx-auto" aria-hidden="true">
          <polygon points={IKAT_DIAMOND} fill="#C4922A" />
          <polygon points="10.5,10.5 13.5,10.5 13.5,13.5 10.5,13.5" fill="#FBF6EE" />
        </svg>
        <span className="block text-[#2D1B0E] mt-1" style={{ fontFamily: serif, fontSize: "0.7rem", fontStyle: "italic" }}>Since 400 CE</span>
      </div>
    </div>
  );
}

export function HeroSection() {
  const navigate = useNavigate();
  const featured = products.find((p) => p.id === 1) ?? products[0];
  const weaves = [products[0], products[1], products[3]].filter(Boolean);

  return (
    <section className="relative overflow-hidden bg-[#FBF6EE]" style={{ paddingTop: "96px" }}>
      <style>{`
        @keyframes heroRise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes heroSpin { to { transform: rotate(360deg); } }
        @keyframes heroDrift { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        .hero-rise { opacity: 0; animation: heroRise 0.9s cubic-bezier(.2,.7,.2,1) forwards; }
        .hero-spin { animation: heroSpin 28s linear infinite; transform-origin: center; }
        .hero-drift { animation: heroDrift 7s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-rise { opacity: 1; animation: none; }
          .hero-spin, .hero-drift { animation: none; }
        }
      `}</style>

      {/* Soft ikat texture + warm glow */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.05]" aria-hidden="true">
        <defs>
          <pattern id="hero-ikat-field" width="72" height="72" patternUnits="userSpaceOnUse" patternTransform="scale(1.4)">
            <polygon points={IKAT_DIAMOND} fill="#8B1A1A" transform="translate(24 24)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-ikat-field)" />
      </svg>
      <div className="absolute -top-40 right-[-10%] w-[640px] h-[640px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(196,146,42,0.18) 0%, rgba(196,146,42,0) 65%)" }} />
      <div className="absolute bottom-0 left-[-8%] w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(139,26,26,0.08) 0%, rgba(139,26,26,0) 65%)" }} />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center py-12 lg:py-20">
        {/* ── Copy ── */}
        <div className="lg:col-span-6 xl:col-span-5 order-1">
          <div className="hero-rise flex items-center gap-3 mb-7" style={{ animationDelay: "0.05s" }}>
            <span className="h-px w-10 bg-[#C4922A]" />
            <span className="text-[#8B1A1A] uppercase" style={{ fontFamily: sans, fontSize: "0.68rem", letterSpacing: "0.3em", fontWeight: 600 }}>
              Sambalpuri Handloom · Odisha
            </span>
          </div>

          <h1 className="hero-rise text-[#2D1B0E]" style={{ animationDelay: "0.15s", fontFamily: serif, fontWeight: 500, fontSize: "clamp(2.8rem, 5.6vw, 4.9rem)", lineHeight: 1.02, letterSpacing: "-0.02em" }}>
            Every thread
            <br />
            <span className="italic text-[#8B1A1A]" style={{ fontWeight: 400 }}>remembers</span>
            <br />
            its weaver.
          </h1>

          <p className="hero-rise text-[#5A4636] mt-7 max-w-md leading-relaxed" style={{ animationDelay: "0.3s", fontFamily: body, fontSize: "1.25rem" }}>
            Authentic double-ikat sarees, tie-dyed thread by thread and hand-woven by hereditary artisan families of Sambalpur — a living heritage, delivered to your door.
          </p>

          <div className="hero-rise flex flex-wrap items-center gap-4 mt-9" style={{ animationDelay: "0.45s" }}>
            <button onClick={() => navigate("/shop")}
              className="group inline-flex items-center gap-3 bg-[#8B1A1A] text-[#FBF6EE] pl-7 pr-5 py-4 rounded-full hover:bg-[#6B1515] transition-colors shadow-[0_12px_30px_-12px_rgba(139,26,26,0.6)]"
              style={{ fontFamily: sans, fontSize: "0.78rem", letterSpacing: "0.14em", fontWeight: 600 }}>
              SHOP THE COLLECTION
              <span className="w-7 h-7 rounded-full bg-[#FBF6EE]/15 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <ArrowRight size={14} />
              </span>
            </button>
            <button onClick={() => navigate("/about")}
              className="inline-flex items-center gap-2 text-[#2D1B0E] px-2 py-4 border-b border-[#2D1B0E]/30 hover:border-[#8B1A1A] hover:text-[#8B1A1A] transition-colors"
              style={{ fontFamily: sans, fontSize: "0.78rem", letterSpacing: "0.14em", fontWeight: 600 }}>
              OUR HERITAGE
            </button>
          </div>

          {/* Signature weaves */}
          <div className="hero-rise mt-12 pt-7 border-t border-[#E8D5C0]" style={{ animationDelay: "0.6s" }}>
            <p className="text-[#9E7E6A] uppercase mb-4" style={{ fontFamily: sans, fontSize: "0.62rem", letterSpacing: "0.25em", fontWeight: 600 }}>Signature weaves</p>
            <div className="flex flex-wrap gap-3">
              {weaves.map((p) => (
                <button key={p.id} onClick={() => navigate(getProductPath(p))}
                  className="group flex items-center gap-2.5 bg-white/70 border border-[#E8D5C0] rounded-full pl-1 pr-4 py-1 hover:border-[#8B1A1A] hover:bg-white transition-colors">
                  <span className="w-8 h-8 rounded-full overflow-hidden shrink-0">
                    <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover object-top" />
                  </span>
                  <span className="text-[#2D1B0E] group-hover:text-[#8B1A1A] transition-colors" style={{ fontFamily: sans, fontSize: "0.75rem", fontWeight: 500 }}>
                    {p.subCategory.replace(" Saree", "")}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Image composition ── */}
        <div className="lg:col-span-6 xl:col-span-7 order-2 relative">
          <div className="relative mx-auto max-w-[560px] lg:ml-auto lg:mr-0">
            {/* Main arch */}
            <div className="hero-rise relative ml-auto w-[70%]" style={{ animationDelay: "0.2s" }}>
              <div className="absolute -inset-3 rounded-t-full border border-[#C4922A]/50 pointer-events-none" />
              <div className="relative rounded-t-full overflow-hidden bg-[#F1E4D0] shadow-[0_30px_60px_-25px_rgba(45,27,14,0.45)]" style={{ aspectRatio: "3/4.3" }}>
                <ImageWithFallback src={img1} alt="Red Black Bichitrapuri Sambalpuri Cotton Saree" className="w-full h-full object-cover object-top" />
              </div>
              <div className="absolute -right-4 sm:-right-8 bottom-[14%]">
                <RotatingSeal />
              </div>
            </div>

            {/* Secondary arch */}
            <div className="hero-rise absolute left-0 bottom-[-6%] w-[40%]" style={{ animationDelay: "0.4s" }}>
              <div className="rounded-t-full overflow-hidden border-[6px] border-[#FBF6EE] bg-[#F1E4D0] shadow-[0_24px_50px_-20px_rgba(45,27,14,0.5)]" style={{ aspectRatio: "3/4.2" }}>
                <ImageWithFallback src={img2} alt="Black Mahula Benta Sambalpuri Silk Saree" className="w-full h-full object-cover object-top" />
              </div>
            </div>

            {/* Small detail tile */}
            <div className="hero-rise hero-drift absolute left-[6%] top-[4%] w-[22%] hidden sm:block" style={{ animationDelay: "0.55s" }}>
              <div className="rounded-full overflow-hidden border-4 border-[#FBF6EE] shadow-lg" style={{ aspectRatio: "1" }}>
                <ImageWithFallback src={img4} alt="Sambalpuri silk pallu detail" className="w-full h-full object-cover" style={{ objectPosition: "70% 75%" }} />
              </div>
            </div>

            {/* Product callout */}
            <button onClick={() => navigate(getProductPath(featured))}
              className="hero-rise absolute left-[2%] sm:left-[4%] top-[34%] text-left bg-white/90 backdrop-blur-sm border border-[#E8D5C0] rounded-2xl p-4 w-[46%] sm:w-[40%] max-w-[220px] shadow-[0_20px_40px_-20px_rgba(45,27,14,0.4)] hover:border-[#8B1A1A] transition-colors"
              style={{ animationDelay: "0.7s" }}>
              <div className="flex items-center gap-1 mb-1.5">
                {[...Array(5)].map((_, i) => <Star key={i} size={10} className="text-[#C4922A] fill-[#C4922A]" />)}
                <span className="text-[#9E7E6A] ml-1" style={{ fontFamily: sans, fontSize: "0.62rem" }}>{featured.rating}</span>
              </div>
              <p className="text-[#2D1B0E] line-clamp-2" style={{ fontFamily: serif, fontSize: "0.85rem", fontWeight: 600, lineHeight: 1.25 }}>{featured.name}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-[#8B1A1A]" style={{ fontFamily: serif, fontSize: "0.95rem", fontWeight: 700 }}>₹{featured.price.toLocaleString()}</span>
                <ArrowRight size={14} className="text-[#8B1A1A]" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Ikat border + heritage strip */}
      <div className="relative mt-6">
        <IkatBand id="hero-ikat-band" className="block opacity-90" />
        <div className="bg-[#F3E7D6]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            {["Double Ikat Bandha", "GI Certified", "Bichitrapuri · Pasapali · Mahula Benta", "50+ Artisan Families", "Shipped Worldwide"].map((item, i) => (
              <span key={item} className="flex items-center gap-8">
                {i > 0 && <span className="hidden sm:block w-1 h-1 rotate-45 bg-[#C4922A]" />}
                <span className="text-[#5A4636] uppercase" style={{ fontFamily: sans, fontSize: "0.66rem", letterSpacing: "0.2em", fontWeight: 500 }}>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
