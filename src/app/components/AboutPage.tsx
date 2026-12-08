import { useNavigate } from "react-router";
import { Award, Heart, Users, Leaf, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { img1, img2, img4, img6, img7 } from "../data/products";

export function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#FAF7F2] min-h-screen" style={{ paddingTop: "80px" }}>
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback src={img6} alt="Sambalpuri weavers" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#1A0A0A]/78" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#C4922A] uppercase tracking-[0.3em] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem" }}>✦ Our Story ✦</p>
          <h1 className="text-white mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 5vw, 3.8rem)", fontWeight: 700 }}>
            Where Every Thread Tells<br />
            <span className="text-[#C4922A] italic">a 400-Year-Old Story</span>
          </h1>
          <p className="text-white/75 max-w-xl mx-auto" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem" }}>
            Sambalpuri Handloom Vilas was born from a deep reverence for Odisha's most treasured textile heritage — the authentic Sambalpuri ikat.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#C4922A] uppercase tracking-[0.3em] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem" }}>✦ Who We Are ✦</p>
            <h2 className="text-[#2D1B0E] mb-5 leading-tight" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>Connecting Artisans to the World</h2>
            <p className="text-[#4A3728] mb-4 leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}>
              Founded in Sambalpur, Odisha, Sambalpuri Handloom Vilas is a direct-to-consumer platform built to bring the work of hereditary weaving families to saree lovers across India and the world.
            </p>
            <p className="text-[#4A3728] mb-6 leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}>
              We work exclusively with GI-certified master weavers who have inherited the double-ikat bandha technique across generations. Every saree you purchase directly supports an artisan family and helps preserve a living cultural heritage.
            </p>
            <button onClick={() => navigate("/shop")} className="flex items-center gap-2 bg-[#8B1A1A] text-white px-7 py-3.5 rounded-full hover:bg-[#6B1515] transition-all hover:gap-3 shadow-md" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", letterSpacing: "0.1em", fontWeight: 700 }}>
              SHOP THE COLLECTION <ChevronRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: "3/4" }}>
              <ImageWithFallback src={img1} alt="Sambalpuri saree" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-2xl overflow-hidden mt-8" style={{ aspectRatio: "3/4" }}>
              <ImageWithFallback src={img2} alt="Sambalpuri craft" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-[#F5EDE0]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#C4922A] uppercase tracking-[0.3em] mb-3" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem" }}>✦ What We Stand For ✦</p>
            <h2 className="text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>Our Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, title: "Authenticity", desc: "Every saree carries a GI certification. We never compromise on the provenance or craft quality of what we sell." },
              { icon: Heart, title: "Artisan-First", desc: "We pay fair, above-market prices to weavers and maintain direct, long-term relationships with artisan families." },
              { icon: Users, title: "Community", desc: "10% of our profits go into educational support for weaver children and healthcare camps in Sambalpur." },
              { icon: Leaf, title: "Sustainability", desc: "Natural and azo-free dyes, minimal packaging, and zero synthetic fibers — we weave responsibly." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-[#E8D5C0] hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-[#FAF7F2] rounded-full flex items-center justify-center mb-4 border border-[#E8D5C0]">
                  <Icon size={22} className="text-[#8B1A1A]" />
                </div>
                <h3 className="text-[#2D1B0E] mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700 }}>{title}</h3>
                <p className="text-[#4A3728] leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Craft */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl" style={{ aspectRatio: "4/3" }}>
            <ImageWithFallback src={img7} alt="Sambalpuri ikat weave" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-[#C4922A] uppercase tracking-[0.3em] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem" }}>✦ The Craft ✦</p>
            <h2 className="text-[#2D1B0E] mb-5 leading-tight" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>The Ancient Art of Double Ikat</h2>
            <p className="text-[#4A3728] mb-4 leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}>
              Sambalpuri ikat — locally called <em>bandha</em> — is one of the rarest textile techniques in the world. Unlike most weaving traditions, both the warp and weft threads are individually tied and resist-dyed before a single thread touches the loom.
            </p>
            <p className="text-[#4A3728] leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}>
              This process — called double ikat — requires the weaver to mentally visualise the final pattern months before it emerges. The characteristic soft, blurred edges of Sambalpuri motifs are not a flaw; they are the deliberate, unmistakable signature of this supreme craft.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4">
              {[{ value: "400+", label: "Years of craft" }, { value: "3–6", label: "Months per saree" }, { value: "GI", label: "Protected origin" }].map((s) => (
                <div key={s.label} className="text-center bg-[#F5EDE0] rounded-xl p-3 border border-[#E8D5C0]">
                  <div className="text-[#8B1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700 }}>{s.value}</div>
                  <div className="text-[#9E7E6A] mt-0.5" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", letterSpacing: "0.05em" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team / Weavers */}
      <section className="py-16 bg-[#8B1A1A]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#C4922A] uppercase tracking-[0.3em] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem" }}>✦ The Hands Behind Every Saree ✦</p>
          <h2 className="text-white mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>Our Artisan Partners</h2>
          <p className="text-white/70 mb-10 max-w-2xl mx-auto" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}>
            We partner with over 50 weaver families across Sambalpur, Bargarh, Bolangir, and Sonepur districts. Each family has woven Sambalpuri textiles for at least three generations.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { name: "Kamala Meher", location: "Sambalpur, Odisha", specialty: "Pasapali & Bichitrapuri Sarees", image: img4 },
              { name: "Dharmu Pradhan", location: "Bargarh, Odisha", specialty: "Silk Ikat & Mahula Benta", image: img1 },
              { name: "Sushila Sahu", location: "Sonepur, Odisha", specialty: "Kothi Animal & Script Sarees", image: img2 },
            ].map((artisan) => (
              <div key={artisan.name} className="bg-white/10 rounded-2xl p-5 text-left border border-white/15">
                <div className="w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-[#C4922A]">
                  <ImageWithFallback src={artisan.image} alt={artisan.name} className="w-full h-full object-cover object-top" />
                </div>
                <h4 className="text-white mb-0.5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", fontWeight: 700 }}>{artisan.name}</h4>
                <p className="text-[#C4922A] mb-2" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem", letterSpacing: "0.05em" }}>{artisan.location}</p>
                <p className="text-white/65" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.95rem" }}>{artisan.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[#C4922A] uppercase tracking-[0.3em] mb-3" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.85rem" }}>✦ Own a Piece of Heritage ✦</p>
        <h2 className="text-[#2D1B0E] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>Ready to Wear History?</h2>
        <p className="text-[#4A3728] mb-8" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}>Every purchase directly supports an artisan family and helps keep a 400-year craft alive.</p>
        <button onClick={() => navigate("/shop")} className="bg-[#8B1A1A] text-white px-10 py-4 rounded-full hover:bg-[#6B1515] transition-all shadow-lg" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", letterSpacing: "0.12em", fontWeight: 700 }}>
          EXPLORE COLLECTION
        </button>
      </section>
    </div>
  );
}
