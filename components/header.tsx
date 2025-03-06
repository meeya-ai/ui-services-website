import Image from "next/image"
import { ThemeToggle } from "@/components/theme-toggle"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-zinc-800 dark:bg-black/95 dark:supports-[backdrop-filter]:bg-black/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Image src="/images/logo.png" alt="Meeya Logo" width={120} height={40} className="h-8 w-auto dark:hidden" />
          <Image
            src="/images/logo-inverted.png"
            alt="Meeya Logo"
            width={120}
            height={40}
            className="hidden h-8 w-auto dark:block"
          />
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

