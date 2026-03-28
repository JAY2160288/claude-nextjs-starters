"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { navLinks } from "@/lib/nav"

export function NavLinks() {
  const pathname = usePathname()

  return (
    <nav className="hidden items-center gap-6 sm:flex">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={pathname === link.href ? "page" : undefined}
          className={cn(
            "text-sm font-medium transition-colors hover:text-foreground",
            pathname === link.href
              ? "text-foreground"
              : "text-foreground/70"
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}
