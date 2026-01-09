import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { COMPANY_INFO } from "@/lib/content"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden py-32 text-center bg-[#0c0a09]">
      {/* Background Ambience */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-stone-500/5 blur-[100px] rounded-full pointer-events-none" />
      </div>

      <div className="container mx-auto relative z-10 flex flex-col items-center gap-8 animate-in fade-in zoom-in duration-1000">

        {/* Top "Tag" Style */}
        <span className="text-sm font-medium tracking-[0.2em] text-amber-500 uppercase mb-4 font-mono">
          Neural Prism™ Analysis
        </span>

        {/* Main Headline */}
        <h1 className="flex flex-col items-center justify-center text-5xl font-serif tracking-tight text-stone-100 sm:text-7xl md:text-8xl lg:text-9xl leading-tight">
          <span className="mb-2">보이지 않는 마음을,</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-stone-200 via-amber-200 to-stone-400">
            데이터로 읽다.
          </span>
        </h1>

        <div className="w-px h-24 bg-gradient-to-b from-stone-100/20 to-transparent my-4" />

        <p className="max-w-[42rem] text-lg text-stone-400 sm:text-xl sm:leading-relaxed font-light tracking-wide font-sans">
          감정을 이미지로 변환하여 추적하는<br />
          <span className="text-stone-200 font-normal">감정 이해 솔루션</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-6 mt-12">
          <Button size="lg" className="h-14 px-10 text-lg rounded-full bg-stone-100 text-stone-900 hover:bg-amber-500 hover:text-white transition-all duration-300 font-medium font-sans" asChild>
            <Link href="/technology">기술 알아보기</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
