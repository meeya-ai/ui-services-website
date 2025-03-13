"use client"

import { HeroSection } from "@/components/hero-section"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { CursorEffect } from "@/components/cursor-effect"
import { AnnouncementBanner } from "@/components/announcement-banner"
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 dark:bg-black dark:text-slate-100 relative overflow-hidden">
      <AnnouncementBanner />
      <CursorEffect />
      <Header />
      <main className="flex-1 relative z-10">
        <HeroSection />
      </main>
      <Footer />
    </div>
  )
}

