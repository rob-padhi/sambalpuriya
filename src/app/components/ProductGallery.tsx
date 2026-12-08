import { useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

type GalleryView = { src: string; label: string; position: string; zoom: number };

// Detail crops used to fill the gallery when a product has fewer than 4 real photos
const DETAIL_CROPS: Omit<GalleryView, "src">[] = [
  { label: "Body weave", position: "45% 45%", zoom: 1.9 },
  { label: "Border", position: "30% 85%", zoom: 2.2 },
  { label: "Pallu detail", position: "75% 80%", zoom: 2 },
];

function buildViews(images: string[], name: string): GalleryView[] {
  const photos = images.map((src, i) => ({ src, label: i === 0 ? "Full drape" : `${name} view ${i + 1}`, position: "50% 20%", zoom: 1 }));
  const fill = DETAIL_CROPS.slice(0, Math.max(0, 4 - photos.length)).map((c) => ({ ...c, src: images[0] }));
  return [...photos, ...fill];
}

function ViewImage({ view, alt, className = "" }: { view: GalleryView; alt: string; className?: string }) {
  return (
    <ImageWithFallback src={view.src} alt={alt}
      className={`w-full h-full object-cover ${className}`}
      style={{ objectPosition: view.position, transform: `scale(${view.zoom})`, transformOrigin: view.position }} />
  );
}

export function ProductGallery({ images, name, overlay }: { images: string[]; name: string; overlay?: ReactNode }) {
  const views = buildViews(images, name);
  const [active, setActive] = useState(0);

  useEffect(() => setActive(0), [name]);

  const go = (dir: number) => setActive((i) => (i + dir + views.length) % views.length);
  const current = views[active] ?? views[0];

  return (
    <div className="space-y-3">
      <div className="relative rounded-2xl overflow-hidden bg-white border border-[#E8D5C0] group" style={{ aspectRatio: "3/4" }}>
        <div key={active} className="absolute inset-0 overflow-hidden animate-in fade-in duration-300">
          <ViewImage view={current} alt={`${name} — ${current.label}`} />
        </div>
        {overlay}
        {views.length > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#2D1B0E] shadow flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-[#8B1A1A] transition-opacity">
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => go(1)} aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#2D1B0E] shadow flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-[#8B1A1A] transition-opacity">
              <ChevronRight size={18} />
            </button>
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#2D1B0E]/70 text-white px-3 py-1 rounded-full backdrop-blur-sm"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", letterSpacing: "0.08em" }}>
              {current.label} · {active + 1}/{views.length}
            </span>
          </>
        )}
      </div>

      {views.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {views.map((view, i) => (
            <button key={i} onClick={() => setActive(i)} aria-label={`Show ${view.label}`} aria-current={i === active}
              className={`relative rounded-xl overflow-hidden bg-white border-2 transition-all ${i === active ? "border-[#8B1A1A] shadow-md" : "border-[#E8D5C0] opacity-70 hover:opacity-100 hover:border-[#C4922A]"}`}
              style={{ aspectRatio: "3/4" }}>
              <ViewImage view={view} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
