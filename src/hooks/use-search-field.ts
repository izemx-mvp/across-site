import { useEffect, useRef, useState } from "react";

/**
 * A text field mirrored in the address. Typing stays immediate, the address follows, and going
 * back or resetting the filters updates the field.
 */
export function useSearchField(value: string | undefined, onCommit: (value: string) => void) {
  const [draft, setDraft] = useState(value ?? "");
  const committed = useRef(value ?? "");
  useEffect(() => {
    if ((value ?? "") !== committed.current) {
      committed.current = value ?? "";
      setDraft(value ?? "");
    }
  }, [value]);
  return {
    value: draft,
    onChange: (next: string) => {
      setDraft(next);
      committed.current = next.trim();
      onCommit(next.trim());
    },
  };
}
