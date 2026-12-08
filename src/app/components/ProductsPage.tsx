import { useState } from "react";
import { useNavigate } from "react-router";
import { Star, SlidersHorizontal, X, ChevronDown, ChevronUp } from "lucide-react";
import { products, getProductPath } from "../data/products";
import type { Product } from "../data/products";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCart } from "../context/CartContext";

function ProductCard({ product }: { product: Product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#E8D5C0] hover:shadow-xl transition-all duration-300">
      <div className="relative overflow-hidden cursor-pointer" style={{ aspectRatio: "3/4" }} onClick={() => navigate(getProductPath(product))}>
        <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.tag === "bestseller" && <span className="bg-[#8B1A1A] text-white px-2 py-0.5 rounded-full" style={{ fontSize: "0.65rem", letterSpacing: "0.05em", fontWeight: 600 }}>BESTSELLER</span>}
          {product.tag === "new" && <span className="bg-[#2D6A4F] text-white px-2 py-0.5 rounded-full" style={{ fontSize: "0.65rem", letterSpacing: "0.05em", fontWeight: 600 }}>NEW</span>}
          {product.tag === "limited" && <span className="bg-[#C4922A] text-white px-2 py-0.5 rounded-full" style={{ fontSize: "0.65rem", letterSpacing: "0.05em", fontWeight: 600 }}>LIMITED</span>}
          <span className="bg-white text-[#8B1A1A] px-2 py-0.5 rounded-full" style={{ fontSize: "0.65rem", letterSpacing: "0.05em", fontWeight: 700 }}>-{discount}%</span>
        </div>
      </div>
      <div className="p-4">
        <p className="text-[#9E7E6A] uppercase tracking-widest mb-1" style={{ fontSize: "0.65rem", fontFamily: "'Inter', sans-serif" }}>{product.subCategory}</p>
        <h3 className="text-[#2D1B0E] mb-2 group-hover:text-[#8B1A1A] transition-colors line-clamp-1 cursor-pointer"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem", fontWeight: 600 }}
          onClick={() => navigate(getProductPath(product))}>
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => <Star key={i} size={12} className={i < Math.floor(product.rating) ? "text-[#C4922A] fill-[#C4922A]" : "text-[#E8D5C0]"} />)}
          <span className="text-[#9E7E6A] ml-1" style={{ fontSize: "0.72rem", fontFamily: "'Inter', sans-serif" }}>({product.reviews})</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[#8B1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700 }}>₹{product.price.toLocaleString()}</span>
            <span className="text-[#9E7E6A] line-through" style={{ fontSize: "0.78rem", fontFamily: "'Inter', sans-serif" }}>₹{product.originalPrice.toLocaleString()}</span>
          </div>
          <button onClick={() => addToCart(product)} className="bg-[#8B1A1A] text-white px-3 py-1.5 rounded-full hover:bg-[#6B1515] transition-colors" style={{ fontSize: "0.7rem", fontFamily: "'Inter', sans-serif", letterSpacing: "0.05em" }}>Add</button>
        </div>
      </div>
    </div>
  );
}

