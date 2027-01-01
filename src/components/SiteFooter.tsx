import { ShieldCheck } from 'lucide-react'

const CURRENT_YEAR = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer id="about" className="relative overflow-hidden bg-slate-950 px-5 py-11 text-white sm:px-8">
      <div aria-hidden="true" className="absolute -right-20 -top-32 size-72 rounded-full bg-violet-500/10 blur-[80px]" />
      <div className="relative mx-auto max-w-[1240px]">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-start">
          <div className="max-w-[360px]">
            <a href="#home" className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400">
              <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 text-xs font-bold shadow-lg shadow-blue-500/20">CIN</span>
              <span className="text-base font-bold tracking-[-0.03em]">CINwise</span>
            </a>
            <p className="mt-3 text-xs leading-5 text-slate-400">
              Corporate Identity Intelligence for professionals who work with Indian companies and LLPs.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-slate-400">
            <a href="#about" className="transition hover:text-white">About</a>
            <a href="#features" className="transition hover:text-white">Features</a>
            <a href="#format-guide" className="transition hover:text-white">CIN format guide</a>
            <a href="#validator" className="transition hover:text-white">Validators</a>
            <a href="#privacy-note" className="transition hover:text-white">Privacy note</a>
            <a href="#disclaimer" className="transition hover:text-white">Disclaimer</a>
          </nav>
        </div>
        <div className="flex flex-col gap-3 pt-5 text-[11px] leading-5 text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p id="privacy-note" className="flex items-start gap-2">
            <ShieldCheck size={14} className="mt-0.5 shrink-0 text-teal-400" aria-hidden="true" />
            Identifiers are processed in this browser in this frontend-only release.
          </p>
          <p id="disclaimer">CINwise is not affiliated with the Ministry of Corporate Affairs.</p>
          <p>© {CURRENT_YEAR} CINwise</p>
        </div>
      </div>
    </footer>
  )
}
