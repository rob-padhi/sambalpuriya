import { useNavigate } from "react-router";
import { Star, ChevronRight, Award, Truck, RefreshCw, Shield, Instagram } from "lucide-react";
import { products, categories, img1, img2, img4, img6, getProductPath } from "../data/products";
import { HeroSection } from "./HeroSection";
import type { Product } from "../data/products";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCart } from "../context/CartContext";

function ProductCard({ product }: { product: Product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#E8D5C0] hover:shadow-xl transition-all duration-300 cursor-pointer">
      <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
        <ImageWithFallback src={product.image} alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onClick={() => navigate(getProductPath(product))} />
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.tag === "bestseller" && <span className="bg-[#8B1A1A] text-white px-2 py-0.5 rounded-full" style={{ fontSize: "0.65rem", letterSpacing: "0.05em", fontWeight: 600 }}>BESTSELLER</span>}
          {product.tag === "new" && <span className="bg-[#2D6A4F] text-white px-2 py-0.5 rounded-full" style={{ fontSize: "0.65rem", letterSpacing: "0.05em", fontWeight: 600 }}>NEW</span>}
          {product.tag === "limited" && <span className="bg-[#C4922A] text-white px-2 py-0.5 rounded-full" style={{ fontSize: "0.65rem", letterSpacing: "0.05em", fontWeight: 600 }}>LIMITED</span>}
          <span className="bg-white text-[#8B1A1A] px-2 py-0.5 rounded-full" style={{ fontSize: "0.65rem", letterSpacing: "0.05em", fontWeight: 700 }}>-{discount}%</span>
        </div>
      </div>
      <div className="p-4">
        <p className="text-[#9E7E6A] uppercase tracking-widest mb-1" style={{ fontSize: "0.65rem", fontFamily: "'Inter', sans-serif" }}>{product.subCategory}</p>
        <h3 className="text-[#2D1B0E] mb-2 group-hover:text-[#8B1A1A] transition-colors line-clamp-1"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 600 }}
          onClick={() => navigate(getProductPath(product))}>
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} className={i < Math.floor(product.rating) ? "text-[#C4922A] fill-[#C4922A]" : "text-[#E8D5C0]"} />
          ))}
          <span className="text-[#9E7E6A] ml-1" style={{ fontSize: "0.75rem", fontFamily: "'Inter', sans-serif" }}>({product.reviews})</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[#8B1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700 }}>₹{product.price.toLocaleString()}</span>
            <span className="text-[#9E7E6A] line-through" style={{ fontSize: "0.8rem", fontFamily: "'Inter', sans-serif" }}>₹{product.originalPrice.toLocaleString()}</span>
          </div>
          <button onClick={() => addToCart(product)}
            className="bg-[#8B1A1A] text-white px-3 py-1.5 rounded-full hover:bg-[#6B1515] transition-colors"
            style={{ fontSize: "0.72rem", fontFamily: "'Inter', sans-serif", letterSpacing: "0.05em" }}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export function LandingPage() {
  const navigate = useNavigate();
  const featuredProducts = products.filter((p) => p.tag === "bestseller" || p.tag === "limited").slice(0, 4);
  const newArrivals = products.filter((p) => p.tag === "new");

  return (
    <div className="bg-[#FAF7F2] min-h-screen">
      <HeroSection />

      {/* Trust Badges */}
      <section className="bg-[#8B1A1A] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Truck, title: "Free Shipping", subtitle: "Orders above ₹3000" },
              { icon: Award, title: "GI Certified", subtitle: "Authentic Sambalpuri" },
              { icon: RefreshCw, title: "Easy Returns", subtitle: "7-day return policy" },
              { icon: Shield, title: "Secure Payment", subtitle: "100% safe checkout" },
            ].map(({ icon: Icon, title, subtitle }) => (
              <div key={title} className="flex items-center gap-3">
                <div className="bg-white/10 rounded-full p-2.5"><Icon size={18} className="text-[#C4922A]" /></div>
                <div>
                  <p className="text-white" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", fontWeight: 600 }}>{title}</p>
                  <p className="text-white/60" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem" }}>{subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#C4922A] uppercase tracking-[0.3em] mb-3" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem" }}>✦ Browse By ✦</p>
          <h2 className="text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700 }}>Our Collections</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <button key={cat.id} onClick={() => navigate("/shop")} className="relative group overflow-hidden rounded-2xl cursor-pointer" style={{ aspectRatio: "16/9" }}>
              <ImageWithFallback src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0A]/80 via-[#1A0A0A]/20 to-transparent" />
              <div className="absolute bottom-6 left-6 text-left">
                <p className="text-[#C4922A] uppercase tracking-widest mb-1" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em" }}>{cat.count} Products</p>
                <h3 className="text-white mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700 }}>{cat.name}</h3>
                <p className="text-white/75" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem" }}>{cat.description}</p>
                <div className="flex items-center gap-2 mt-3 text-[#C4922A]">
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", letterSpacing: "0.1em" }}>SHOP NOW</span>
                  <ChevronRight size={14} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-[#F5EDE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[#C4922A] uppercase tracking-[0.3em] mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem" }}>✦ Hand-picked ✦</p>
              <h2 className="text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700 }}>Featured Bestsellers</h2>
            </div>
            <button onClick={() => navigate("/shop")} className="hidden md:flex items-center gap-2 text-[#8B1A1A] hover:gap-3 transition-all" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", letterSpacing: "0.05em" }}>
              View All <ChevronRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      {/* Heritage Banner */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback src={img6} alt="Sambalpuri Culture" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#1A0A0A]/75" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#C4922A] uppercase tracking-[0.3em] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem" }}>✦ Our Heritage ✦</p>
          <h2 className="text-white mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.2 }}>
            The Art of <span className="text-[#C4922A] italic">Sambalpuri Ikat</span><br />— A Living Heritage
          </h2>
          <p className="text-white/80 mb-8 leading-relaxed max-w-2xl mx-auto" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem" }}>
            Originating from the western Odisha region of Sambalpur, Sambalpuri handloom is a 400-year-old tradition recognized with the Geographical Indication (GI) tag. Each saree is hand-woven using the rare double ikat (bandha) technique where threads are dyed before weaving — creating the signature blurred-edge motifs unique to this craft.
          </p>
          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto mb-10">
            {[{ value: "400+", label: "Years of Legacy" }, { value: "GI", label: "Protected Heritage" }, { value: "1000+", label: "Artisan Families" }].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-[#C4922A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>{stat.value}</div>
                <div className="text-white/60" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", letterSpacing: "0.05em" }}>{stat.label}</div>
              </div>
            ))}
          </div>
          <button onClick={() => navigate("/shop")} className="bg-[#C4922A] text-white px-8 py-3 rounded-full hover:bg-[#A37820] transition-colors"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", letterSpacing: "0.1em", fontWeight: 600 }}>
            DISCOVER THE COLLECTION
          </button>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#C4922A] uppercase tracking-[0.3em] mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem" }}>✦ Fresh Weaves ✦</p>
            <h2 className="text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700 }}>New Arrivals</h2>
          </div>
          <button onClick={() => navigate("/shop")} className="hidden md:flex items-center gap-2 text-[#8B1A1A] hover:gap-3 transition-all" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", letterSpacing: "0.05em" }}>
            View All <ChevronRight size={16} />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {newArrivals.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-[#F5EDE0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#C4922A] uppercase tracking-[0.3em] mb-3" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem" }}>✦ Customer Love ✦</p>
            <h2 className="text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700 }}>What Our Customers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Priya Sharma", location: "New Delhi", review: "The Crimson Ikat saree I ordered is absolutely breathtaking. The quality is exceptional and the weave is so intricate. I've received so many compliments wearing it at my sister's wedding.", rating: 5, product: "Red Black Bichitrapuri Saree" },
              { name: "Meera Patel", location: "Mumbai", review: "I've been buying Sambalpuri sarees for years and these are the most authentic I've found online. The certificate of authenticity and the beautifully packaged delivery made it extra special.", rating: 5, product: "Black Mahula Benta Silk Saree" },
              { name: "Ananya Das", location: "Bangalore", review: "As someone who grew up in Odisha, I can vouch for the authenticity of these sarees. The patterns are traditional and the cotton quality is superb. Will definitely order again!", rating: 5, product: "Blue Pink Sri Mandir Saree" },
            ].map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 border border-[#E8D5C0] shadow-sm">
                <div className="flex gap-1 mb-4">{[...Array(5)].map((_, i) => <Star key={i} size={14} className="text-[#C4922A] fill-[#C4922A]" />)}</div>
                <p className="text-[#4A3728] mb-5 leading-relaxed italic" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}>"{t.review}"</p>
                <div className="border-t border-[#E8D5C0] pt-4">
                  <p className="text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem", fontWeight: 600 }}>{t.name}</p>
                  <p className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>{t.location} · Purchased: {t.product}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-[#C4922A] uppercase tracking-[0.3em] mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem" }}>✦ Follow Our Story ✦</p>
          <h2 className="text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700 }}>@sambalpuri_vilas</h2>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
          {[img1, img4, img6, img2, img4].map((img, i) => (
            <div key={i} className="relative group overflow-hidden rounded-xl" style={{ aspectRatio: "1" }}>
              <ImageWithFallback src={img} alt={`Post ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-[#8B1A1A]/0 group-hover:bg-[#8B1A1A]/40 transition-colors flex items-center justify-center">
                <Instagram size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-[#8B1A1A]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#C4922A] uppercase tracking-[0.3em] mb-3" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem" }}>✦ Stay Connected ✦</p>
          <h2 className="text-white mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>Join the Handloom Family</h2>
          <p className="text-white/70 mb-8" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}>Get exclusive offers, new arrivals, and stories of Odisha's weavers delivered to your inbox.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Your email address" className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#C4922A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem" }} />
            <button className="bg-[#C4922A] text-white px-6 py-3 rounded-full hover:bg-[#A37820] transition-colors whitespace-nowrap" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", letterSpacing: "0.05em", fontWeight: 600 }}>SUBSCRIBE</button>
          </div>
        </div>
      </section>

    </div>
  );
}
