import { COMPANY_INFO } from "@/lib/content"

export function SiteFooter() {
  return (
    <footer className="bg-[#000000] text-stone-400 py-24 border-t border-stone-100/5 relative overflow-hidden">
      <div className="container mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-stone-300 font-serif text-lg tracking-tight">
              {COMPANY_INFO.name}
            </p>
            <p className="text-stone-500 text-sm font-light">
              Emotional Intelligence for Digital World
            </p>
          </div>

          <div className="flex gap-8">
            {/* Add your footer links here if needed */}
          </div>

          <p className="text-stone-600 text-xs font-mono tracking-wider">
            © 2025 LAMDAMPD. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
