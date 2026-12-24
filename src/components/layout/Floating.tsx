import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type SetStateAction,
} from "react";

import { Bars } from "@/components/brand/Bars";
import { whatsappUrl } from "@/config/site";
import { useContent, useLocale, useSitePath, type Locale } from "@/i18n";
import type { ChatMessage } from "@/lib/chatbot";
import { cn } from "@/lib/utils";

import { useUi } from "./ui-state";

const ChatPanel = lazy(() => import("@/components/chat/ChatPanel"));

function useWhatsappMessage() {
  const path = useSitePath();
  const { whatsapp } = useContent().t;
  return whatsapp.byPage.find(([prefix]) => path.startsWith(prefix))?.[1] ?? whatsapp.default;
}

/** The three columns of the home page keep the first screen to themselves. */
function useAtOpening() {
  const home = useSitePath() === "/";
  const [top, setTop] = useState(true);
  useEffect(() => {
    const update = () => setTop(window.scrollY < window.innerHeight * 0.45);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return home && top;
}

export function Floating() {
  const { menuOpen, chatOpen, setChatOpen, guards } = useUi();
  const locale = useLocale();
  const { t } = useContent();
  // One conversation per language, so that an exchange never mixes the two.
  const [conversations, setConversations] = useState<Record<Locale, ChatMessage[]>>({
    fr: [],
    en: [],
  });
  const setMessages = useCallback(
    (update: SetStateAction<ChatMessage[]>) =>
      setConversations((all) => ({
        ...all,
        [locale]: typeof update === "function" ? update(all[locale]) : update,
      })),
    [locale],
  );
  const opener = useRef<HTMLButtonElement>(null);
  const message = useWhatsappMessage();
  const onJobPage = /^\/offres\/.+/.test(useSitePath());
  const atOpening = useAtOpening();
  const hidden = menuOpen || chatOpen || atOpening;

  return (
    <>
      <div
        className={cn(
          "floating fixed right-4 z-30 flex flex-col gap-2.5 transition-opacity duration-200 md:bottom-6 md:right-6",
          onJobPage ? "bottom-24" : "bottom-4",
          hidden && "invisible opacity-0",
          guards > 0 && "max-md:invisible max-md:opacity-0",
        )}
      >
        <a
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="grid size-12 place-items-center self-center rounded-full border border-mist bg-white text-night shadow-[0_4px_18px_rgb(11_27_51/0.14)] transition-colors hover:bg-night hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.3 14.98l-.3-.18-3.06.88.9-2.98-.2-.31A8.1 8.1 0 0 1 12.04 3.8ZM8.6 7.3c-.2 0-.5.07-.77.36-.26.29-1 .98-1 2.38 0 1.4 1.03 2.76 1.17 2.95.14.19 1.99 3.17 4.9 4.32 2.42.95 2.91.76 3.44.71.52-.05 1.69-.69 1.93-1.36.24-.66.24-1.23.17-1.35-.07-.12-.26-.19-.55-.33-.29-.14-1.69-.83-1.95-.93-.26-.1-.45-.14-.64.15-.19.28-.74.92-.9 1.11-.17.19-.33.21-.62.07-.29-.14-1.2-.44-2.3-1.41a8.6 8.6 0 0 1-1.58-1.97c-.17-.28-.02-.44.12-.58.13-.13.29-.33.43-.5.14-.17.19-.29.28-.48.1-.19.05-.36-.02-.5-.07-.14-.63-1.55-.88-2.12-.23-.54-.46-.5-.64-.51L8.6 7.3Z" />
          </svg>
          <span className="sr-only">
            {t.whatsapp.label} {t.common.newTab}
          </span>
        </a>
        <button
          ref={opener}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={chatOpen}
          onClick={() => setChatOpen(true)}
          className="on-dark group grid size-14 cursor-pointer place-items-center rounded-full bg-night text-white shadow-[0_6px_24px_rgb(11_27_51/0.3)] ring-1 ring-white/20 transition-colors hover:bg-deep"
        >
          <Bars className="size-7 transition-transform duration-300 group-hover:-translate-y-0.5" />
          <span className="sr-only">{t.chat.open}</span>
        </button>
      </div>
      {chatOpen && (
        <Suspense fallback={null}>
          <ChatPanel
            key={locale}
            messages={conversations[locale]}
            setMessages={setMessages}
            onClose={() => {
              setChatOpen(false);
              requestAnimationFrame(() => opener.current?.focus());
            }}
          />
        </Suspense>
      )}
    </>
  );
}
