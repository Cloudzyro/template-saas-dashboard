export function PageHeader({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[28px] font-medium leading-tight">{title}</h1>
        {sub && <p className="mt-1 text-[14px] text-fg-2">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({
  title,
  sub,
  action,
  children,
  className = "",
  flush = false,
}: {
  title?: string;
  sub?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  flush?: boolean;
}) {
  return (
    <section className={`rounded-xl border border-line bg-card ${className}`}>
      {title && (
        <header className="flex flex-wrap items-start justify-between gap-3 px-5 pt-5">
          <div>
            <h2 className="text-[15px] font-medium leading-5">{title}</h2>
            {sub && <p className="mt-1 text-[13px] leading-5 text-fg-2">{sub}</p>}
          </div>
          {action}
        </header>
      )}
      <div className={flush ? "pt-4" : "p-5"}>{children}</div>
    </section>
  );
}

export function Dot({ tone }: { tone: "up" | "down" | "muted" | "accent" }) {
  const c = { up: "bg-up", down: "bg-down", muted: "bg-muted", accent: "bg-accent" }[tone];
  return <span aria-hidden="true" className={`inline-block size-1.5 shrink-0 rounded-full ${c}`} />;
}

