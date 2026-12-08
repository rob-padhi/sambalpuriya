import { useNavigate } from "react-router";
import { RefreshCw, ChevronRight, CheckCircle, XCircle, Clock, Package } from "lucide-react";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-10">
    <h2 className="text-[#8B1A1A] mb-4 pb-3 border-b border-[#E8D5C0]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem", fontWeight: 700 }}>{title}</h2>
    <div className="text-[#4A3728] leading-relaxed space-y-3" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}>{children}</div>
  </div>
);

export function RefundPage() {
  const navigate = useNavigate();
  return (
    <div className="bg-[#FAF7F2] min-h-screen" style={{ paddingTop: "80px" }}>
      {/* Header */}
      <div className="bg-[#F5EDE0] border-b border-[#E8D5C0] py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[#9E7E6A] mb-4" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
            <button onClick={() => navigate("/")} className="hover:text-[#8B1A1A] transition-colors">Home</button>
            <ChevronRight size={12} />
            <span className="text-[#2D1B0E]">Returns & Refunds</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#8B1A1A] rounded-full flex items-center justify-center shrink-0">
              <RefreshCw size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700 }}>Returns & Refund Policy</h1>
              <p className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem" }}>Last updated: June 25, 2026</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Quick summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {[
            { icon: Clock, label: "Return Window", value: "7 Days", color: "bg-[#EFF6FF] text-[#2563EB]" },
            { icon: Package, label: "Return Method", value: "Courier", color: "bg-[#F0FDF4] text-[#16A34A]" },
            { icon: CheckCircle, label: "Refund Time", value: "5–7 Days", color: "bg-[#FFF7ED] text-[#C4922A]" },
            { icon: RefreshCw, label: "Exchange", value: "Available", color: "bg-[#FDF5F5] text-[#8B1A1A]" },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="bg-white rounded-2xl p-4 border border-[#E8D5C0] text-center">
              <div className={`w-10 h-10 rounded-full ${color.split(" ")[0]} flex items-center justify-center mx-auto mb-2`}>
                <Icon size={18} className={color.split(" ")[1]} />
              </div>
              <p className="text-[#9E7E6A] uppercase tracking-wider mb-0.5" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.62rem", letterSpacing: "0.1em" }}>{label}</p>
              <p className="text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 700 }}>{value}</p>
            </div>
          ))}
        </div>

        <Section title="1. Our Return Philosophy">
          <p>At Sambalpuri Handloom Vilas, we stand behind every piece we sell. Because our sarees are authentic, handcrafted textiles, we want you to be completely satisfied. We offer a <strong>7-day return window</strong> from the date of delivery for most products.</p>
          <p>Please note that minor variations in weave, colour tone, and motif placement are inherent characteristics of handloom textiles and are not considered defects. These natural variations are what make each piece truly one-of-a-kind.</p>
        </Section>

        {/* Eligible / Not eligible */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
          <div className="bg-[#F0FDF4] rounded-2xl p-5 border border-green-200">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle size={18} className="text-[#16A34A]" />
              <h3 className="text-[#16A34A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 700 }}>Eligible for Return</h3>
            </div>
            <ul className="space-y-2">
              {["Item delivered in damaged condition", "Significant colour mismatch from product image", "Wrong item shipped", "Manufacturing defect in weave", "Item received with missing blouse piece"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[#166534]" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.98rem" }}>
                  <span className="mt-1 shrink-0">✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#FDF5F5] rounded-2xl p-5 border border-red-200">
            <div className="flex items-center gap-2 mb-4">
              <XCircle size={18} className="text-[#DC2626]" />
              <h3 className="text-[#DC2626]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 700 }}>Not Eligible for Return</h3>
            </div>
            <ul className="space-y-2">
              {["Items that have been worn, washed, or altered", "Items returned after 7 days of delivery", "Minor colour variations due to screen display", "Natural weave irregularities of handloom", "Custom-tailored or stitched items", "Sale or clearance items (marked final sale)"].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[#991B1B]" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "0.98rem" }}>
                  <span className="mt-1 shrink-0">✗</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Section title="2. How to Initiate a Return">
          <div className="space-y-4">
            {[
              { step: "01", title: "Contact Us Within 7 Days", desc: "Email returns@sambalpurivilas.com or call +91 98765 43210 within 7 days of receiving your order. Include your order ID, photos of the item, and reason for return." },
              { step: "02", title: "Receive Return Approval", desc: "Our team will review your request within 24–48 hours and issue a Return Merchandise Authorisation (RMA) number if your return is approved." },
              { step: "03", title: "Pack & Ship the Item", desc: "Pack the item securely in its original packaging (if available) with all tags intact. Write the RMA number clearly on the package. Ship to our Sambalpur warehouse address provided in your approval email." },
              { step: "04", title: "Refund Processed", desc: "Once we receive and inspect the returned item (2–3 business days), we will process your refund within 5–7 business days to your original payment method." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex gap-4 bg-white rounded-xl p-4 border border-[#E8D5C0]">
                <div className="w-10 h-10 bg-[#8B1A1A] text-white rounded-full flex items-center justify-center shrink-0" style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.85rem", fontWeight: 700 }}>{step}</div>
                <div>
                  <p className="text-[#2D1B0E] mb-1" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem", fontWeight: 600 }}>{title}</p>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem" }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="3. Refund Details">
          <p>Approved refunds are credited back to your original payment method:</p>
          <ul className="list-none space-y-2 mt-2">
            {["UPI / Net Banking: 2–3 business days", "Credit / Debit Card: 5–7 business days (depending on your bank)", "Cash on Delivery orders: Refunded via NEFT/bank transfer within 5–7 business days (bank details required)", "Store credit / voucher: Issued within 24 hours if you prefer this option"].map((item) => (
              <li key={item} className="flex items-start gap-2"><span className="text-[#C4922A] mt-1 shrink-0">✦</span> {item}</li>
            ))}
          </ul>
          <p className="mt-3">Original shipping charges are non-refundable unless the return is due to our error (wrong or damaged item).</p>
        </Section>

        <Section title="4. Exchanges">
          <p>We are happy to exchange your item for a different product of equal or greater value. Exchanges are subject to stock availability. To request an exchange, follow the same return initiation process and specify the item you'd like instead.</p>
          <p>For exchanges of higher value, you will be invoiced for the difference. For lower value, store credit will be issued.</p>
        </Section>

        <Section title="5. Damaged or Defective Items">
          <p>If you receive a damaged or defective item, please contact us immediately — within 48 hours of delivery — with clear photographs of:</p>
          <ul className="list-none space-y-1 mt-2">
            {["The damaged/defective area of the product", "The product tags (still attached)", "The outer shipping packaging"].map((item) => (
              <li key={item} className="flex items-start gap-2"><span className="text-[#C4922A] mt-1 shrink-0">✦</span> {item}</li>
            ))}
          </ul>
          <p className="mt-3">We will arrange a free return pickup and send a replacement or full refund (your choice) at no additional cost.</p>
        </Section>

        <Section title="6. Return Shipping Costs">
          <p>For returns due to our error (wrong item, defective item), we bear all return shipping costs and will arrange a pickup.</p>
          <p>For returns for other eligible reasons, return shipping charges are borne by the customer. We recommend using a trackable shipping service as we cannot be responsible for items lost in transit.</p>
        </Section>

        <Section title="7. International Orders">
          <p>For international orders, returns are accepted only for wrong or significantly defective items. Customers are responsible for all return shipping costs and customs/import duties. We recommend contacting us before initiating a return for international orders.</p>
        </Section>

        {/* Contact Box */}
        <div className="bg-[#8B1A1A] rounded-2xl p-6 text-white">
          <h3 className="mb-3" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 700 }}>Need Help with a Return?</h3>
          <p className="text-white/75 mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}>Our customer care team is available Monday to Saturday, 10am–6pm IST.</p>
          <div className="space-y-1">
            {["returns@sambalpurivilas.com", "+91 98765 43210"].map((contact) => (
              <p key={contact} className="text-[#C4922A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.88rem", fontWeight: 500 }}>{contact}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