export function ProductsPage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<"all" | "saree" | "dress">("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 8000]);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [filterOpen, setFilterOpen] = useState(false);
  const [expandedFilter, setExpandedFilter] = useState<string | null>("category");

  const filteredProducts = products
    .filter((p) => {
      if (activeCategory !== "all" && p.category !== activeCategory) return false;
      if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  const FilterSection = ({ title, id, children }: { title: string; id: string; children: React.ReactNode }) => (
    <div className="border-b border-[#E8D5C0] pb-4 mb-4">
      <button className="flex items-center justify-between w-full mb-3" onClick={() => setExpandedFilter(expandedFilter === id ? null : id)}>
        <span className="text-[#2D1B0E] uppercase tracking-wider" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", letterSpacing: "0.12em", fontWeight: 600 }}>{title}</span>
        {expandedFilter === id ? <ChevronUp size={14} className="text-[#9E7E6A]" /> : <ChevronDown size={14} className="text-[#9E7E6A]" />}
      </button>
      {expandedFilter === id && <div>{children}</div>}
    </div>
  );

  return (
    <div className="bg-[#FAF7F2] min-h-screen" style={{ paddingTop: "80px" }}>
      <div className="bg-[#F5EDE0] border-b border-[#E8D5C0] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#9E7E6A] text-sm mb-1" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
            <button onClick={() => navigate("/")} className="hover:text-[#8B1A1A] transition-colors">Home</button> / <span className="text-[#2D1B0E]">Shop</span>
          </p>
          <h1 className="text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem", fontWeight: 700 }}>All Collections</h1>
          <p className="text-[#9E7E6A] mt-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}>Authentic handloom sarees & dress materials from Odisha</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <button onClick={() => setFilterOpen(!filterOpen)} className="md:hidden flex items-center gap-2 bg-white border border-[#E8D5C0] px-4 py-2 rounded-full text-[#2D1B0E] hover:border-[#8B1A1A] transition-colors" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
              <SlidersHorizontal size={15} /> Filters
            </button>
            <span className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>{filteredProducts.length} products</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#9E7E6A] hidden md:block" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>Sort by:</span>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)} className="bg-white border border-[#E8D5C0] rounded-full px-4 py-2 text-[#2D1B0E] focus:outline-none focus:border-[#8B1A1A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          <aside className={`${filterOpen ? "fixed inset-0 z-50 bg-white overflow-y-auto p-6" : "hidden"} md:block md:static md:z-auto md:bg-transparent md:overflow-visible md:p-0 md:w-64 shrink-0`}>
            {filterOpen && (
              <div className="flex items-center justify-between mb-6 md:hidden">
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 700 }}>Filters</h3>
                <button onClick={() => setFilterOpen(false)}><X size={20} /></button>
              </div>
            )}
            <div className="bg-white rounded-2xl border border-[#E8D5C0] p-5">
              <FilterSection title="Category" id="category">
                <div className="space-y-2">
                  {[{ value: "all", label: "All Products" }, { value: "saree", label: "Sambalpuri Sarees" }, { value: "dress", label: "Dress Materials" }].map(({ value, label }) => (
                    <label key={value} className="flex items-center gap-3 cursor-pointer group">
                      <input type="radio" name="category" value={value} checked={activeCategory === value} onChange={() => setActiveCategory(value as typeof activeCategory)} className="accent-[#8B1A1A]" />
                      <span className={`${activeCategory === value ? "text-[#8B1A1A]" : "text-[#4A3728]"} group-hover:text-[#8B1A1A] transition-colors`} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>{label}</span>
                    </label>
                  ))}
                </div>
              </FilterSection>

              <FilterSection title="Price Range" id="price">
                <div className="space-y-3">
                  <input type="range" min={0} max={8000} value={priceRange[1]} onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])} className="w-full accent-[#8B1A1A]" />
                  <div className="flex justify-between">
                    <span className="text-[#4A3728]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>₹0</span>
                    <span className="text-[#8B1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.9rem", fontWeight: 600 }}>₹{priceRange[1].toLocaleString()}</span>
                  </div>
                  <div className="space-y-1.5">
                    {[{ label: "Under ₹3,000", range: [0, 3000] as [number, number] }, { label: "₹3,000 – ₹4,000", range: [3000, 4000] as [number, number] }, { label: "₹4,000 – ₹5,000", range: [4000, 5000] as [number, number] }, { label: "Above ₹5,000", range: [5000, 8000] as [number, number] }].map(({ label, range }) => (
                      <button key={label} onClick={() => setPriceRange(range)} className={`block w-full text-left px-3 py-1.5 rounded-lg transition-colors ${priceRange[0] === range[0] && priceRange[1] === range[1] ? "bg-[#8B1A1A] text-white" : "text-[#4A3728] hover:bg-[#FAF7F2]"}`} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>{label}</button>
                    ))}
                  </div>
                </div>
              </FilterSection>

              <FilterSection title="Sub-Category" id="sub">
                <div className="space-y-2">
                  {["Ikat Saree", "Pasapali Saree", "Silk Saree", "Dress Material"].map((sub) => (
                    <label key={sub} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="accent-[#8B1A1A]" />
                      <span className="text-[#4A3728] group-hover:text-[#8B1A1A] transition-colors" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>{sub}</span>
                    </label>
                  ))}
                </div>
              </FilterSection>

              <button onClick={() => { setActiveCategory("all"); setPriceRange([0, 8000]); setSortBy("featured"); }} className="w-full mt-2 text-[#8B1A1A] border border-[#8B1A1A] py-2 rounded-full hover:bg-[#8B1A1A] hover:text-white transition-colors" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", letterSpacing: "0.05em" }}>
                Clear All Filters
              </button>
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <div className="flex gap-3 mb-6 flex-wrap">
              {[{ value: "all", label: "All" }, { value: "saree", label: "Sarees" }, { value: "dress", label: "Dress Materials" }].map(({ value, label }) => (
                <button key={value} onClick={() => setActiveCategory(value as typeof activeCategory)} className={`px-5 py-2 rounded-full border transition-all ${activeCategory === value ? "bg-[#8B1A1A] text-white border-[#8B1A1A]" : "bg-white text-[#4A3728] border-[#E8D5C0] hover:border-[#8B1A1A] hover:text-[#8B1A1A]"}`} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", letterSpacing: "0.05em" }}>
                  {label}
                </button>
              ))}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-[#9E7E6A]" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem" }}>No products match your filters.</p>
                <button onClick={() => { setActiveCategory("all"); setPriceRange([0, 8000]); }} className="mt-4 text-[#8B1A1A] underline" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>Clear filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
