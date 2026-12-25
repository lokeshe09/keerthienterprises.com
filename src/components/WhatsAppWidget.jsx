import { useState, useEffect } from "react";

const WHATSAPP_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z";

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const phoneNumber = "916309832224"; // Keerthi Enterprises WhatsApp number
  const defaultMessage = "Hello Keerthi Enterprises, I'd like some help with insurance.";

  // Nudge bubble: hidden for 7s, shows for 4.5s, then waits 14s before repeating.
  useEffect(() => {
    let timeoutId;
    const startCycle = () => {
      timeoutId = setTimeout(() => {
        setShowPopup(true);
        timeoutId = setTimeout(() => {
          setShowPopup(false);
          timeoutId = setTimeout(startCycle, 14000);
        }, 4500);
      }, 7000);
    };
    startCycle();
    return () => clearTimeout(timeoutId);
  }, []);

  // Escape closes the chat panel.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const handleStartChat = () => {
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const bubbleVisible = showPopup && !isOpen;

  return (
    <>
      {/* Nudge bubble */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        tabIndex={bubbleVisible ? 0 : -1}
        aria-hidden={!bubbleVisible}
        className={`fixed bottom-[100px] right-6 z-50 text-left max-w-[280px] transition-all duration-500 ease-out ${
          bubbleVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95 pointer-events-none"
        }`}
      >
        <div className="glass-ink rounded-2xl p-4 text-white flex items-center gap-3">
          <div className="relative shrink-0">
            <div className="w-10 h-10 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center text-gold-light text-sm font-semibold">
              KE
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 block h-3 w-3 rounded-full bg-[#25D366] ring-2 ring-navy">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1">
              <span className="text-xs font-semibold text-gold-light">Keerthi Enterprises</span>
              <span className="text-[10px] font-medium text-white/40">Just now</span>
            </div>
            <p className="text-[13px] text-white/85 font-medium leading-snug mt-1">
              Questions about cover or a claim? Chat with an advisor.
            </p>
          </div>
        </div>
      </button>

      {/* Floating WhatsApp button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20BA5C] rounded-full shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] ring-1 ring-white/20 flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95"
        aria-label={isOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
        aria-expanded={isOpen}
        aria-controls="whatsapp-panel"
      >
        {isOpen ? (
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <span className="relative">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d={WHATSAPP_PATH} />
            </svg>
            {showPopup && (
              <span className="absolute -top-1.5 -right-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-gold text-[9px] font-black text-ink shadow-lg border-2 border-[#25D366]" aria-hidden="true">
                1
              </span>
            )}
          </span>
        )}
      </button>

      {/* Chat panel */}
      {isOpen && (
        <div
          id="whatsapp-panel"
          role="dialog"
          aria-label="WhatsApp chat with Keerthi Enterprises"
          className="fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] max-w-xs glass-ink rounded-[24px] overflow-hidden animate-slideUp text-white"
        >
          <div className="p-5 flex items-center gap-4 border-b border-white/10">
            <div className="w-12 h-12 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center flex-shrink-0">
              <span className="text-gold-light text-base font-semibold">KE</span>
            </div>
            <div className="flex-grow">
              <h3 className="text-white text-lg font-semibold tracking-[-0.02em] leading-none">Keerthi Enterprises</h3>
              <p className="text-[#25D366] text-xs font-medium mt-1">Advisors available Mon – Sat</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-white/40 hover:text-white transition-colors"
              aria-label="Close chat"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="p-5 max-h-[60vh] overflow-y-auto">
            <div className="bg-white/[0.07] border border-white/10 rounded-2xl rounded-tl-md p-4 max-w-[90%]">
              <p className="text-xs font-semibold text-gold-light mb-1.5">Hello</p>
              <p className="text-white/80 text-[13px] leading-relaxed">
                Need a quote, a renewal or help with a claim? Send us a message and an advisor will reply on WhatsApp.
              </p>
              <p className="text-white/35 text-[10px] font-medium mt-2 text-right">
                {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>

          <div className="p-5 pt-0">
            <button
              type="button"
              onClick={handleStartChat}
              className="w-full bg-[#25D366] hover:bg-[#20BA5C] text-white font-bold text-sm py-3.5 rounded-full flex items-center justify-center gap-3 transition-colors"
            >
              Continue on WhatsApp
            </button>
          </div>
        </div>
      )}
    </>
  );
}
