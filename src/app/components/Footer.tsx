import { useNavigate } from "react-router";
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  const navigate = useNavigate();
  return (
      <footer className="bg-[#1A0A0A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-2">
              <div className="mb-4"><span className="text-[#C4922A]" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700 }}>Sambalpuri Handloom Vilas</span></div>
              <p className="text-white/60 leading-relaxed mb-6 max-w-sm" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem" }}>Bringing the authentic weaves of Odisha to the world. Each piece is a testament to centuries of artisanal heritage and the spirit of the Sambalpuri weavers.</p>
              <div className="flex gap-4">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <div key={i} className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:border-[#C4922A] hover:text-[#C4922A] transition-colors cursor-pointer"><Icon size={15} /></div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-[#C4922A] uppercase tracking-widest mb-4" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", letterSpacing: "0.15em" }}>Quick Links</h4>
              <ul className="space-y-2">
                {[["Home", "/"], ["Shop All", "/shop"], ["New Arrivals", "/shop"], ["About Us", "/about"]].map(([label, path]) => (
                  <li key={label}><button onClick={() => navigate(path)} className="text-white/60 hover:text-[#C4922A] transition-colors" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.85rem" }}>{label}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[#C4922A] uppercase tracking-widest mb-4" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", letterSpacing: "0.15em" }}>Contact Us</h4>
              <div className="space-y-3">
                {[{ icon: MapPin, text: "Sambalpur, Odisha 768001, India" }, { icon: Phone, text: "+91 98765 43210" }, { icon: Mail, text: "hello@sambalpurivilas.com" }].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-3"><Icon size={14} className="text-[#C4922A] mt-0.5 shrink-0" /><span className="text-white/60" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.8rem", lineHeight: 1.5 }}>{text}</span></div>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem" }}>© 2026 Sambalpuri Handloom Vilas. All rights reserved.</p>
            <div className="flex items-center gap-5 flex-wrap justify-center">
              {[["About", "/about"], ["Privacy Policy", "/privacy"], ["Terms of Use", "/terms"], ["Returns & Refunds", "/returns"]].map(([label, path]) => (
                <button key={label} onClick={() => navigate(path)} className="text-white/40 hover:text-[#C4922A] transition-colors" style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.72rem" }}>{label}</button>
              ))}
            </div>
          </div>
        </div>
      </footer>
  );
}
