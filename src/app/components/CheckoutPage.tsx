import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronRight, CreditCard, Smartphone, Banknote, Lock, ChevronDown } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCart } from "../context/CartContext";

type Step = "shipping" | "payment" | "review";

export type OrderData = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: string;
};

export function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();
  const [step, setStep] = useState<Step>("shipping");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "cod">("upi");
  const [formData, setFormData] = useState<OrderData>({ name: "", email: "", phone: "", address: "", city: "", state: "", pincode: "", paymentMethod: "upi" });

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal >= 3000 ? 0 : 250;
  const total = subtotal + shipping;

  const steps: { id: Step; label: string }[] = [{ id: "shipping", label: "Shipping" }, { id: "payment", label: "Payment" }, { id: "review", label: "Review" }];
  const stepIndex = steps.findIndex((s) => s.id === step);
  const handleField = (field: keyof OrderData, value: string) => setFormData((prev) => ({ ...prev, [field]: value }));

  const placeOrder = () => {
    const orderId = "SHV" + Date.now().toString().slice(-8).toUpperCase();
    const snapshot = [...cartItems];
    clearCart();
    navigate("/order-confirmation", { state: { orderData: { ...formData, paymentMethod }, cartItems: snapshot, orderId } });
  };

  const inputClass = "w-full px-4 py-3 bg-white border border-[#E8D5C0] rounded-xl text-[#2D1B0E] placeholder-[#9E7E6A] focus:outline-none focus:border-[#8B1A1A] transition-colors";
  const inputStyle = { fontFamily: "'Inter', sans-serif", fontSize: "0.875rem" };
  const labelStyle = { fontFamily: "'Inter', sans-serif", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.05em" };

  return (
    <div className="bg-[#FAF7F2] min-h-screen" style={{ paddingTop: "80px" }}>
      <div className="bg-[#F5EDE0] border-b border-[#E8D5C0] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[#9E7E6A] mb-3" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
            <button onClick={() => navigate("/")} className="hover:text-[#8B1A1A] transition-colors">Home</button>
            <ChevronRight size={12} />
            <button onClick={() => navigate("/cart")} className="hover:text-[#8B1A1A] transition-colors">Cart</button>
            <ChevronRight size={12} />
            <span className="text-[#2D1B0E]">Checkout</span>
          </div>
          <h1 className="text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>Secure Checkout</h1>
          <div className="flex items-center gap-4 mt-5">
            {steps.map((s, i) => (
              <div key={s.id} className="flex items-center gap-3">
                <button onClick={() => i < stepIndex + 1 && setStep(s.id)} className={`flex items-center gap-2 ${i <= stepIndex ? "cursor-pointer" : "cursor-default"}`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${i < stepIndex ? "bg-[#2D6A4F] text-white" : i === stepIndex ? "bg-[#8B1A1A] text-white" : "bg-[#E8D5C0] text-[#9E7E6A]"}`} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 700 }}>
                    {i < stepIndex ? "✓" : i + 1}
                  </div>
                  <span className={i <= stepIndex ? "text-[#2D1B0E]" : "text-[#9E7E6A]"} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: i === stepIndex ? 600 : 400 }}>{s.label}</span>
                </button>
                {i < steps.length - 1 && <ChevronRight size={14} className="text-[#C4B8A8]" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === "shipping" && (
              <div className="bg-white rounded-2xl border border-[#E8D5C0] p-6">
                <h2 className="text-[#2D1B0E] mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 700 }}>Delivery Address</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#2D1B0E] mb-1.5 uppercase tracking-wider" style={labelStyle}>Full Name *</label>
                      <input type="text" placeholder="Priya Sharma" value={formData.name} onChange={(e) => handleField("name", e.target.value)} className={inputClass} style={inputStyle} />
                    </div>
                    <div>
                      <label className="block text-[#2D1B0E] mb-1.5 uppercase tracking-wider" style={labelStyle}>Phone *</label>
                      <input type="tel" placeholder="+91 98765 43210" value={formData.phone} onChange={(e) => handleField("phone", e.target.value)} className={inputClass} style={inputStyle} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[#2D1B0E] mb-1.5 uppercase tracking-wider" style={labelStyle}>Email Address *</label>
                    <input type="email" placeholder="priya@example.com" value={formData.email} onChange={(e) => handleField("email", e.target.value)} className={inputClass} style={inputStyle} />
                  </div>
                  <div>
                    <label className="block text-[#2D1B0E] mb-1.5 uppercase tracking-wider" style={labelStyle}>Street Address *</label>
                    <textarea rows={2} placeholder="House No., Street, Locality, Area..." value={formData.address} onChange={(e) => handleField("address", e.target.value)} className={`${inputClass} resize-none`} style={inputStyle} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[#2D1B0E] mb-1.5 uppercase tracking-wider" style={labelStyle}>City *</label>
                      <input type="text" placeholder="Mumbai" value={formData.city} onChange={(e) => handleField("city", e.target.value)} className={inputClass} style={inputStyle} />
                    </div>
                    <div>
                      <label className="block text-[#2D1B0E] mb-1.5 uppercase tracking-wider" style={labelStyle}>State *</label>
                      <div className="relative">
                        <select value={formData.state} onChange={(e) => handleField("state", e.target.value)} className={`${inputClass} appearance-none pr-8`} style={inputStyle}>
                          <option value="">Select State</option>
                          {["Odisha", "Maharashtra", "Delhi", "Karnataka", "Tamil Nadu", "West Bengal", "Gujarat", "Rajasthan", "Uttar Pradesh", "Telangana", "Andhra Pradesh"].map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                        <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9E7E6A] pointer-events-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[#2D1B0E] mb-1.5 uppercase tracking-wider" style={labelStyle}>Pincode *</label>
                      <input type="text" placeholder="400001" maxLength={6} value={formData.pincode} onChange={(e) => handleField("pincode", e.target.value)} className={inputClass} style={inputStyle} />
                    </div>
                  </div>
                </div>
                <button onClick={() => setStep("payment")} className="mt-6 w-full bg-[#8B1A1A] text-white py-4 rounded-full hover:bg-[#6B1515] transition-all flex items-center justify-center gap-2 shadow-md" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", letterSpacing: "0.1em", fontWeight: 700 }}>
                  CONTINUE TO PAYMENT <ChevronRight size={16} />
                </button>
              </div>
            )}

            {step === "payment" && (
              <div className="bg-white rounded-2xl border border-[#E8D5C0] p-6">
                <h2 className="text-[#2D1B0E] mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 700 }}>Payment Method</h2>
                <div className="space-y-3 mb-6">
                  {[{ id: "upi", icon: Smartphone, label: "UPI / PhonePe / GPay", sub: "Pay via any UPI app" }, { id: "card", icon: CreditCard, label: "Credit / Debit Card", sub: "Visa, Mastercard, RuPay" }, { id: "cod", icon: Banknote, label: "Cash on Delivery", sub: "Pay when you receive" }].map(({ id, icon: Icon, label, sub }) => (
                    <label key={id} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === id ? "border-[#8B1A1A] bg-[#FDF5F5]" : "border-[#E8D5C0] hover:border-[#C4B8A8]"}`}>
                      <input type="radio" name="payment" value={id} checked={paymentMethod === id} onChange={() => { setPaymentMethod(id as typeof paymentMethod); handleField("paymentMethod", id); }} className="accent-[#8B1A1A]" />
                      <div className={`p-2 rounded-lg ${paymentMethod === id ? "bg-[#8B1A1A]" : "bg-[#F5EDE0]"}`}><Icon size={18} className={paymentMethod === id ? "text-white" : "text-[#8B1A1A]"} /></div>
                      <div>
                        <p className="text-[#2D1B0E]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 600 }}>{label}</p>
                        <p className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>{sub}</p>
                      </div>
                    </label>
                  ))}
                </div>
                {paymentMethod === "upi" && (
                  <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#E8D5C0] mb-6">
                    <label className="block text-[#2D1B0E] mb-2 uppercase tracking-wider" style={labelStyle}>UPI ID</label>
                    <input type="text" placeholder="yourname@upi" className={inputClass} style={inputStyle} />
                  </div>
                )}
                {paymentMethod === "card" && (
                  <div className="space-y-4 mb-6">
                    <div><label className="block text-[#2D1B0E] mb-1.5 uppercase tracking-wider" style={labelStyle}>Card Number</label><input type="text" placeholder="1234 5678 9012 3456" maxLength={19} className={inputClass} style={inputStyle} /></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><label className="block text-[#2D1B0E] mb-1.5 uppercase tracking-wider" style={labelStyle}>Expiry Date</label><input type="text" placeholder="MM / YY" maxLength={5} className={inputClass} style={inputStyle} /></div>
                      <div><label className="block text-[#2D1B0E] mb-1.5 uppercase tracking-wider" style={labelStyle}>CVV</label><input type="text" placeholder="123" maxLength={3} className={inputClass} style={inputStyle} /></div>
                    </div>
                    <div><label className="block text-[#2D1B0E] mb-1.5 uppercase tracking-wider" style={labelStyle}>Name on Card</label><input type="text" placeholder="PRIYA SHARMA" className={inputClass} style={inputStyle} /></div>
                  </div>
                )}
                {paymentMethod === "cod" && (
                  <div className="p-4 bg-[#FFF9EC] rounded-xl border border-[#F0D080] mb-6"><p className="text-[#92400E]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>₹50 COD handling fee will be added. Pay ₹{(total + 50).toLocaleString()} at delivery.</p></div>
                )}
                <div className="flex items-center gap-2 text-[#9E7E6A] mb-4"><Lock size={14} /><span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>Your payment information is secured with 256-bit SSL encryption</span></div>
                <div className="flex gap-3">
                  <button onClick={() => setStep("shipping")} className="px-6 py-4 rounded-full border-2 border-[#E8D5C0] text-[#4A3728] hover:border-[#8B1A1A] hover:text-[#8B1A1A] transition-colors" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 600 }}>Back</button>
                  <button onClick={() => setStep("review")} className="flex-1 bg-[#8B1A1A] text-white py-4 rounded-full hover:bg-[#6B1515] transition-all flex items-center justify-center gap-2 shadow-md" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", letterSpacing: "0.1em", fontWeight: 700 }}>REVIEW ORDER <ChevronRight size={16} /></button>
                </div>
              </div>
            )}

            {step === "review" && (
              <div className="bg-white rounded-2xl border border-[#E8D5C0] p-6">
                <h2 className="text-[#2D1B0E] mb-6" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 700 }}>Review Your Order</h2>
                <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#E8D5C0] mb-5">
                  <div className="flex items-start justify-between mb-1">
                    <p className="text-[#2D1B0E] uppercase tracking-wider" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em" }}>Shipping To</p>
                    <button onClick={() => setStep("shipping")} className="text-[#8B1A1A] underline" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>Edit</button>
                  </div>
                  <p className="text-[#2D1B0E]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 500 }}>{formData.name || "—"}</p>
                  <p className="text-[#4A3728]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem" }}>{formData.address}{formData.city ? `, ${formData.city}` : ""}{formData.state ? `, ${formData.state}` : ""} {formData.pincode}</p>
                  <p className="text-[#4A3728]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem" }}>{formData.phone}</p>
                </div>
                <div className="p-4 bg-[#FAF7F2] rounded-xl border border-[#E8D5C0] mb-5">
                  <div className="flex items-center justify-between">
                    <p className="text-[#2D1B0E] uppercase tracking-wider" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em" }}>Payment Method</p>
                    <button onClick={() => setStep("payment")} className="text-[#8B1A1A] underline" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>Edit</button>
                  </div>
                  <p className="text-[#2D1B0E] mt-1 capitalize" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 500 }}>{paymentMethod === "upi" ? "UPI Payment" : paymentMethod === "card" ? "Credit/Debit Card" : "Cash on Delivery"}</p>
                </div>
                <div className="space-y-3 mb-5">
                  {cartItems.map(({ product, quantity }) => (
                    <div key={product.id} className="flex gap-3 items-center">
                      <div className="w-14 rounded-lg overflow-hidden shrink-0" style={{ height: "72px" }}><ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" /></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[#2D1B0E] line-clamp-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.9rem", fontWeight: 600 }}>{product.name}</p>
                        <p className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>Qty: {quantity}</p>
                      </div>
                      <p className="text-[#8B1A1A] shrink-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 700 }}>₹{(product.price * quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep("payment")} className="px-6 py-4 rounded-full border-2 border-[#E8D5C0] text-[#4A3728] hover:border-[#8B1A1A] hover:text-[#8B1A1A] transition-colors" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem", fontWeight: 600 }}>Back</button>
                  <button onClick={placeOrder} className="flex-1 bg-[#8B1A1A] text-white py-4 rounded-full hover:bg-[#6B1515] transition-all flex items-center justify-center gap-2 shadow-lg" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", letterSpacing: "0.1em", fontWeight: 700 }}>
                    <Lock size={16} /> PLACE ORDER — ₹{total.toLocaleString()}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-[#E8D5C0] p-5 sticky top-24">
              <h3 className="text-[#2D1B0E] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700 }}>Order Summary ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)</h3>
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {cartItems.map(({ product, quantity }) => (
                  <div key={product.id} className="flex gap-3 items-center">
                    <div className="relative w-12 shrink-0">
                      <div className="w-12 h-16 rounded-lg overflow-hidden"><ImageWithFallback src={product.image} alt={product.name} className="w-full h-full object-cover" /></div>
                      <span className="absolute -top-1.5 -right-1.5 bg-[#8B1A1A] text-white rounded-full w-5 h-5 flex items-center justify-center" style={{ fontSize: "0.65rem", fontWeight: 700 }}>{quantity}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[#2D1B0E] line-clamp-1" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", fontWeight: 500 }}>{product.name}</p>
                      <p className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem" }}>{product.subCategory}</p>
                    </div>
                    <p className="text-[#2D1B0E] shrink-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.9rem", fontWeight: 600 }}>₹{(product.price * quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#E8D5C0] pt-4 space-y-2">
                <div className="flex justify-between"><span className="text-[#4A3728]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem" }}>Subtotal</span><span className="text-[#2D1B0E]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", fontWeight: 500 }}>₹{subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-[#4A3728]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem" }}>Shipping</span><span className={`${shipping === 0 ? "text-[#2D6A4F]" : "text-[#2D1B0E]"}`} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem", fontWeight: 500 }}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span></div>
                <div className="flex justify-between border-t border-[#E8D5C0] pt-3 mt-2">
                  <span className="text-[#2D1B0E]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.95rem", fontWeight: 600 }}>Total</span>
                  <span className="text-[#8B1A1A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 700 }}>₹{total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
