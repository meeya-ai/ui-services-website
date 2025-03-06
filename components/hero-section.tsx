"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { NetworkFlow } from "@/components/network-flow"
import { CeoSection } from "@/components/ceo-section"
import { useEffect, useRef } from "react"

export function HeroSection() {
  const networkContainerRef = useRef<HTMLDivElement>(null)

  // Force a resize event after component mounts to ensure proper sizing
  useEffect(() => {
    // Small delay to ensure DOM is fully rendered
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event("resize"))
    }, 100)

    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="py-20 md:py-32 container">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-slate-100 dark:to-slate-400 leading-tight pb-1">
          Using AI agents to unlock new forms of playable ads
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
          Born at Stanford, we're empowering game studios to effortlessly create, optimize, and scale interactive ads
          with AI.
        </p>
        <div className="flex justify-center">
          <Button
            size="lg"
            className="group bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
            onClick={() => window.open("https://tally.so/r/wQkKGp", "_blank")}
          >
            Join the Waitlist
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>

      {/* Network flow - now visible on all devices */}
      <div ref={networkContainerRef} className="mt-16 relative">
        <div className="w-full h-[300px] md:h-[400px] bg-gradient-to-r from-slate-200 to-slate-100 dark:from-zinc-900 dark:to-black rounded-xl flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-grid-black/10 dark:bg-grid-white/5 [mask-image:linear-gradient(to_bottom,transparent,white)]"></div>
          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <NetworkFlow />
          </div>
        </div>
      </div>

      {/* CEO section - centered and consistent across all screens */}
      <div className="mt-10 flex justify-center">
        <CeoSection />
      </div>
    </section>
  )
}

