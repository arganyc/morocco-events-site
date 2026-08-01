"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { primaryNav } from "@/content/nav";
import { business } from "@/content/business";

export default function Header() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onKeydown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    function onClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("keydown", onKeydown);
    document.addEventListener("click", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeydown);
      document.removeEventListener("click", onClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-sand/95 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight text-ink">
          {business.shortName}
          <span className="ml-2 font-mono text-[10px] uppercase tracking-widest text-ink-soft/70">
            Morocco
          </span>
        </Link>

        <nav ref={navRef} aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => (
              <li key={item.href} className="relative">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className="flex items-center gap-1 rounded px-3 py-2 text-sm text-ink hover:text-terracotta"
                      aria-expanded={openMenu === item.label}
                      aria-haspopup="true"
                      onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                    >
                      {item.label}
                      <span aria-hidden="true" className="text-xs">▾</span>
                    </button>
                    {openMenu === item.label && (
                      <div className="absolute left-0 top-full z-50 mt-1 w-72 rounded border border-ink/10 bg-white p-3 shadow-xl">
                        <Link
                          href={item.href}
                          className="block rounded px-3 py-2 text-sm font-semibold text-ink hover:bg-sand"
                          onClick={() => setOpenMenu(null)}
                        >
                          {item.label} overview
                        </Link>
                        <div className="my-1 h-px bg-ink/10" />
                        <ul className="max-h-80 overflow-y-auto">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className="block rounded px-3 py-2 text-sm text-ink-soft hover:bg-sand hover:text-ink"
                                onClick={() => setOpenMenu(null)}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                ) : (
                  <Link href={item.href} className="block rounded px-3 py-2 text-sm text-ink hover:text-terracotta">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact" className="text-sm text-ink hover:text-terracotta">
            Contact
          </Link>
          <Link
            href="/request-proposal"
            className="rounded bg-terracotta px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-terracotta-soft"
          >
            Request a Proposal
          </Link>
        </div>

        <button
          type="button"
          className="rounded p-2 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span aria-hidden="true" className="text-2xl">{mobileOpen ? "✕" : "☰"}</span>
        </button>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-ink/10 bg-white lg:hidden">
          <ul className="max-h-[75vh] overflow-y-auto px-5 py-3">
            {primaryNav.map((item) => (
              <li key={item.href} className="border-b border-ink/5 py-2">
                <Link href={item.href} className="block py-1 font-medium text-ink" onClick={() => setMobileOpen(false)}>
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="ml-3 mt-1">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block py-1.5 text-sm text-ink-soft"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="pt-4">
              <Link
                href="/request-proposal"
                className="block rounded bg-terracotta px-4 py-3 text-center text-sm font-semibold text-white"
                onClick={() => setMobileOpen(false)}
              >
                Request a Proposal
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
