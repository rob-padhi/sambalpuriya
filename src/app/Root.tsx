import { Outlet, useNavigate, useLocation } from "react-router";
import { useState, useEffect } from "react";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}
import { ShoppingCart, Search, Menu, X, Heart, ChevronDown } from "lucide-react";
import { useCart } from "./context/CartContext";
import { Footer } from "./components/Footer";

export default function Root() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen" style={{ background: "#FAF7F2" }}>
      {/* ── Navbar ── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAF7F2] border-b border-[#E8D5C0] shadow-sm">
        <div className="bg-[#8B1A1A] text-white text-center py-2 px-4"
          style={{ fontSize: "0.75rem", letterSpacing: "0.05em" }}>
          ✦ FREE SHIPPING ON ORDERS ABOVE ₹3000 &nbsp;|&nbsp; GI CERTIFIED AUTHENTIC SAMBALPURI ✦
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button onClick={() => navigate("/")} className="flex flex-col items-start cursor-pointer">
              <span className="text-[#8B1A1A] tracking-widest uppercase"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700, lineHeight: 1 }}>
                Sambalpuri
              </span>
              <span className="text-[#C4922A] tracking-[0.3em] uppercase"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.65rem", fontWeight: 500 }}>
                Handloom Vilas
              </span>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {[{ label: "Home", path: "/" }, { label: "Shop", path: "/shop" }].map(({ label, path }) => (
                <button key={path} onClick={() => navigate(path)}
                  className={`relative text-[#2D1B0E] hover:text-[#8B1A1A] transition-colors tracking-wide uppercase ${isActive(path) ? "text-[#8B1A1A]" : ""}`}
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", letterSpacing: "0.1em", fontWeight: 500 }}>
                  {label}
                  {isActive(path) && <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#8B1A1A] rounded-full" />}
                </button>
              ))}
              <div className="relative group">
                <button className="flex items-center gap-1 text-[#2D1B0E] hover:text-[#8B1A1A] transition-colors tracking-wide uppercase"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", letterSpacing: "0.1em", fontWeight: 500 }}>
                  Collections <ChevronDown size={14} />
                </button>
                <div className="absolute top-full left-0 mt-2 w-52 bg-white border border-[#E8D5C0] shadow-lg rounded-lg overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  {["Ikat Sarees", "Pasapali Sarees", "Silk Sarees", "Dress Materials"].map((item) => (
                    <button key={item} onClick={() => navigate("/shop")}
                      className="block w-full text-left px-4 py-3 text-[#2D1B0E] hover:bg-[#FAF7F2] hover:text-[#8B1A1A] transition-colors"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={() => navigate("/about")} className="text-[#2D1B0E] hover:text-[#8B1A1A] transition-colors tracking-wide uppercase"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", letterSpacing: "0.1em", fontWeight: 500 }}>
                About
              </button>
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-3">
              <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 text-[#2D1B0E] hover:text-[#8B1A1A] transition-colors">
                <Search size={18} />
              </button>
              <button className="p-2 text-[#2D1B0E] hover:text-[#8B1A1A] transition-colors hidden md:block">
                <Heart size={18} />
              </button>
              <button onClick={() => navigate("/cart")} className="relative p-2 text-[#2D1B0E] hover:text-[#8B1A1A] transition-colors">
                <ShoppingCart size={18} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#8B1A1A] text-white rounded-full w-4 h-4 flex items-center justify-center"
                    style={{ fontSize: "0.6rem", fontWeight: 700 }}>
                    {cartCount}
                  </span>
                )}
              </button>
              <button className="md:hidden p-2 text-[#2D1B0E]" onClick={() => setMobileOpen(!mobileOpen)}>
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="pb-3">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9E7E6A]" />
                <input type="text" placeholder="Search sarees, dress materials..."
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F5EDE0] border border-[#E8D5C0] rounded-lg text-[#2D1B0E] placeholder-[#9E7E6A] focus:outline-none focus:border-[#8B1A1A]"
                  style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem" }} autoFocus />
              </div>
            </div>
          )}
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-[#FAF7F2] border-t border-[#E8D5C0] px-4 py-4 space-y-3">
            {[{ label: "Home", path: "/" }, { label: "Shop All", path: "/shop" }, { label: "About", path: "/about" }, { label: "Cart", path: "/cart" }].map(({ label, path }) => (
              <button key={path} onClick={() => { navigate(path); setMobileOpen(false); }}
                className="block w-full text-left text-[#2D1B0E] hover:text-[#8B1A1A] py-2 border-b border-[#E8D5C0]"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem" }}>
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      <ScrollToTop />
      <Outlet />
      <Footer />
    </div>
  );
}
