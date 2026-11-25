import Link from "next/link";
import { btn } from "@/components/styles";

export default function NotFound() {
  return (
    <div className="py-24">
      <p className="font-mono text-[13px] text-muted">404</p>
      <h1 className="mt-2 text-[28px] font-medium">This page isn&apos;t here</h1>
      <p className="mt-2 max-w-[36rem] text-[15px] text-fg-2">The address may be mistyped, or the page was moved.</p>
      <Link href="/" className={`${btn.primary} mt-6`}>
        Back to overview
      </Link>
    </div>
  );
}
