"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/lib/content";
import { Cta, Wordmark } from "./ui";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  function openMenu() {
    dialog.current?.showModal();
    setOpen(true);
  }

  function closeMenu(restoreFocus = true) {
    dialog.current?.close();
    setOpen(false);
    if (restoreFocus) trigger.current?.focus();
  }

  return (
    <header className={`site-header ${scrolled || pathname !== "/" ? "site-header--compact" : ""}`}>
      <div className="frame header-inner">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ label, url }) => (
            <Link key={url} href={url} aria-current={pathname === url || pathname.startsWith(url + "/") ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <Cta href="/contact#inquiry" className="header-cta">Start a Project</Cta>
        <button className="menu-toggle" type="button" ref={trigger} onClick={openMenu} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu">
          <Menu size={25} strokeWidth={1.55} />
        </button>
      </div>
      <dialog
        className="mobile-menu"
        id="mobile-menu"
        ref={dialog}
        aria-label="Main navigation"
        onCancel={(event) => { event.preventDefault(); closeMenu(); }}
        onClick={(event) => { if (event.target instanceof HTMLElement && event.target.closest("a")) closeMenu(false); }}
      >
        <div className="frame mobile-menu-inner">
          <div className="mobile-menu-top">
            <Wordmark />
            <button className="menu-toggle" type="button" onClick={() => closeMenu()} aria-label="Close menu" autoFocus><X size={26} /></button>
          </div>
          <nav aria-label="Mobile navigation">
            {navigation.map(({ label, url }) => (
              <Link key={url} href={url} aria-current={pathname === url ? "page" : undefined}>
                {label}<ArrowUpRight size={26} aria-hidden="true" />
              </Link>
            ))}
          </nav>
          <Cta href="/contact#inquiry">Start a Project</Cta>
        </div>
      </dialog>
    </header>
  );
}
