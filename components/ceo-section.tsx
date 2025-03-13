import { Mail } from "lucide-react"
import { settings } from "@/lib/settings"

export function CeoSection() {
  const { contact } = settings

  return (
    <div className="bg-white/60 dark:bg-black/60 backdrop-blur-sm border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white rounded-lg px-6 py-3 shadow-lg flex flex-col sm:flex-row items-center gap-2 mx-auto text-center sm:text-left">
      <div className="flex items-center gap-2">
        <Mail className="h-4 w-4 text-slate-600 dark:text-slate-400 flex-shrink-0" />
        <span className="text-slate-700 dark:text-slate-300">Want to get in touch?</span>
      </div>
      <span className="text-slate-700 dark:text-slate-300">
        Email our CEO directly at{" "}
        <a
          href={`mailto:${contact.ceoEmail}`}
          className="text-slate-900 dark:text-white font-medium hover:text-slate-700 dark:hover:text-slate-200 underline decoration-slate-400/30 dark:decoration-white/30 hover:decoration-slate-400/60 dark:hover:decoration-white/60 transition-colors"
        >
          {contact.ceoEmail}
        </a>
      </span>
    </div>
  )
}

