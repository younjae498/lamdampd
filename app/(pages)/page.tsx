'use client';

import { HeroSection } from "@/components/hero/HeroSection";
import { TechSection } from "@/components/tech/TechSection";
import { UseCasesSection } from "@/components/features/UseCasesSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { IdentitySection } from "@/components/sections/IdentitySection";
import { EthicalModelSection } from "@/components/sections/EthicalModelSection";
import { RoadmapSection } from "@/components/sections/RoadmapSection";
import { MarketValueSection } from "@/components/sections/MarketValueSection";
import { CompetitiveAdvantagesSection } from "@/components/sections/CompetitiveAdvantagesSection";
import { VisualTechSection } from "@/components/sections/VisualTechSection";
import { SocialImpactSection } from "@/components/sections/SocialImpactSection";
import { TestsExperienceSection } from "@/components/sections/TestsExperienceSection";
import { PartnershipCTASection } from "@/components/sections/PartnershipCTASection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <HeroSection />

      {/* 1.1 Experience: Tests & Labs (Directly under Hero for engagement) */}
      <TestsExperienceSection />

      {/* 1.2 Visual Tech: Real-time Data Stream (Results of the tests) */}
      <VisualTechSection />

      {/* 1.5. Identity Section */}
      <IdentitySection />

      {/* 2. Problem: The Grey Zone */}
      <ProblemSection />

      {/* 3. Technology: Precision of Soul / Neural Prism */}
      <TechSection />

      {/* 5. Use Cases: Mobility, Home, Content Scenarios */}
      <UseCasesSection />

      {/* 6. Ethical Model: Trust & API Focus */}
      <EthicalModelSection />

      {/* 7. Competitive Advantage: Tech Dominance */}
      <CompetitiveAdvantagesSection />

      {/* 8. Impact: Social Ecosystem (Photos) */}
      <SocialImpactSection />

      {/* 9. Market Value: Global Growth */}
      <MarketValueSection />

      {/* 10. Roadmap: The 3-Step Strategy */}
      <RoadmapSection />

      {/* 12. Partnership: The 3 CTA Cards (Visuals) */}
      <PartnershipCTASection />

      {/* Footer Call to Action Area */}
      <section className="py-24 px-4 text-center bg-[#01040f] border-t border-white/5 overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/5 blur-[100px] rounded-full" />

        <div className="relative z-10">
          <div className="mb-12 relative w-16 h-16 mx-auto opacity-40 hover:opacity-100 transition-opacity">
            <img src="/images/logo-glass.jpg" className="w-full h-full object-contain rounded-full shadow-2xl" alt="LMPD Glass Logo" />
          </div>
          <h2 className="text-3xl font-serif text-white mb-6">Start Your Journey</h2>
          <p className="text-gray-500 mb-12 font-light">당신의 감정, 그 첫 번째 색을 찾아보세요.</p>

          <div className="flex flex-col items-center gap-6">
            <p className="text-gray-500 text-xs font-mono tracking-widest">
              LMPD Labs. Seoul, Republic of Korea.
            </p>
            <p className="text-gray-700 text-[10px] font-mono">
              © 2025 All Rights Reserved. | johan.yu@lamdampd.com
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
