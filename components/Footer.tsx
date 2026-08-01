import Link from "next/link";
import { footerNav } from "@/content/nav";
import { business } from "@/content/business";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-midnight text-sand">
      <div className="mx-auto max-w-content px-5 py-14 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {footerNav.map((col) => (
            <div key={col.heading}>
              <h3 className="font-mono text-xs uppercase tracking-widest text-brass-soft">{col.heading}</h3>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-sand/80 hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-sand/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {business.legalName}, doing business as {business.dba}. All rights reserved.
          </p>
          <p className="font-mono">{business.domain}</p>
        </div>
      </div>
    </footer>
  );
}
