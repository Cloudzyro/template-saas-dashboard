// Shared class names for buttons and form fields.
export const btn = {
  primary:
    "inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-btn px-4 text-[14px] font-medium text-on-btn shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98] disabled:opacity-50",
  secondary:
    "inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-line-strong bg-card px-4 text-[14px] text-fg transition-colors duration-150 hover:bg-raised active:scale-[0.98]",
  ghost:
    "inline-flex h-8 items-center justify-center gap-1.5 rounded-md px-2.5 text-[13px] text-fg-2 transition-colors duration-150 hover:bg-raised hover:text-fg",
  danger:
    "inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-down px-4 text-[14px] font-medium text-white transition-opacity duration-150 hover:opacity-90 active:scale-[0.98]",
};

export const field =
  "h-9 w-full rounded-lg border border-line bg-canvas px-3 text-[14px] text-fg placeholder:text-muted transition-colors duration-150 hover:border-line-strong focus:border-line-strong focus:outline-none";
