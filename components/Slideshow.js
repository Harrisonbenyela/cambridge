"use client";

import { useEffect, useState } from "react";

export default function Slideshow({ items = [], lang = "en" }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (items.length < 2) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 5500);
    return () => clearInterval(id);
  }, [items.length]);

  if (!items.length) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-forest to-navy flex items-center justify-center text-cream/70 text-sm">
        Photos and videos from the admin panel will appear here.
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-navy">
      {items.map((item, i) => {
        const caption = lang === "fr" ? item.caption_fr : item.caption_en;
        return (
          <div
            key={item._id || i}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              i === index ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            {item.type === "video" ? (
              <video
                src={item.url}
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.url}
                alt={caption || "Cambridge Bilingual Nursery and Primary School"}
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
            {caption && (
              <div className="absolute bottom-4 left-4 right-4 text-cream text-sm sm:text-base font-medium drop-shadow">
                {caption}
              </div>
            )}
          </div>
        );
      })}

      {items.length > 1 && (
        <div className="absolute bottom-2 right-4 flex gap-1.5">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-6 bg-gold" : "w-1.5 bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
