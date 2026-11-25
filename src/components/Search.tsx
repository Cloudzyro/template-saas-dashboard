"use client";

import { Search as SearchIcon, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { apiKeys, invoices, members, nav } from "@/data/app";

type Result = { label: string; meta: string; href: string };

const index: Result[] = [
  ...nav.map((n) => ({ label: n.label, meta: "Page", href: n.href })),
  ...members.map((m) => ({ label: m.name, meta: `Team, ${m.role}`, href: "/team/" })),
  ...apiKeys.map((k) => ({ label: k.name, meta: `API key, ${k.env}`, href: "/api-keys/" })),
  ...invoices.map((i) => ({ label: i.id, meta: `Invoice, ${i.period}`, href: "/billing/" })),
];

export function Search() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    return index.filter((r) => `${r.label} ${r.meta}`.toLowerCase().includes(t)).slice(0, 7);
  }, [q]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) {
        e.preventDefault();
        setMobileOpen(true);
        requestAnimationFrame(() => input.current?.focus());
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function go(r: Result) {
    router.push(r.href);
    setQ("");
    setMobileOpen(false);
    input.current?.blur();
  }

  const showList = focused && q.trim().length > 0;

  return (
    <>
      <button
        type="button"
        aria-label="Search"
        onClick={() => {
          setMobileOpen(true);
          requestAnimationFrame(() => input.current?.focus());
        }}
        className="grid size-9 place-items-center rounded-lg text-fg-2 hover:bg-card sm:hidden"
      >
        <SearchIcon size={16} strokeWidth={1.5} aria-hidden="true" />
      </button>
      <div
        className={`${
          mobileOpen ? "absolute inset-x-0 top-0 z-20 flex h-14 items-center gap-2 bg-canvas px-4" : "hidden"
        } sm:static sm:flex sm:h-auto sm:w-full sm:max-w-[360px] sm:bg-transparent sm:px-0`}
      >
        <div className="relative flex-1">
          <SearchIcon
            size={16}
            strokeWidth={1.5}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            ref={input}
            type="search"
            role="combobox"
            aria-expanded={showList}
            aria-controls="search-results"
            aria-label="Search pages, members, keys and invoices"
            placeholder="Search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 120)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, results.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === "Enter" && results[active]) {
                go(results[active]);
              } else if (e.key === "Escape") {
                setQ("");
                setMobileOpen(false);
                input.current?.blur();
              }
            }}
            className="h-9 w-full rounded-lg border border-line bg-card pl-9 pr-10 text-[14px] text-fg placeholder:text-muted transition-colors duration-150 hover:border-line-strong focus:border-line-strong focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          <kbd className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 rounded border border-line-strong px-1.5 font-mono text-[12px] leading-5 text-muted sm:block">
            /
          </kbd>
          {showList && (
            <ul
              id="search-results"
              role="listbox"
              className="enter absolute inset-x-0 top-11 z-30 rounded-lg border border-line-strong bg-card p-1 shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
            >
              {results.length === 0 && <li className="px-3 py-2 text-[14px] text-muted">No matches</li>}
              {results.map((r, i) => (
                <li key={`${r.href}-${r.label}`} role="option" aria-selected={i === active}>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => go(r)}
                    className={`flex h-9 w-full items-center justify-between gap-3 rounded-md px-3 text-left text-[14px] ${
                      i === active ? "bg-raised" : "hover:bg-raised"
                    }`}
                  >
                    <span className="truncate">{r.label}</span>
                    <span className="shrink-0 text-[12px] text-muted">{r.meta}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {mobileOpen && (
          <button
            type="button"
            aria-label="Close search"
            onClick={() => {
              setMobileOpen(false);
              setQ("");
            }}
            className="grid size-9 place-items-center rounded-lg text-fg-2 hover:bg-card sm:hidden"
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        )}
      </div>
    </>
  );
}
