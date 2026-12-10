import { useState } from "react";
import { MessageCircle, Send, X, ChevronRight } from "lucide-react";

const WHATSAPP_NUMBER = "919667354466";
const quickTopics = [
  "Drone Manufacturing Enquiry",
  "Drone Training Enquiry",
  "Drone as a Service (DaaS)",
  "UAV / Custom Engineering",
  "General Enquiry",
];

function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const openWhatsApp = (text: string) => {
    const cleanText = text.trim();
    if (!cleanText) return;
    window.open(whatsappUrl(cleanText), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="pointer-events-none fixed bottom-3 right-3 z-[100] flex max-w-[calc(100vw-1.5rem)] flex-col items-end gap-2 sm:bottom-5 sm:right-5 sm:gap-3">
      {isOpen && (
        <section
          aria-label="WhatsApp chat with AeroDrone Robotics"
          className="pointer-events-auto flex max-h-[min(68dvh,520px)] w-[min(calc(100vw-1.5rem),340px)] flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xl sm:max-h-[min(72dvh,560px)] sm:w-[min(calc(100vw-2.5rem),360px)]"
        >
          <div className="flex shrink-0 items-center justify-between bg-[#075E54] px-3 py-3 text-white sm:px-4 sm:py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold">AeroDrone Robotics</p>
                <p className="mt-0.5 text-xs text-white/75">Chat with our team on WhatsApp</p>
              </div>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Close WhatsApp chat" className="rounded-full p-1.5 transition hover:bg-white/15">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="min-h-0 overflow-y-auto overscroll-contain bg-[#f5f2eb] p-3 sm:p-4">
            <div className="max-w-[92%] rounded-xl rounded-tl-sm bg-white p-3 shadow-sm">
              <p className="text-sm font-semibold text-[#17201d]">Hello! 👋 Welcome to AeroDrone Robotics.</p>
              <p className="mt-1.5 text-sm leading-5 text-black/65">How can we help you today? Choose an enquiry below or type your message.</p>
            </div>
            <div className="mt-3 space-y-1.5 sm:mt-4 sm:space-y-2">
              {quickTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => openWhatsApp(`Hello AeroDrone Robotics, I have an enquiry regarding ${topic}. Please share more details.`)}
                  className="flex min-h-10 w-full items-center justify-between gap-2 rounded-lg border border-black/10 bg-white px-3 py-2.5 text-left text-xs font-medium leading-4 text-[#202824] transition hover:border-[#25D366] hover:bg-[#f4fff7] sm:py-3 sm:text-sm"
                >
                  {topic}<ChevronRight className="h-4 w-4 shrink-0 text-[#128C7E]" />
                </button>
              ))}
            </div>
            <form
              className="mt-3 flex items-center gap-2 rounded-full border border-black/10 bg-white p-1 pl-3 sm:p-1.5 sm:pl-3"
              onSubmit={(event) => {
                event.preventDefault();
                openWhatsApp(message);
              }}
            >
              <input
                aria-label="Write your WhatsApp message"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Write a message…"
                className="min-w-0 flex-1 bg-transparent py-2 text-xs text-[#17201d] outline-none placeholder:text-black/40 sm:text-sm"
              />
              <button type="submit" disabled={!message.trim()} aria-label="Send message on WhatsApp" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:bg-[#1ebe5b] disabled:cursor-not-allowed disabled:opacity-40">
                <Send className="h-4 w-4" />
              </button>
            </form>
            <p className="mt-2 text-center text-[10px] text-black/45">You’ll continue the conversation in WhatsApp.</p>
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close WhatsApp chat" : "Chat with us on WhatsApp"}
        aria-expanded={isOpen}
        className="pointer-events-auto group flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-[#25D366] p-0 text-sm font-bold text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#1ebe5b] focus:outline-none focus:ring-4 focus:ring-[#25D366]/30 sm:h-auto sm:w-auto sm:px-4 sm:py-3 sm:shadow-xl"
      >
        {isOpen ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        <span className="hidden sm:inline">{isOpen ? "Close" : "Chat on WhatsApp"}</span>
      </button>
    </div>
  );
}
