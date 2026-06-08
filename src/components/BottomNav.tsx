"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { icon: "home", label: "Inicio", href: "/home" },
  { icon: "content_cut", label: "Servicios", href: "/servicios" },
  { icon: "style", label: "Lookbook", href: "/galeria" },
  { icon: "military_tech", label: "Club", href: "/pass" },
  { icon: "person", label: "Perfil", href: "/perfil" },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-surface-container/95 backdrop-blur-xl border-t border-border">
      <div className="flex items-center justify-around max-w-lg mx-auto px-2 h-[72px]">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center justify-center w-16 h-full group"
            >
              {isActive && (
                <span className="absolute -top-px left-1/2 -translate-x-1/2 w-8 h-[2px] bg-gold rounded-full" />
              )}
              <span
                className={`material-symbols-outlined text-[22px] transition-all duration-300 ${
                  isActive
                    ? "gold-text"
                    : "text-on-surface-variant/50 group-hover:text-on-surface-secondary"
                }`}
                style={isActive ? { fontVariationSettings: "'FILL' 1, 'wght' 400" } : { fontVariationSettings: "'FILL' 0, 'wght' 300" }}
              >
                {item.icon}
              </span>
              <span
                className={`text-[9px] font-semibold mt-0.5 tracking-[0.12em] uppercase transition-all duration-300 ${
                  isActive
                    ? "text-gold"
                    : "text-on-surface-variant/40 group-hover:text-on-surface-variant/70"
                }`}
              >
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
