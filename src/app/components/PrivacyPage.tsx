import { useNavigate } from "react-router";
import { Shield, ChevronRight } from "lucide-react";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-10">
    <h2 className="text-[#8B1A1A] mb-4 pb-3 border-b border-[#E8D5C0]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem", fontWeight: 700 }}>{title}</h2>
    <div className="text-[#4A3728] leading-relaxed space-y-3" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}>{children}</div>
  </div>
);

export function PrivacyPage() {
  const navigate = useNavigate();
  return (
    <div className="bg-[#FAF7F2] min-h-screen" style={{ paddingTop: "80px" }}>
      {/* Header */}
      <div className="bg-[#F5EDE0] border-b border-[#E8D5C0] py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[#9E7E6A] mb-4" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
            <button onClick={() => navigate("/")} className="hover:text-[#8B1A1A] transition-colors">Home</button>
            <ChevronRight size={12} />
            <span className="text-[#2D1B0E]">Privacy Policy</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#8B1A1A] rounded-full flex items-center justify-center shrink-0">
              <Shield size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700 }}>Privacy Policy</h1>
              <p className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem" }}>Last updated: June 25, 2026</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-[#FFF9EC] border border-[#F0D080] rounded-xl p-5 mb-10">
          <p className="text-[#92400E]" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}>
            At Sambalpuri Handloom Vilas, your privacy is important to us. This policy explains what information we collect, how we use it, and the choices you have regarding your data.
          </p>
        </div>

        <Section title="1. Information We Collect">
          <p>We collect information you provide directly, including:</p>
          <ul className="list-none space-y-2 mt-2">
            {["Name, email address, phone number, and delivery address when you place an order.", "Payment information (processed securely through our payment partners — we never store card details).", "Account credentials if you choose to create an account.", "Communications you send us via email or contact forms."].map((item) => (
              <li key={item} className="flex items-start gap-2"><span className="text-[#C4922A] mt-1 shrink-0">✦</span> {item}</li>
            ))}
          </ul>
          <p className="mt-3">We also automatically collect certain technical data including IP address, browser type, device information, and pages visited through cookies and similar technologies.</p>
        </Section>

        <Section title="2. How We Use Your Information">
          <p>We use your information to:</p>
          <ul className="list-none space-y-2 mt-2">
            {["Process and fulfil your orders, including shipping and delivery notifications.", "Send order confirmations, invoices, and customer support communications.", "Improve our website, personalise your shopping experience, and analyse usage trends.", "Send promotional emails about new arrivals and offers (only with your consent — you may opt out at any time).", "Comply with legal obligations and prevent fraudulent transactions."].map((item) => (
              <li key={item} className="flex items-start gap-2"><span className="text-[#C4922A] mt-1 shrink-0">✦</span> {item}</li>
            ))}
          </ul>
        </Section>

        <Section title="3. Sharing Your Information">
          <p>We do not sell, trade, or rent your personal information to third parties. We may share your data with:</p>
          <ul className="list-none space-y-2 mt-2">
            {["Shipping and logistics partners (e.g., India Post, DTDC, Delhivery) solely to fulfil your order.", "Payment gateways (e.g., Razorpay, PayU) for secure transaction processing.", "Analytics providers (e.g., Google Analytics) under strict data agreements.", "Legal authorities when required by law or court order."].map((item) => (
              <li key={item} className="flex items-start gap-2"><span className="text-[#C4922A] mt-1 shrink-0">✦</span> {item}</li>
            ))}
          </ul>
        </Section>

        <Section title="4. Cookies">
          <p>Our website uses cookies to enhance your browsing experience. These include:</p>
          <ul className="list-none space-y-2 mt-2">
            {["Essential cookies required for the site to function (e.g., your shopping cart).", "Analytics cookies to understand how visitors use our site.", "Marketing cookies for personalised advertising (only with your consent)."].map((item) => (
              <li key={item} className="flex items-start gap-2"><span className="text-[#C4922A] mt-1 shrink-0">✦</span> {item}</li>
            ))}
          </ul>
          <p className="mt-3">You can control cookies through your browser settings. Disabling certain cookies may affect site functionality.</p>
        </Section>

        <Section title="5. Data Security">
          <p>We implement industry-standard security measures including SSL encryption, secure payment gateways, and restricted access to personal data. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.</p>
        </Section>

        <Section title="6. Data Retention">
          <p>We retain your personal data for as long as necessary to fulfil the purposes described in this policy, typically for 3 years after your last transaction, unless a longer retention period is required by law.</p>
        </Section>

        <Section title="7. Your Rights">
          <p>Under applicable data protection laws, you have the right to:</p>
          <ul className="list-none space-y-2 mt-2">
            {["Access the personal data we hold about you.", "Request correction of inaccurate or incomplete data.", "Request deletion of your personal data (subject to legal obligations).", "Opt out of marketing communications at any time.", "Lodge a complaint with the relevant data protection authority."].map((item) => (
              <li key={item} className="flex items-start gap-2"><span className="text-[#C4922A] mt-1 shrink-0">✦</span> {item}</li>
            ))}
          </ul>
          <p className="mt-3">To exercise any of these rights, please contact us at <span className="text-[#8B1A1A]">privacy@sambalpurivilas.com</span>.</p>
        </Section>

        <Section title="8. Children's Privacy">
          <p>Our services are not directed to individuals under the age of 18. We do not knowingly collect personal data from children. If you believe a child has provided us with personal information, please contact us immediately.</p>
        </Section>

        <Section title="9. Changes to This Policy">
          <p>We may update this Privacy Policy from time to time. We will notify you of significant changes by email or by placing a prominent notice on our website. Your continued use of our services after changes are made constitutes acceptance of the updated policy.</p>
        </Section>

        <Section title="10. Contact Us">
          <p>For any privacy-related questions or concerns, please contact:</p>
          <div className="mt-3 bg-[#F5EDE0] rounded-xl p-4 border border-[#E8D5C0]">
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem" }}><strong>Sambalpuri Handloom Vilas</strong></p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>Sambalpur, Odisha 768001, India</p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>Email: privacy@sambalpurivilas.com</p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>Phone: +91 98765 43210</p>
          </div>
        </Section>
      </div>
    </div>
  );
}
