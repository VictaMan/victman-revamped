"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";
import {
  FlagImage,
  defaultCountries,
  parseCountry,
  usePhoneInput,
  type CountryIso2,
} from "react-international-phone";
import "react-international-phone/style.css";

type CountryOption = ReturnType<typeof parseCountry>;

type PhoneFieldProps = {
  id: string;
  name?: string;
  label: string;
  required?: boolean;
  defaultValue?: string;
  error?: string;
  errorId?: string;
};

function buildOptions(): CountryOption[] {
  return defaultCountries
    .map((item) => parseCountry(item))
    .sort((a, b) => {
      if (a.iso2 === "in") return -1;
      if (b.iso2 === "in") return 1;
      return a.name.localeCompare(b.name);
    });
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className={`h-3.5 w-3.5 text-muted transition ${open ? "rotate-180" : ""}`}
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className="h-4 w-4 shrink-0 text-muted"
    >
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10.5 10.5L13.5 13.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function shellClass(error?: string) {
  return error
    ? "border-[#9f1239] focus-within:border-[#9f1239] focus-within:ring-[#9f1239]/30"
    : "border-line focus-within:border-accent focus-within:ring-accent/40";
}

/** Static shell for prerender — avoids Date.now() inside usePhoneInput during SSR. */
function PhoneFieldFallback({
  id,
  name = "phone",
  label,
  required = false,
  defaultValue = "",
  error,
  errorId,
}: PhoneFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
        {required ? <span className="text-[#9f1239]"> *</span> : null}
      </label>
      <div
        className={`mt-1.5 flex h-12 overflow-hidden rounded-xl border bg-white shadow-sm transition-colors focus-within:ring-2 ${shellClass(error)}`}
      >
        <span className="flex h-full shrink-0 items-center gap-1.5 border-r border-line bg-sand/50 px-2.5 text-sm">
          <FlagImage iso2="in" className="h-4 w-5 rounded-[2px]" />
          <span className="font-mono text-xs tabular-nums text-ink">+91</span>
          <ChevronIcon open={false} />
        </span>
        <input
          id={id}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          defaultValue=""
          disabled
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          placeholder="98765 43210"
          className="min-w-0 flex-1 bg-transparent px-3 text-ink outline-none disabled:opacity-60"
        />
        <input type="hidden" name={name} value={defaultValue} />
      </div>
    </div>
  );
}

function PhoneFieldClient({
  id,
  name = "phone",
  label,
  required = false,
  defaultValue = "",
  error,
  errorId,
}: PhoneFieldProps) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [e164, setE164] = useState(defaultValue);

  const countries = useMemo(() => buildOptions(), []);

  const { inputValue, handlePhoneValueChange, inputRef, country, setCountry } =
    usePhoneInput({
      defaultCountry: "in",
      value: e164,
      // Dial code lives on the country button only — don't repeat +91 in the input.
      disableDialCodeAndPrefix: true,
      onChange: (data) => setE164(data.phone),
    });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.iso2.includes(q) ||
        c.dialCode.includes(q.replace(/^\+/, "")),
    );
  }, [query, countries]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    queueMicrotask(() => searchRef.current?.focus());
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function pickCountry(iso2: CountryIso2) {
    setCountry(iso2, { focusOnInput: true });
    setOpen(false);
    setQuery("");
  }

  return (
    <div ref={rootRef}>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
        {required ? <span className="text-[#9f1239]"> *</span> : null}
      </label>

      <div
        className={`mt-1.5 flex h-12 overflow-hidden rounded-xl border bg-white shadow-sm transition-colors focus-within:ring-2 ${shellClass(error)}`}
      >
        <button
          type="button"
          className="flex h-full shrink-0 items-center gap-1.5 border-r border-line bg-sand/50 px-2.5 text-sm hover:bg-sand"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-label={`Country: ${country.name}. Change country`}
          onClick={() => setOpen((value) => !value)}
        >
          <FlagImage iso2={country.iso2} className="h-4 w-5 rounded-[2px]" />
          <span className="font-mono text-xs tabular-nums text-ink">
            +{country.dialCode}
          </span>
          <ChevronIcon open={open} />
        </button>

        <input
          id={id}
          ref={inputRef}
          type="tel"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="tel-national"
          value={inputValue}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            const digitsOnly = event.target.value.replace(/\D/g, "");
            if (event.target.value !== digitsOnly) {
              event.target.value = digitsOnly;
            }
            handlePhoneValueChange(event);
          }}
          onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
            if (event.ctrlKey || event.metaKey || event.altKey) return;
            const allowed = [
              "Backspace",
              "Delete",
              "Tab",
              "Enter",
              "ArrowLeft",
              "ArrowRight",
              "Home",
              "End",
            ];
            if (allowed.includes(event.key)) return;
            if (!/^\d$/.test(event.key)) event.preventDefault();
          }}
          onPaste={(event: ClipboardEvent<HTMLInputElement>) => {
            event.preventDefault();
            const pasted = event.clipboardData.getData("text").replace(/\D/g, "");
            if (!pasted) return;
            const input = event.currentTarget;
            const start = input.selectionStart ?? input.value.length;
            const end = input.selectionEnd ?? input.value.length;
            const next = `${input.value.slice(0, start)}${pasted}${input.value.slice(end)}`.replace(
              /\D/g,
              "",
            );
            input.value = next;
            handlePhoneValueChange({
              ...event,
              target: input,
              currentTarget: input,
            } as ChangeEvent<HTMLInputElement>);
          }}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          placeholder="98765 43210"
          className="min-w-0 flex-1 bg-transparent px-3 text-ink outline-none disabled:opacity-60"
        />
        <input type="hidden" name={name} value={e164} />
      </div>

      {open ? (
        <div
          id={listId}
          className="relative z-50"
          role="dialog"
          aria-label="Select country"
        >
          <div className="absolute left-0 right-0 top-2 overflow-hidden rounded-xl border border-line bg-white shadow-lg">
            <div className="flex items-center gap-2 border-b border-line px-3 py-2">
              <SearchIcon />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search country or code"
                className="w-full bg-transparent py-1.5 text-sm text-ink outline-none placeholder:text-muted"
                aria-label="Search countries"
              />
            </div>
            <div className="max-h-64 overflow-y-auto py-1">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-muted">
                  No countries match “{query.trim()}”.
                </p>
              ) : (
                <ul role="listbox" aria-label="Countries">
                  {filtered.map((item) => {
                    const selected = item.iso2 === country.iso2;
                    return (
                      <li key={item.iso2}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={selected}
                          className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors hover:bg-accent-tint ${
                            selected ? "bg-accent-tint text-ink" : "text-ink"
                          }`}
                          onClick={() => pickCountry(item.iso2)}
                        >
                          <FlagImage
                            iso2={item.iso2}
                            className="h-4 w-5 shrink-0 rounded-[2px]"
                          />
                          <span className="min-w-0 flex-1 truncate">{item.name}</span>
                          <span className="shrink-0 font-mono text-xs text-muted">
                            +{item.dialCode}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function PhoneField(props: PhoneFieldProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <PhoneFieldFallback {...props} />;
  }
  return <PhoneFieldClient {...props} />;
}
