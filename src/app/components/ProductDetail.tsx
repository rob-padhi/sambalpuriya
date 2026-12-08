import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Star, ShoppingCart, Heart, ChevronRight, ChevronDown, ChevronUp, Award, Truck, RefreshCw, Share2, Zap, Check } from "lucide-react";
import { products, getProductPath, findProductBySlug } from "../data/products";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ProductGallery } from "./ProductGallery";
import { useCart } from "../context/CartContext";

export function ProductDetail() {
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();
  const { addToCart } = useCart();
  const product = findProductBySlug(slug);
  const [quantity, setQuantity] = useState(1);
  const [expandedSection, setExpandedSection] = useState<string | null>("description");
  const [addedToCart, setAddedToCart] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [shared, setShared] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF7F2]" style={{ paddingTop: "80px" }}>
        <div className="text-center">
          <p className="text-[#9E7E6A]" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem" }}>Product not found.</p>
          <button onClick={() => navigate("/shop")} className="mt-4 text-[#8B1A1A] underline" style={{ fontFamily: "'Inter', sans-serif" }}>Back to Shop</button>
        </div>
      </div>
    );
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const relatedProducts = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      /* share dismissed or clipboard unavailable */
    }
  };

  const InfoAccordion = ({ title, id: sectionId, children }: { title: string; id: string; children: React.ReactNode }) => (
    <div className="border-b border-[#E8D5C0]">
      <button className="flex items-center justify-between w-full py-4" onClick={() => setExpandedSection(expandedSection === sectionId ? null : sectionId)}>
        <span className="text-[#2D1B0E]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 600, letterSpacing: "0.05em" }}>{title}</span>
        {expandedSection === sectionId ? <ChevronUp size={16} className="text-[#9E7E6A]" /> : <ChevronDown size={16} className="text-[#9E7E6A]" />}
      </button>
      {expandedSection === sectionId && <div className="pb-4">{children}</div>}
    </div>
  );

  return (
    <div className="bg-[#FAF7F2] min-h-screen" style={{ paddingTop: "80px" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
          <button onClick={() => navigate("/")} className="hover:text-[#8B1A1A] transition-colors">Home</button>
          <ChevronRight size={12} />
          <button onClick={() => navigate("/shop")} className="hover:text-[#8B1A1A] transition-colors">Shop</button>
          <ChevronRight size={12} />
          <span className="text-[#2D1B0E] line-clamp-1">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {/* Images */}
          <div className="space-y-4">
            <ProductGallery images={product.images.length ? product.images : [product.image]} name={product.name}
              overlay={
                <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
                  {product.tag === "bestseller" && <span className="bg-[#8B1A1A] text-white px-3 py-1 rounded-full" style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.05em" }}>BESTSELLER</span>}
                  {product.tag === "new" && <span className="bg-[#2D6A4F] text-white px-3 py-1 rounded-full" style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.05em" }}>NEW ARRIVAL</span>}
                  {product.tag === "limited" && <span className="bg-[#C4922A] text-white px-3 py-1 rounded-full" style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.05em" }}>LIMITED EDITION</span>}
                </div>
              } />
            <div className="flex items-center gap-3 bg-white rounded-xl p-4 border border-[#E8D5C0]">
              <Award size={24} className="text-[#C4922A] shrink-0" />
              <div>
                <p className="text-[#2D1B0E]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 600 }}>GI Certified Authentic Sambalpuri</p>
                <p className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>Geographical Indication protected craft from Odisha, India</p>
              </div>
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-[#C4922A] uppercase tracking-widest mb-2" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", letterSpacing: "0.2em" }}>{product.subCategory}</p>
                <h1 className="text-[#2D1B0E] leading-tight" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>{product.name}</h1>
              </div>
              <div className="flex gap-2 shrink-0 pt-1">
                <button onClick={() => setWishlisted((w) => !w)} aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={wishlisted}
                  className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${wishlisted ? "border-[#8B1A1A] bg-[#8B1A1A]/5 text-[#8B1A1A]" : "border-[#E8D5C0] bg-white text-[#2D1B0E] hover:border-[#8B1A1A] hover:text-[#8B1A1A]"}`}>
                  <Heart size={17} className={wishlisted ? "fill-[#8B1A1A]" : ""} />
                </button>
                <div className="relative">
                  <button onClick={handleShare} aria-label="Share product"
                    className="w-10 h-10 rounded-full border border-[#E8D5C0] bg-white text-[#2D1B0E] flex items-center justify-center hover:border-[#8B1A1A] hover:text-[#8B1A1A] transition-colors">
                    {shared ? <Check size={17} className="text-[#2D6A4F]" /> : <Share2 size={17} />}
                  </button>
                  {shared && <span className="absolute top-full right-0 mt-2 whitespace-nowrap bg-[#2D1B0E] text-white px-2.5 py-1 rounded-md" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem" }}>Link copied</span>}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 mb-5">
              <div className="flex gap-1">{[...Array(5)].map((_, i) => <Star key={i} size={16} className={i < Math.floor(product.rating) ? "text-[#C4922A] fill-[#C4922A]" : "text-[#E8D5C0]"} />)}</div>
              <span className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>{product.rating} ({product.reviews} reviews)</span>
            </div>
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-[#8B1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>₹{product.price.toLocaleString()}</span>
              <span className="text-[#9E7E6A] line-through" style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.1rem" }}>₹{product.originalPrice.toLocaleString()}</span>
              <span className="bg-[#FEF3C7] text-[#92400E] px-2 py-0.5 rounded-full" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", fontWeight: 700 }}>{discount}% OFF</span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              {[{ label: "Fabric", value: product.fabric }, { label: "Weave", value: product.weave }, { label: "Length", value: product.length }, { label: "Blouse", value: product.blouseIncluded ? "Included" : "Not Included" }].map(({ label, value }) => (
                <div key={label} className="bg-white rounded-xl p-3 border border-[#E8D5C0]">
                  <p className="text-[#9E7E6A] uppercase tracking-wider mb-0.5" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", letterSpacing: "0.1em" }}>{label}</p>
                  <p className="text-[#2D1B0E]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 500 }}>{value}</p>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <p className="text-[#2D1B0E] mb-2 uppercase tracking-wider" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em" }}>Colors in this piece</p>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map((color) => (
                  <span key={color} className="px-3 py-1.5 bg-white border border-[#E8D5C0] rounded-full text-[#4A3728]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem" }}>{color}</span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <p className="text-[#2D1B0E] uppercase tracking-wider" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em" }}>Quantity</p>
              <div className="flex items-center border border-[#E8D5C0] rounded-full overflow-hidden bg-white">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 text-[#2D1B0E] hover:bg-[#FAF7F2] transition-colors" style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem" }}>−</button>
                <span className="px-4 py-2 text-[#2D1B0E] border-x border-[#E8D5C0] min-w-[3rem] text-center" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 600 }}>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 text-[#2D1B0E] hover:bg-[#FAF7F2] transition-colors" style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem" }}>+</button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <button onClick={handleAddToCart} className={`flex items-center justify-center gap-2 py-4 rounded-full border-2 transition-all ${addedToCart ? "bg-[#2D6A4F] border-[#2D6A4F] text-white" : "border-[#8B1A1A] text-[#8B1A1A] bg-white hover:bg-[#8B1A1A]/5"}`} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", letterSpacing: "0.08em", fontWeight: 600 }}>
                {addedToCart ? <Check size={18} /> : <ShoppingCart size={18} />}{addedToCart ? "ADDED" : "ADD TO CART"}
              </button>
              <button onClick={() => { addToCart(product, quantity); navigate("/cart"); }} className="flex items-center justify-center gap-2 py-4 rounded-full bg-[#8B1A1A] text-white hover:bg-[#6B1515] transition-colors shadow-md" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", letterSpacing: "0.08em", fontWeight: 600 }}>
                <Zap size={18} />BUY NOW
              </button>
            </div>

            <div className="space-y-3 mb-6">
              {[{ icon: Truck, text: "Free delivery on orders above ₹3,000", color: "text-[#2D6A4F]" }, { icon: RefreshCw, text: "7-day easy returns & exchanges", color: "text-[#2D6A4F]" }, { icon: Award, text: "GI certified authentic Sambalpuri handloom", color: "text-[#C4922A]" }].map(({ icon: Icon, text, color }) => (
                <div key={text} className="flex items-center gap-3"><Icon size={16} className={color} /><span className="text-[#4A3728]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem" }}>{text}</span></div>
              ))}
            </div>

            <InfoAccordion title="Description" id="description">
              <p className="text-[#4A3728] leading-relaxed" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}>{product.description}</p>
            </InfoAccordion>
            <InfoAccordion title="Product Details" id="details">
              <ul className="space-y-2">{product.details.map((detail, i) => <li key={i} className="flex items-start gap-2 text-[#4A3728]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}><span className="text-[#C4922A] mt-0.5">✦</span> {detail}</li>)}</ul>
            </InfoAccordion>
            <InfoAccordion title="Shipping & Returns" id="shipping">
              <div className="space-y-2 text-[#4A3728]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>
                <p>• Ships within 2–4 business days from Sambalpur, Odisha</p>
                <p>• Free shipping on orders above ₹3,000</p>
                <p>• Standard delivery: 5–7 business days</p>
                <p>• Easy 7-day return policy for unworn, unwashed items</p>
                <p>• International shipping available — rates vary by destination</p>
              </div>
            </InfoAccordion>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <div className="text-center mb-10">
              <p className="text-[#C4922A] uppercase tracking-[0.3em] mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem" }}>✦ You Might Also Love ✦</p>
              <h2 className="text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>Related Products</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((p) => {
                const d = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
                return (
                  <div key={p.id} className="group bg-white rounded-2xl overflow-hidden border border-[#E8D5C0] hover:shadow-xl transition-all cursor-pointer" onClick={() => navigate(getProductPath(p))}>
                    <div className="relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                      <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <span className="absolute top-3 left-3 bg-white text-[#8B1A1A] px-2 py-0.5 rounded-full" style={{ fontSize: "0.65rem", fontWeight: 700 }}>-{d}%</span>
                    </div>
                    <div className="p-3">
                      <p className="text-[#9E7E6A] uppercase tracking-widest mb-1" style={{ fontSize: "0.6rem", fontFamily: "'Inter', sans-serif" }}>{p.subCategory}</p>
                      <h3 className="text-[#2D1B0E] line-clamp-1 mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.9rem", fontWeight: 600 }}>{p.name}</h3>
                      <div className="flex items-center justify-between">
                        <span className="text-[#8B1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 700 }}>₹{p.price.toLocaleString()}</span>
                        <button onClick={(e) => { e.stopPropagation(); addToCart(p); }} className="bg-[#8B1A1A] text-white px-2.5 py-1 rounded-full text-xs hover:bg-[#6B1515] transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>Add</button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
