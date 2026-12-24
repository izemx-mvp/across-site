import { useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { stripLocale } from "@/i18n/locale";

/** The three bars sweep up over a page change. Purely visual: it never blocks the navigation. */
export function PageSweep() {
  const router = useRouter();
  const [run, setRun] = useState(0);

  useEffect(
    () =>
      router.subscribe("onBeforeNavigate", (event) => {
        const { fromLocation, toLocation, pathChanged } = event;
        if (!fromLocation || !pathChanged) return;
        // The same page in the other language is not a page change.
        if (stripLocale(fromLocation.pathname) === stripLocale(toLocation.pathname)) return;
        setRun((count) => count + 1);
      }),
    [router],
  );
  useEffect(() => {
    if (!run) return;
    const timer = setTimeout(() => setRun(0), 520);
    return () => clearTimeout(timer);
  }, [run]);

  if (!run) return null;
  return (
    <div
      key={run}
      aria-hidden="true"
      className="sweep pointer-events-none fixed inset-0 z-[60] grid grid-cols-3 overflow-hidden"
    >
      <span className="rounded-full bg-soft" />
      <span className="rounded-full bg-brand" />
      <span className="rounded-full bg-deep" />
    </div>
  );
}
