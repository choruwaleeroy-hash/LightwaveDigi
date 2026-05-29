import { MessageCircle } from 'lucide-react';

export function FloatingButtons() {
  return (
    <a href="https://wa.me/263783039411?text=Hi%20Lightwave%2C%20I%27d%20like%20to%20learn%20about%20AI%20visibility%20for%20my%20business." target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 sm:bottom-8 right-4 sm:right-8 z-40 group">
      <div className="relative">
        <span className="hidden sm:block absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" aria-hidden="true" />
        <span className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-[#25D366]/20 group-hover:scale-110 transition-transform">
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={2.2} fill="white" />
        </span>
      </div>
      <span className="hidden sm:block absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1.5 rounded-md bg-[#1E293B] border border-white/10 text-xs text-[#CBD5E1] shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">WhatsApp · +263 78 303 9411</span>
    </a>
  );
}
