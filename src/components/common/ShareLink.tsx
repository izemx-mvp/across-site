import { Check, Link2 } from "lucide-react";
import { useEffect, useState } from "react";

import { useContent } from "@/i18n";
import { cn } from "@/lib/utils";

/** Copies the address of the page and says so. */
export function CopyLink({ className }: { className?: string }) {
  const { copyLink } = useContent().t;
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2600);
    return () => clearTimeout(timer);
  }, [state]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setState("copied");
    } catch {
      setState("failed");
    }
  };
  const Icon = state === "copied" ? Check : Link2;
  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center gap-2.5 font-semibold underline-offset-4 hover:underline",
        className,
      )}
    >
      <Icon className="size-5" aria-hidden="true" />
      <span aria-live="polite">{copyLink[state]}</span>
    </button>
  );
}
