import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type UiState = {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  chatOpen: boolean;
  setChatOpen: (open: boolean) => void;
  /** Number of visible zones the floating buttons must not cover on mobile. */
  guards: number;
  setGuards: (update: (count: number) => number) => void;
};

const UiContext = createContext<UiState | null>(null);

export function UiProvider({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [guards, setGuards] = useState(0);
  const value = useMemo(
    () => ({ menuOpen, setMenuOpen, chatOpen, setChatOpen, guards, setGuards }),
    [menuOpen, chatOpen, guards],
  );
  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}

export function useUi(): UiState {
  const value = useContext(UiContext);
  if (!value) throw new Error("useUi must be used inside UiProvider");
  return value;
}

/** Wraps form buttons: while they are on screen, the floating buttons step aside on mobile. */
export function FloatingGuard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  const { setGuards } = useUi();
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!node) return;
    let visible = false;
    const update = (next: boolean) => {
      if (next === visible) return;
      visible = next;
      setGuards((count) => count + (next ? 1 : -1));
    };
    const observer = new IntersectionObserver(([entry]) => update(!!entry?.isIntersecting));
    observer.observe(node);
    return () => {
      observer.disconnect();
      update(false);
    };
  }, [node, setGuards]);
  return (
    <div ref={setNode} className={className}>
      {children}
    </div>
  );
}
