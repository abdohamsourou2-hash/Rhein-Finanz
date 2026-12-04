import { PhoneCall } from 'lucide-react';

export default function MobileQuickBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-4 py-2.5">
      <div className="max-w-md mx-auto">
        <a
          href="#kontakt"
          className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#c4a323] hover:bg-[#b3921b] active:bg-[#a68616] text-[#1E2229] font-bold text-base shadow-sm transition-colors"
        >
          <PhoneCall className="w-5 h-5 shrink-0" />
          <span>Rückruf anfordern</span>
        </a>
      </div>
    </div>
  );
}
