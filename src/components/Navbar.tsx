"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/50 bg-black/80 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8" aria-label="Main navigation">
        {/* Logo */}
        <Link 
          href="/" 
          className="text-xl font-bold text-white transition-colors hover:text-orange-500"
        >
          Colin
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-1 sm:gap-4">
          <ul className="flex items-center gap-1 sm:gap-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors sm:px-4 ${
                      isActive
                      ? "bg-orange-500/10 text-orange-500"
                        : "text-zinc-400 hover:bg-zinc-800/50 hover:text-white"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
          
          {/* External Link */}
          <a
            href="https://github.com/ColinGamez"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-zinc-800/50 hover:text-white sm:px-4"
            aria-label="Visit GitHub profile"
          >
            GitHub
          </a>
        </div>
      </nav>
    </header>
  );
}
