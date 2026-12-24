import { Search } from "lucide-react";
import { useId } from "react";

import { useSearchField } from "@/hooks/use-search-field";
import { cn } from "@/lib/utils";

export function SearchInput({
  label,
  placeholder,
  value,
  onCommit,
  className,
}: {
  label: string;
  placeholder: string;
  value: string | undefined;
  onCommit: (value: string) => void;
  className?: string;
}) {
  const id = useId();
  const field = useSearchField(value, onCommit);
  return (
    <div className={cn("relative", className)}>
      <label htmlFor={id} className="mb-2 block font-semibold">
        {label}
      </label>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 left-3.5 size-5 text-muted-foreground"
      />
      <input
        id={id}
        type="search"
        value={field.value}
        onChange={(event) => field.onChange(event.target.value)}
        placeholder={placeholder}
        maxLength={80}
        autoComplete="off"
        className="h-12 w-full rounded-md border border-input bg-white pl-11 pr-3 text-base placeholder:text-muted-foreground hover:border-night focus:border-night focus:shadow-[0_0_0_3px_var(--brand)] focus:outline-none"
      />
    </div>
  );
}
