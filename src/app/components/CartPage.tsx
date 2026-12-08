import { useNavigate } from "react-router";
import { Trash2, Plus, Minus, ChevronRight, Tag, ShoppingBag, ArrowLeft } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCart } from "../context/CartContext";
import { getProductPath } from "../data/products";

export function CartPage() {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeItem } = useCart();

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal >= 3000 ? 0 : 250;
  const discount = cartItems.reduce((sum, item) => sum + (item.product.originalPrice - item.product.price) * item.quantity, 0);
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="bg-[#FAF7F2] min-h-screen flex flex-col items-center justify-center" style={{ paddingTop: "80px" }}>
        <div className="text-center px-4">
          <div className="w-20 h-20 bg-[#F5EDE0] rounded-full flex items-center justify-center mx-auto mb-6"><ShoppingBag size={36} className="text-[#C4922A]" /></div>
          <h2 className="text-[#2D1B0E] mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>Your Cart is Empty</h2>
          <p className="text-[#9E7E6A] mb-8 max-w-sm mx-auto" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}>Discover our beautiful collection of authentic Sambalpuri handloom sarees and dress materials.</p>
          <button onClick={() => navigate("/shop")} className="bg-[#8B1A1A] text-white px-8 py-4 rounded-full hover:bg-[#6B1515] transition-colors" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", letterSpacing: "0.1em", fontWeight: 600 }}>EXPLORE COLLECTION</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F2] min-h-screen" style={{ paddingTop: "80px" }}>
      <div className="bg-[#F5EDE0] border-b border-[#E8D5C0] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2 text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
            <button onClick={() => navigate("/")} className="hover:text-[#8B1A1A] transition-colors">Home</button>
            <ChevronRight size={12} />
            <span className="text-[#2D1B0E]">Shopping Cart</span>
          </div>
          <h1 className="text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700 }}>Shopping Cart</h1>
          <p className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>
            {cartItems.reduce((s, i) => s + i.quantity, 0)} item{cartItems.reduce((s, i) => s + i.quantity, 0) !== 1 ? "s" : ""} in your cart
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <button onClick={() => navigate("/shop")} className="flex items-center gap-2 text-[#8B1A1A] hover:gap-3 transition-all mb-2" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>
              <ArrowLeft size={16} /> Continue Shopping
            </button>

            {cartItems.map(({ product, quantity }) => (
              <div key={product.id} className="bg-white rounded-2xl border border-[#E8D5C0] p-4 flex gap-4 hover:shadow-md transition-shadow">
                <div className="rounded-xl overflow-hidden shrink-0 cursor-pointer" style={{ width: "100px", height: "130px" }} onClick={() => navigate(getProductPath(product))}>
                  <ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <p className="text-[#9E7E6A] uppercase tracking-widest mb-0.5" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.62rem", letterSpacing: "0.12em" }}>{product.subCategory}</p>
                      <h3 className="text-[#2D1B0E] cursor-pointer hover:text-[#8B1A1A] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem", fontWeight: 600 }} onClick={() => navigate(getProductPath(product))}>{product.name}</h3>
                    </div>
                    <button onClick={() => removeItem(product.id)} className="text-[#9E7E6A] hover:text-[#8B1A1A] transition-colors p-1 shrink-0"><Trash2 size={15} /></button>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[#2D1B0E]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>{product.fabric}</span>
                    <span className="text-[#E8D5C0]">·</span>
                    <span className="text-[#2D1B0E]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>{product.blouseIncluded ? "Blouse included" : "No blouse"}</span>
                  </div>
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center border border-[#E8D5C0] rounded-full overflow-hidden bg-[#FAF7F2]">
                      <button onClick={() => updateQuantity(product.id, Math.max(1, quantity - 1))} className="px-3 py-1.5 text-[#2D1B0E] hover:bg-[#E8D5C0] transition-colors"><Minus size={12} /></button>
                      <span className="px-3 py-1.5 border-x border-[#E8D5C0] min-w-[2.5rem] text-center text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.9rem", fontWeight: 600 }}>{quantity}</span>
                      <button onClick={() => updateQuantity(product.id, quantity + 1)} className="px-3 py-1.5 text-[#2D1B0E] hover:bg-[#E8D5C0] transition-colors"><Plus size={12} /></button>
                    </div>
                    <div className="text-right">
                      <div className="text-[#8B1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700 }}>₹{(product.price * quantity).toLocaleString()}</div>
                      {quantity > 1 && <div className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem" }}>₹{product.price.toLocaleString()} each</div>}
                      <div className="text-[#9E7E6A] line-through" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem" }}>₹{(product.originalPrice * quantity).toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-[#E8D5C0] p-6 sticky top-24">
              <h2 className="text-[#2D1B0E] mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 700 }}>Order Summary</h2>
              <div className="flex gap-2 mb-6">
                <div className="flex-1 flex items-center gap-2 border border-[#E8D5C0] rounded-full px-4 py-2 bg-[#FAF7F2]">
                  <Tag size={14} className="text-[#9E7E6A]" />
                  <input type="text" placeholder="Promo code" className="flex-1 bg-transparent focus:outline-none text-[#2D1B0E] placeholder-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }} />
                </div>
                <button className="bg-[#8B1A1A] text-white px-4 py-2 rounded-full hover:bg-[#6B1515] transition-colors whitespace-nowrap" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", fontWeight: 600 }}>Apply</button>
              </div>
              <div className="space-y-3 mb-5">
                <div className="flex justify-between"><span className="text-[#4A3728]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem" }}>Subtotal</span><span className="text-[#2D1B0E]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", fontWeight: 500 }}>₹{subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-[#2D6A4F]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem" }}>You Save</span><span className="text-[#2D6A4F]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", fontWeight: 500 }}>−₹{discount.toLocaleString()}</span></div>
                <div className="flex justify-between">
                  <span className="text-[#4A3728]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem" }}>Shipping</span>
                  <span className={shipping === 0 ? "text-[#2D6A4F]" : "text-[#2D1B0E]"} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", fontWeight: 500 }}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
                </div>
                {shipping > 0 && <p className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>Add ₹{(3000 - subtotal).toLocaleString()} more for free shipping</p>}
              </div>
              <div className="border-t border-[#E8D5C0] pt-4 mb-6">
                <div className="flex justify-between items-baseline">
                  <span className="text-[#2D1B0E]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", fontWeight: 600 }}>Total</span>
                  <span className="text-[#8B1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700 }}>₹{total.toLocaleString()}</span>
                </div>
                <p className="text-[#9E7E6A] text-right mt-1" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem" }}>Inclusive of all taxes</p>
              </div>
              <button onClick={() => navigate("/checkout")} className="w-full bg-[#8B1A1A] text-white py-4 rounded-full hover:bg-[#6B1515] transition-all hover:scale-[1.02] shadow-md flex items-center justify-center gap-2" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", letterSpacing: "0.1em", fontWeight: 700 }}>
                PROCEED TO CHECKOUT <ChevronRight size={16} />
              </button>
              <div className="mt-4 flex items-center justify-center gap-4">
                {["UPI", "Visa", "Mastercard", "PayTM"].map((method) => (
                  <span key={method} className="text-[#9E7E6A] border border-[#E8D5C0] rounded px-2 py-0.5" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", letterSpacing: "0.05em" }}>{method}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
