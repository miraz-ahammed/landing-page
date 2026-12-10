import { MessageCircle } from "lucide-react";
import { site } from "@/lib/data";

export default function WhatsAppFloat() {
  const message = encodeURIComponent("Hello, I want to know more about your services.");

  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
    >
      <MessageCircle size={26} />
    </a>
  );
}