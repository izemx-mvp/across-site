import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, ArrowUp, RotateCcw, X } from "lucide-react";
import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";

import { Bars } from "@/components/brand/Bars";
import { AppLink, isExternal } from "@/components/common/AppLink";
import { jobPlace } from "@/data/jobs";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/use-client";
import { useContent } from "@/i18n";
import { assistantIn, type ChatMessage, type ChatReply } from "@/lib/chatbot";
import { cn } from "@/lib/utils";

const row =
  "flex min-h-11 w-full items-center justify-between gap-3 border-b border-mist py-2.5 text-left font-medium hover:bg-tint";

export default function ChatPanel({
  messages,
  setMessages,
  onClose,
}: {
  messages: ChatMessage[];
  setMessages: Dispatch<SetStateAction<ChatMessage[]>>;
  onClose: () => void;
}) {
  const { locale, t } = useContent();
  const { answer, nodeReply, openingReply } = assistantIn[locale];
  const mobile = useMediaQuery("(max-width: 767.98px)");
  const reduced = usePrefersReducedMotion();
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const add = (from: ChatMessage["from"], reply: ChatReply) =>
    setMessages((list) => [...list, { ...reply, from, id: (list.at(-1)?.id ?? 0) + 1 }]);

  useEffect(() => {
    setMessages((list) => (list.length ? list : [{ ...openingReply(), from: "assistant", id: 1 }]));
    return () => clearTimeout(timer.current);
  }, [setMessages, openingReply]);

  // Keep the newest message in view.
  useEffect(() => {
    const box = log.current;
    const last = box?.querySelector<HTMLElement>("[data-message]:last-of-type");
    if (!box || !last) return;
    const tall = last.offsetHeight > box.clientHeight - 80;
    box.scrollTop = tall ? last.offsetTop - 56 : box.scrollHeight;
  }, [messages, typing]);

  // The on-screen keyboard shrinks the visual viewport only: follow it.
  useEffect(() => {
    const viewport = window.visualViewport;
    const node = panel.current;
    if (!mobile || !viewport || !node) return;
    const fit = () => {
      node.style.height = `${viewport.height - 12}px`;
      node.style.top = `${viewport.offsetTop + 12}px`;
    };
    fit();
    viewport.addEventListener("resize", fit);
    viewport.addEventListener("scroll", fit);
    return () => {
      viewport.removeEventListener("resize", fit);
      viewport.removeEventListener("scroll", fit);
      node.style.height = "";
      node.style.top = "";
    };
  }, [mobile]);

  const respond = (question: string, reply: ChatReply) => {
    clearTimeout(timer.current);
    add("visitor", { text: question });
    if (reduced) {
      add("assistant", reply);
      return;
    }
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      add("assistant", reply);
    }, 480);
  };

  const restart = () => {
    clearTimeout(timer.current);
    setTyping(false);
    setDraft("");
    setMessages([{ ...openingReply(), from: "assistant", id: 1 }]);
    input.current?.focus();
  };

  const lastId = messages.at(-1)?.id;

  return (
    <Dialog.Root open modal={mobile} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        {mobile && <Dialog.Overlay className="fixed inset-0 z-50 bg-night/60" />}
        <Dialog.Content
          ref={panel}
          aria-describedby={undefined}
          onInteractOutside={(event) => event.preventDefault()}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            // On touch screens, focusing the field would open the keyboard over the answers.
            (mobile ? panel : input).current?.focus();
          }}
          onCloseAutoFocus={(event) => event.preventDefault()}
          className={cn(
            "fixed z-50 flex flex-col overflow-hidden bg-white text-night outline-none duration-200 animate-in slide-in-from-bottom-6",
            mobile
              ? "inset-x-0 top-3 h-[calc(100dvh-0.75rem)] rounded-t-lg"
              : "bottom-6 right-6 h-[min(40rem,calc(100dvh-7rem))] w-[25rem] rounded-lg border border-mist shadow-[0_24px_70px_rgb(11_27_51/0.28)]",
          )}
        >
          <div className="on-dark flex shrink-0 items-center gap-1 bg-night py-3 pl-5 pr-3 text-white">
            <Bars className="mr-2.5 size-7" />
            <div className="mr-auto min-w-0 leading-tight">
              <Dialog.Title className="truncate font-serif text-base sm:text-lg">
                {t.chat.title}
              </Dialog.Title>
              <p className="truncate text-sm text-mist">{t.chat.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={restart}
              title={t.chat.restart}
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-mist hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="size-[1.15rem]" aria-hidden="true" />
              <span className="sr-only">{t.chat.restartLong}</span>
            </button>
            <Dialog.Close
              title={t.common.close}
              className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-white/10"
            >
              <X className="size-6" aria-hidden="true" />
              <span className="sr-only">{t.chat.closeLong}</span>
            </Dialog.Close>
          </div>

          <div
            ref={log}
            role="log"
            aria-live="polite"
            aria-label={t.chat.log}
            tabIndex={0}
            className="relative flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-6 -outline-offset-4"
          >
            {messages.map((message) =>
              message.from === "visitor" ? (
                <p
                  key={message.id}
                  data-message
                  className="ml-auto w-fit max-w-[85%] border-r-[5px] border-brand pr-3 text-right font-semibold [overflow-wrap:anywhere]"
                >
                  <span className="sr-only">{t.chat.you} </span>
                  {message.text}
                </p>
              ) : (
                <div key={message.id} data-message>
                  <p className="whitespace-pre-line [overflow-wrap:anywhere]">
                    <span className="sr-only">{t.chat.assistant} </span>
                    {message.text}
                  </p>
                  <Attachments
                    message={message}
                    active={message.id === lastId && !typing}
                    onChoice={(label, node) => respond(label, nodeReply(node))}
                    onNavigate={mobile ? onClose : undefined}
                  />
                </div>
              ),
            )}
            {typing && (
              <div data-message>
                <span className="sr-only">{t.chat.typing}</span>
                <span aria-hidden="true" className="typing flex h-5 items-end gap-1 text-brand">
                  <span className="h-3 w-1.5 rounded-full bg-current opacity-40" />
                  <span className="h-4 w-1.5 rounded-full bg-current opacity-70" />
                  <span className="h-5 w-1.5 rounded-full bg-current" />
                </span>
              </div>
            )}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              const question = draft.trim();
              if (!question) return;
              setDraft("");
              respond(question, answer(question));
            }}
            className="flex shrink-0 items-center gap-2 border-t border-mist bg-white p-3"
          >
            <label htmlFor="chat-question" className="sr-only">
              {t.chat.question}
            </label>
            <input
              id="chat-question"
              ref={input}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={200}
              autoComplete="off"
              enterKeyHint="send"
              placeholder={t.chat.placeholder}
              className="h-12 min-w-0 flex-1 rounded-md border border-input px-3.5 text-base placeholder:text-muted-foreground focus:border-night focus:outline-3 focus:outline-offset-0 focus:outline-brand/50"
            />
            <button
              type="submit"
              className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-md bg-night text-white hover:bg-deep"
            >
              <ArrowUp className="size-5" aria-hidden="true" />
              <span className="sr-only">{t.chat.send}</span>
            </button>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Attachments({
  message,
  active,
  onChoice,
  onNavigate,
}: {
  message: ChatMessage;
  active: boolean;
  onChoice: (label: string, node: string) => void;
  onNavigate: (() => void) | undefined;
}) {
  const { t } = useContent();
  const entries = [
    ...(message.jobs ?? []).map((job) => ({
      href: `/offres/${job.slug}`,
      label: job.title,
      detail: `${jobPlace(job)}, ${job.labels.contrat}`,
    })),
    ...(message.articles ?? []).map((article) => ({
      href: `/blog/${article.slug}`,
      label: article.title,
      detail: article.type === "guide" ? t.chat.guide : t.chat.article,
    })),
  ];
  return (
    <>
      {entries.length > 0 && (
        <ul className="mt-3 border-t border-mist">
          {entries.map(({ href, label, detail }) => (
            <li key={href}>
              <AppLink href={href} onClick={onNavigate} className={row}>
                <span>
                  {label}
                  <span className="block text-sm font-normal text-muted-foreground">{detail}</span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-brand" aria-hidden="true" />
              </AppLink>
            </li>
          ))}
        </ul>
      )}
      {active && message.choices && (
        <ul className="mt-3 border-t border-mist">
          {message.choices.map(({ label, node }) => (
            <li key={node}>
              <button
                type="button"
                onClick={() => onChoice(label, node)}
                className={cn(row, "group cursor-pointer")}
              >
                {label}
                <span
                  aria-hidden="true"
                  className="h-4 w-[5px] rounded-full bg-soft transition-colors group-hover:bg-brand"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
      {message.links && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {message.links.map(({ label, href }) => (
            <li key={href}>
              <AppLink
                href={href}
                onClick={isExternal(href) ? undefined : onNavigate}
                className="inline-flex min-h-11 items-center rounded-md bg-night px-4 text-[0.95rem] font-semibold text-white hover:bg-deep"
              >
                {label}
              </AppLink>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
