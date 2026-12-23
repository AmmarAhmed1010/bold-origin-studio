import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function Wordmark({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <Link href="/" className={"wordmark wordmark--" + tone} aria-label="Bold Origin Design Studio home">
      <Image src="/images/mark.svg" alt="" width={37} height={36} unoptimized />
      <span className="wordmark-text">
        <strong>BOLD ORIGIN</strong>
        <span>DESIGN STUDIO</span>
      </span>
    </Link>
  );
}

export function Cta({ href, children, variant = "primary", direction = "diagonal", className = "" }: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "text";
  direction?: "diagonal" | "right" | "down";
  className?: string;
}) {
  const Arrow = direction === "down" ? ArrowDown : direction === "right" ? ArrowRight : ArrowUpRight;

  return (
    <Link href={href} className={`cta cta--${variant} ${className}`}>
      <span>{children}</span><Arrow size={17} strokeWidth={1.8} aria-hidden="true" />
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span aria-hidden="true" />{children}</p>;
}

export function PageIntro({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return (
    <header className="frame page-intro">
      <Eyebrow>{label}</Eyebrow>
      <h1>{title}</h1>
      {children && <div className="page-intro-copy">{children}</div>}
    </header>
  );
}
