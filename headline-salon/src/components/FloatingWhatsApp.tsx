import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/constants";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface FloatingWhatsAppProps {
  onOpenBooking?: () => void;
}

export function FloatingWhatsApp({ onOpenBooking }: FloatingWhatsAppProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4 items-center">
      <button
        onClick={onOpenBooking}
        className="px-6 py-3 bg-[#D4AF37] text-black font-semibold rounded-full shadow-lg hover:scale-105 transition-transform duration-300 uppercase tracking-wider text-sm hidden sm:block"
      >
        Book Now
      </button>

      <Tooltip>
        <TooltipTrigger asChild>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:scale-110 transition-transform duration-300 whatsapp-pulse"
            aria-label="Chat with us on WhatsApp"
          >
            <MessageCircle className="w-7 h-7" />
          </a>
        </TooltipTrigger>
        <TooltipContent side="left" className="bg-white text-gray-900 border-gray-100 shadow-sm mr-2">
          <p className="font-sans text-sm font-medium">Chat with us on WhatsApp</p>
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
