"use client";

import { Check, Copy, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { btn } from "./styles";

/** Copies text and says so in a polite live region. */
export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement("textarea");
      t.value = text;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  }
  return (
    <button type="button" onClick={copy} className={btn.ghost} aria-label={done ? "Copied" : label}>
      {done ? <Check size={16} strokeWidth={1.5} aria-hidden="true" /> : <Copy size={16} strokeWidth={1.5} aria-hidden="true" />}
      <span className="hidden sm:inline" aria-live="polite">
        {done ? "Copied" : "Copy"}
      </span>
    </button>
  );
}

/** A native dialog: focus is kept inside, Escape closes it. */
export function Dialog({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="dialog-title"
      className="m-auto w-[calc(100%-32px)] max-w-[440px] rounded-2xl border border-line-strong bg-card p-0 text-fg shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
    >
      {open && (
        <div className="enter p-6">
          <div className="mb-5 flex items-start justify-between gap-4">
            <h2 id="dialog-title" className="text-[17px] font-medium leading-6">
              {title}
            </h2>
            <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 -mt-1 grid size-8 place-items-center rounded-md text-fg-2 hover:bg-raised">
              <X size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}

export function Label({ htmlFor, children, hint }: { htmlFor: string; children: React.ReactNode; hint?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] text-fg-2">
      {children}
      {hint && <span className="ml-1 text-muted">{hint}</span>}
    </label>
  );
}

export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors duration-150 ${
        checked ? "border-transparent bg-btn" : "border-line-strong bg-raised"
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute left-0.5 top-1/2 size-3.5 -translate-y-1/2 rounded-full transition-transform duration-150 ease-out ${
          checked ? "translate-x-4 bg-on-btn" : "bg-fg-2"
        }`}
      />
    </button>
  );
}
