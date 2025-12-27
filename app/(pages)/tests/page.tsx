import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

export default function TestsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-prism-violet/30 pt-24">

      <section className="px-6 md:px-12 lg:px-24 mb-32">
        <span className="text-prism-orange font-mono text-sm tracking-widest uppercase mb-6 block">
          Playground
        </span>
        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-[1.0]">
          Explore your<br />
          <span className="text-muted-foreground">Mind.</span>
        </h1>
        <p className="text-xl text-muted-foreground font-light leading-relaxed mb-8 border-l-2 border-border pl-6 max-w-2xl">
          딱딱한 설문조사가 아닙니다. <br />
          몰입감 있는 경험(Journey)을 통해 당신의 심해를 탐험해보세요.
        </p>
      </section>

      <div className="px-6 md:px-12 lg:px-24 grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
        {/* Card 1 */}
        <Link href="https://perma.lamdampd.com" target="_blank" className="group block relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden border border-border shadow-lg">
          <Image src="/images/test-sea.png" alt="Sea" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors" />
          <div className="absolute top-8 right-8 z-20">
            <span className="text-xs font-bold text-white uppercase tracking-wider">Play Now</span>
          </div>
          <div className="absolute bottom-0 left-0 p-8 w-full z-20">
            <div className="flex justify-between items-end">
              <div>
                <h3 className="text-3xl font-bold text-white mb-2">나의 바다를 찾아서</h3>
                <p className="text-neutral-300">긍정 심리학(PERMA) 기반 성향 분석</p>
              </div>
              <ArrowRight className="text-white transform group-hover:translate-x-2 transition-transform" size={32} />
            </div>
          </div>
        </Link>

        {/* Card 2 */}
        <Link href="https://prism.lamdampd.com" target="_blank" className="group block relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden border border-border ring-1 ring-prism-orange/50 shadow-lg">
          <Image src="/images/test-prism.png" alt="Prism" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors" />
          <div className="absolute top-8 right-8 z-20">
            <span className="bg-prism-orange text-black px-3 py-1 rounded-full text-xs font-bold uppercase">
              Hot
            </span>
          </div>
          <div className="absolute bottom-0 left-0 p-8 w-full z-20">
            <div className="flex justify-between items-end">
              <div>
                <h3 className="text-3xl font-bold text-white mb-2 font-mono">PRISM Connection</h3>
                <p className="text-neutral-300">감정 스펙트럼 ID 발급 (Beta)</p>
              </div>
              <ExternalLink className="text-white transform group-hover:translate-x-2 transition-transform" size={32} />
            </div>
          </div>
        </Link>
      </div>

      <footer className="py-20 border-t border-border bg-card text-center">
        <p className="text-muted-foreground">© 2024 LAMDAMPD. All rights reserved.</p>
      </footer>

    </div>
  );
}
