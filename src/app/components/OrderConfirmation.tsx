import { useNavigate, useLocation } from "react-router";
import { CheckCircle, Package, Truck, MapPin, ChevronRight, Download } from "lucide-react";
import type { OrderData } from "./CheckoutPage";
import type { CartItem } from "../context/CartContext";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function OrderConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { orderData: OrderData; cartItems: CartItem[]; orderId: string } | null;

  if (!state) {
    navigate("/");
    return null;
  }

  const { orderData, cartItems, orderId } = state;
  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal >= 3000 ? 0 : 250;
  const total = subtotal + shipping;
  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 7);
  const deliveryDateStr = estimatedDelivery.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="bg-[#FAF7F2] min-h-screen" style={{ paddingTop: "80px" }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Success Header */}
        <div className="text-center mb-10">
          <div className="relative inline-block mb-6">
            <div className="w-24 h-24 bg-[#E8F5E9] rounded-full flex items-center justify-center mx-auto"><CheckCircle size={50} className="text-[#2D6A4F]" strokeWidth={1.5} /></div>
            <div className="absolute inset-0 rounded-full animate-ping bg-[#2D6A4F]/10" />
          </div>
          <p className="text-[#C4922A] uppercase tracking-[0.3em] mb-3" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.9rem" }}>✦ Order Confirmed ✦</p>
          <h1 className="text-[#2D1B0E] mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, lineHeight: 1.2 }}>
            Thank You, <span className="text-[#8B1A1A]">{orderData.name?.split(" ")[0] || "Valued Customer"}!</span>
          </h1>
          <p className="text-[#4A3728] max-w-lg mx-auto" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem" }}>Your order has been placed successfully. We're preparing your authentic Sambalpuri handloom with care.</p>
        </div>

        {/* Order ID */}
        <div className="bg-[#8B1A1A] rounded-2xl p-5 mb-6 text-center text-white">
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", letterSpacing: "0.15em", opacity: 0.75 }}>ORDER ID</p>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700, letterSpacing: "0.1em" }}>{orderId}</p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", opacity: 0.75, marginTop: "4px" }}>A confirmation has been sent to {orderData.email}</p>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-2xl border border-[#E8D5C0] p-6 mb-6">
          <h3 className="text-[#2D1B0E] mb-5" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", fontWeight: 700 }}>Delivery Timeline</h3>
          <div className="relative">
            {[
              { icon: CheckCircle, label: "Order Confirmed", sub: "Just now", done: true, color: "text-[#2D6A4F]", bg: "bg-[#E8F5E9]" },
              { icon: Package, label: "Being Prepared", sub: "1–2 business days", done: false, color: "text-[#C4922A]", bg: "bg-[#FFF3DC]" },
              { icon: Truck, label: "Out for Delivery", sub: "3–5 business days", done: false, color: "text-[#2563EB]", bg: "bg-[#EFF6FF]" },
              { icon: MapPin, label: "Delivered", sub: deliveryDateStr, done: false, color: "text-[#8B1A1A]", bg: "bg-[#FDF5F5]" },
            ].map(({ icon: Icon, label, sub, done, color, bg }, i, arr) => (
              <div key={label} className="flex items-start gap-4 relative">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full ${bg} flex items-center justify-center shrink-0 z-10 relative`}><Icon size={18} className={color} /></div>
                  {i < arr.length - 1 && <div className={`w-0.5 h-8 mt-1 ${done ? "bg-[#2D6A4F]" : "bg-[#E8D5C0]"}`} />}
                </div>
                <div className={`pb-6 ${i === arr.length - 1 ? "pb-0" : ""}`}>
                  <p className={done ? "text-[#2D6A4F]" : "text-[#2D1B0E]"} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 600 }}>{label}</p>
                  <p className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.78rem" }}>{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Items */}
        <div className="bg-white rounded-2xl border border-[#E8D5C0] p-6 mb-6">
          <h3 className="text-[#2D1B0E] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", fontWeight: 700 }}>Items Ordered ({cartItems.reduce((s, i) => s + i.quantity, 0)})</h3>
          <div className="space-y-4 mb-5">
            {cartItems.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-4 items-center">
                <div className="w-16 rounded-xl overflow-hidden shrink-0" style={{ height: "84px" }}><ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#2D1B0E] line-clamp-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem", fontWeight: 600 }}>{product.name}</p>
                  <p className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>{product.subCategory} · Qty: {quantity}</p>
                  <p className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>{product.fabric} · {product.length}</p>
                </div>
                <p className="text-[#8B1A1A] shrink-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", fontWeight: 700 }}>₹{(product.price * quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-[#E8D5C0] pt-4 space-y-2">
            <div className="flex justify-between"><span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: "#4A3728" }}>Subtotal</span><span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: "#2D1B0E", fontWeight: 500 }}>₹{subtotal.toLocaleString()}</span></div>
            <div className="flex justify-between"><span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: "#4A3728" }}>Shipping</span><span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", color: shipping === 0 ? "#2D6A4F" : "#2D1B0E", fontWeight: 500 }}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span></div>
            <div className="flex justify-between border-t border-[#E8D5C0] pt-3">
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "1rem", color: "#2D1B0E", fontWeight: 700 }}>Total Paid</span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: "#8B1A1A", fontWeight: 700 }}>₹{total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="bg-white rounded-2xl border border-[#E8D5C0] p-6 mb-8">
          <h3 className="text-[#2D1B0E] mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", fontWeight: 700 }}>Delivering To</h3>
          <div className="flex items-start gap-3">
            <MapPin size={18} className="text-[#8B1A1A] shrink-0 mt-0.5" />
            <div>
              <p className="text-[#2D1B0E]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.92rem", fontWeight: 600 }}>{orderData.name}</p>
              <p className="text-[#4A3728]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", lineHeight: 1.6 }}>{orderData.address}<br />{orderData.city}{orderData.state ? `, ${orderData.state}` : ""} {orderData.pincode}</p>
              <p className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>{orderData.phone}</p>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <button className="flex items-center justify-center gap-2 py-4 rounded-full border-2 border-[#8B1A1A] text-[#8B1A1A] hover:bg-[#8B1A1A] hover:text-white transition-all" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", letterSpacing: "0.08em", fontWeight: 600 }}>
            <Download size={16} /> DOWNLOAD INVOICE
          </button>
          <button onClick={() => navigate("/shop")} className="flex items-center justify-center gap-2 py-4 rounded-full bg-[#8B1A1A] text-white hover:bg-[#6B1515] transition-all shadow-md" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", letterSpacing: "0.08em", fontWeight: 600 }}>
            CONTINUE SHOPPING <ChevronRight size={16} />
          </button>
        </div>

        {/* Care tip */}
        <div className="bg-[#F5EDE0] rounded-2xl p-5 text-center border border-[#E8D5C0]">
          <p className="text-[#C4922A] uppercase tracking-[0.2em] mb-2" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.8rem" }}>✦ Care Tip ✦</p>
          <p className="text-[#4A3728] italic" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}>"For your Sambalpuri saree, we recommend dry cleaning or gentle hand wash in cold water with mild detergent. Store folded in a cotton cloth to preserve the delicate ikat weave."</p>
        </div>
      </div>
    </div>
  );
}
