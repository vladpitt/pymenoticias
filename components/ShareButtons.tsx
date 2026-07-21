"use client";

export default function ShareButtons({ title }: { title: string }) {
  const share = (network: "whatsapp" | "linkedin" | "twitter") => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = encodeURIComponent(title);
    const links = {
      whatsapp: `https://wa.me/?text=${text}%20${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(url)}`,
    };
    window.open(links[network], "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={() => share("whatsapp")}
        className="bg-[#25D366] text-white label-caps px-4 py-2 hover:opacity-90 transition-opacity"
      >
        WhatsApp
      </button>
      <button
        onClick={() => share("linkedin")}
        className="bg-[#0A66C2] text-white label-caps px-4 py-2 hover:opacity-90 transition-opacity"
      >
        LinkedIn
      </button>
      <button
        onClick={() => share("twitter")}
        className="bg-ink-black text-white label-caps px-4 py-2 hover:opacity-90 transition-opacity"
      >
        Twitter
      </button>
    </div>
  );
}
