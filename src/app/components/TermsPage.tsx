import { useNavigate } from "react-router";
import { FileText, ChevronRight } from "lucide-react";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-10">
    <h2 className="text-[#8B1A1A] mb-4 pb-3 border-b border-[#E8D5C0]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem", fontWeight: 700 }}>{title}</h2>
    <div className="text-[#4A3728] leading-relaxed space-y-3" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}>{children}</div>
  </div>
);

export function TermsPage() {
  const navigate = useNavigate();
  return (
    <div className="bg-[#FAF7F2] min-h-screen" style={{ paddingTop: "80px" }}>
      {/* Header */}
      <div className="bg-[#F5EDE0] border-b border-[#E8D5C0] py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[#9E7E6A] mb-4" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem" }}>
            <button onClick={() => navigate("/")} className="hover:text-[#8B1A1A] transition-colors">Home</button>
            <ChevronRight size={12} />
            <span className="text-[#2D1B0E]">Terms of Use</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#8B1A1A] rounded-full flex items-center justify-center shrink-0">
              <FileText size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-[#2D1B0E]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700 }}>Terms of Use</h1>
              <p className="text-[#9E7E6A]" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.82rem" }}>Last updated: June 25, 2026</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-[#FFF9EC] border border-[#F0D080] rounded-xl p-5 mb-10">
          <p className="text-[#92400E]" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}>
            Please read these Terms of Use carefully before using the Sambalpuri Handloom Vilas website. By accessing or using our services, you agree to be bound by these terms.
          </p>
        </div>

        <Section title="1. Acceptance of Terms">
          <p>By accessing and using the Sambalpuri Handloom Vilas website and services ("Services"), you accept and agree to be bound by these Terms of Use and our Privacy Policy. If you do not agree to these terms, please do not use our Services.</p>
          <p>We reserve the right to update these terms at any time. Continued use of the Services after changes constitutes acceptance of the revised terms.</p>
        </Section>

        <Section title="2. Use of the Website">
          <p>You agree to use our website only for lawful purposes and in a manner that does not infringe upon the rights of others. You must not:</p>
          <ul className="list-none space-y-2 mt-2">
            {["Use the site in any way that violates applicable local, national, or international laws or regulations.", "Transmit any unsolicited or unauthorised advertising or promotional material.", "Attempt to gain unauthorised access to any part of our website or its connected systems.", "Reproduce, duplicate, copy, or resell any part of our website in contravention of these Terms.", "Use automated tools (bots, scrapers) to access or collect data from the site without permission."].map((item) => (
              <li key={item} className="flex items-start gap-2"><span className="text-[#C4922A] mt-1 shrink-0">✦</span> {item}</li>
            ))}
          </ul>
        </Section>

        <Section title="3. Accounts & Registration">
          <p>When you create an account, you are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorised use of your account.</p>
          <p>We reserve the right to terminate accounts, refuse service, or cancel orders at our sole discretion if we believe terms have been violated.</p>
        </Section>

        <Section title="4. Products & Pricing">
          <p>All products listed on our website are subject to availability. We reserve the right to discontinue any product at any time.</p>
          <p>Prices are displayed in Indian Rupees (INR) and are inclusive of applicable taxes unless stated otherwise. We reserve the right to change prices at any time without prior notice. Prices at the time of order placement are honoured.</p>
          <p>Product images are representative of the handloom item but, due to the nature of handcrafted textiles, minor variations in colour, weave, and motif placement are inherent to authentic Sambalpuri products and are not considered defects.</p>
        </Section>

        <Section title="5. Ordering & Payment">
          <p>By placing an order, you confirm that you are authorised to use the chosen payment method. All transactions are processed through secure third-party payment gateways. We do not store payment card details.</p>
          <p>We reserve the right to cancel orders in cases of pricing errors, stock unavailability, or suspected fraudulent activity. You will be notified and fully refunded in such cases.</p>
        </Section>

        <Section title="6. Intellectual Property">
          <p>All content on this website — including text, images, graphics, logos, product photographs, and the design of the website — is the exclusive property of Sambalpuri Handloom Vilas or is used with permission, and is protected by Indian and international copyright laws.</p>
          <p>You may not reproduce, distribute, or create derivative works from any content on this site without our express written permission.</p>
        </Section>

        <Section title="7. Disclaimer of Warranties">
          <p>Our website and services are provided on an "as is" and "as available" basis without any warranties of any kind, either express or implied. We do not warrant that the website will be uninterrupted, error-free, or free from viruses or other harmful components.</p>
        </Section>

        <Section title="8. Limitation of Liability">
          <p>To the fullest extent permitted by applicable law, Sambalpuri Handloom Vilas shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of, or inability to use, our services.</p>
          <p>Our total liability for any claim arising from use of our services shall not exceed the amount paid by you for the specific transaction giving rise to the claim.</p>
        </Section>

        <Section title="9. Governing Law">
          <p>These Terms of Use are governed by and construed in accordance with the laws of India. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts located in Sambalpur, Odisha, India.</p>
        </Section>

        <Section title="10. Contact">
          <p>For questions regarding these Terms, please contact us:</p>
          <div className="mt-3 bg-[#F5EDE0] rounded-xl p-4 border border-[#E8D5C0]">
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.9rem" }}><strong>Sambalpuri Handloom Vilas</strong></p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>Sambalpur, Odisha 768001, India</p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>Email: legal@sambalpurivilas.com</p>
          </div>
        </Section>
      </div>
    </div>
  );
}
