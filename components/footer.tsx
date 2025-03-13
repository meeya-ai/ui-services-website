import Image from "next/image"
import { Heart } from "lucide-react"
import { PrivacyPolicy } from "@/components/privacy-policy"
import { settings } from "@/lib/settings"

export function Footer() {
  const { company } = settings

  return (
    <footer className="border-t border-zinc-200 py-8 dark:border-zinc-800">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Image src="/images/logo.png" alt="Meeya Logo" width={100} height={30} className="h-6 w-auto dark:hidden" />
            <Image
              src="/images/logo-inverted.png"
              alt="Meeya Logo"
              width={100}
              height={30}
              className="hidden h-6 w-auto dark:block"
            />
          </div>
          <div className="flex items-center gap-4">
            <PrivacyPolicy />
          </div>
        </div>
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 dark:text-slate-500">
          <p>
            © {company.foundedYear}, {company.name} All Rights Reserved.
          </p>
          <div className="flex items-center gap-1 mt-2 md:mt-0">
            <span>Built with</span>
            <Heart className="h-3 w-3 text-red-500 fill-red-500" />
            <span>in {company.location}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

