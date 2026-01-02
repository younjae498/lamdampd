import { COMPANY_INFO } from "@/lib/content"

export function SiteFooter() {
  return (
    <footer className="py-0 px-8 max-md:py-6">
      <div className="container mx-auto flex flex-row max-md:flex-col items-center justify-between gap-4 h-24 max-md:h-auto">
        <p className="text-balance text-left max-md:text-center text-sm leading-loose text-muted-foreground">
          © 2025 {COMPANY_INFO.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
