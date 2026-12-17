"use client";

import { Activity, BookOpen, Check, ChevronsUpDown, CreditCard, KeyRound, LayoutGrid, Menu, Settings, Users, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { docsLinks, nav, organizations, user } from "@/data/app";
import { Search } from "./Search";
import { ThemeToggle } from "./ThemeToggle";

const icons = { overview: LayoutGrid, team: Users, keys: KeyRound, billing: CreditCard, settings: Settings };

export function Logo() {
  return (
    <span className="flex items-center gap-2 text-[17px] font-medium leading-none">
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <rect x="2.5" y="3.5" width="15" height="13" rx="2.5" className="fill-accent" stroke="var(--line-strong)" />
        <path d="M2 8.5h16" stroke="var(--rail)" strokeWidth="1.5" strokeDasharray="2 2" />
      </svg>
      Parcelry
    </span>
  );
}

function OrgSwitcher() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(organizations[0]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-12 w-full items-center gap-3 rounded-lg border border-line bg-card px-3 text-left transition-colors duration-150 hover:bg-raised"
      >
        <span className="grid size-7 shrink-0 place-items-center rounded-md bg-raised font-mono text-[12px] text-fg-2">
          {current.name.split(" ").slice(0, 2).map((w) => w[0]).join("")}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] leading-5">{current.name}</span>
          <span className="block text-[12px] leading-4 text-muted">{current.plan} plan</span>
        </span>
        <ChevronsUpDown size={16} strokeWidth={1.5} className="text-muted" aria-hidden="true" />
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label="Organisations"
          className="enter absolute inset-x-0 top-14 z-30 rounded-lg border border-line-strong bg-card p-1 shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
        >
          {organizations.map((org) => (
            <li key={org.id}>
              <button
                type="button"
                role="option"
                aria-selected={org.id === current.id}
                onClick={() => {
                  setCurrent(org);
                  setOpen(false);
                }}
                className="flex h-9 w-full items-center gap-2 rounded-md px-2 text-left text-[14px] transition-colors duration-150 hover:bg-raised"
              >
                <span className="flex-1 truncate">{org.name}</span>
                {org.id === current.id && <Check size={16} strokeWidth={1.5} className="text-fg-2" aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Sidebar({ path }: { path: string }) {
  return (
    <div className="flex h-full flex-col gap-6 px-4 pb-4 pt-5">
      <div className="px-2">
        <Logo />
      </div>
      <OrgSwitcher />
      <nav aria-label="Main">
        <ul className="flex flex-col gap-0.5">
          {nav.map((item) => {
            const Icon = icons[item.icon];
            const active = item.href === "/" ? path === "/" : path.startsWith(item.href.replace(/\/$/, ""));
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-[14px] transition-colors duration-150 ${
                    active
                      ? "bg-raised text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                      : "text-fg-2 hover:bg-card hover:text-fg"
                  }`}
                >
                  <Icon size={16} strokeWidth={1.5} className={active ? "text-fg" : "text-muted"} aria-hidden="true" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div>
        <p className="px-2.5 pb-2 text-[12px] text-muted">Developers</p>
        <ul className="flex flex-col gap-0.5">
          {docsLinks.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-[14px] text-fg-2 transition-colors duration-150 hover:bg-card hover:text-fg"
              >
                {l.label === "Status" ? (
                  <Activity size={16} strokeWidth={1.5} className="text-muted" aria-hidden="true" />
                ) : (
                  <BookOpen size={16} strokeWidth={1.5} className="text-muted" aria-hidden="true" />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-auto flex items-center gap-3 rounded-lg px-2 py-2">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-raised font-mono text-[12px] text-fg-2">
          {user.initials}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[14px] leading-5">{user.name}</span>
          <span className="block truncate text-[12px] leading-4 text-muted">{user.email}</span>
        </span>
      </div>
    </div>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const raw = usePathname() || "/";
  const path = raw.length > 1 ? raw.replace(/\/$/, "") : raw;
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [path]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div className="min-h-dvh lg:pl-[248px]">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[248px] border-r border-line bg-rail lg:block">
        <Sidebar path={path} />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-black/55" onClick={() => setMenuOpen(false)} />
          <div className="enter absolute inset-y-0 left-0 w-[280px] max-w-[85vw] border-r border-line bg-rail">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="absolute right-3 top-4 grid size-9 place-items-center rounded-lg text-fg-2 hover:bg-card"
            >
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <Sidebar path={path} />
          </div>
        </div>
      )}

      <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b border-line bg-canvas/90 px-4 backdrop-blur sm:px-6 lg:px-8">
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
          className="grid size-9 place-items-center rounded-lg text-fg-2 hover:bg-card lg:hidden"
        >
          <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <span className="lg:hidden">
          <Logo />
        </span>
        <div className="ml-auto flex items-center gap-2 lg:ml-0 lg:flex-1">
          <Search />
          <ThemeToggle />
        </div>
      </header>

      <main id="main" className="mx-auto max-w-[1440px] px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
