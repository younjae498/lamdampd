import Image from "next/image";
import Link from "next/link";
import { Heart, Shield, Users } from "lucide-react";

export default function ImpactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-prism-orange/30 font-sans overflow-x-hidden pt-24">

      {/* HERO */}
      <section className="px-6 md:px-12 lg:px-24 mb-32 min-h-[70vh] flex items-center">
        <div className="max-w-5xl">
          <span className="text-prism-orange font-mono text-sm tracking-widest uppercase mb-6 block">
            Social Impact
          </span>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.85] mb-16">
            안전하고
            <br />
            건강한
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-green to-prism-blue">
              생태계
            </span>
          </h1>
          <p className="text-2xl text-muted-foreground font-light leading-relaxed">
            차가운 네트워크 위에 신뢰를 재건합니다.
            <br />
            디지털 공간에서도 따뜻한 공감이 흐르도록.
          </p>
        </div>
      </section>

      {/* 사회적 임팩트 */}
      <section className="px-6 md:px-12 lg:px-24 mb-32 bg-card/50 py-24 border-y border-border">
        <div className="max-w-4xl mx-auto space-y-16">
          {/* Essay 1 */}
          <div className="group">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-muted p-3 rounded-full group-hover:bg-prism-blue/20 transition-colors">
                <Users className="text-foreground" />
              </div>
              <h2 className="text-4xl font-bold">맥락 복원</h2>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              온라인 혐오와 갈등의 대부분은 '맥락의 부재'에서 시작됩니다.
              LMPD의 기술은 텍스트에 감정의 메타데이터를 부여하여 불필요한 오해와 갈등을 예방합니다.
            </p>
          </div>

          {/* Essay 2 */}
          <div className="group">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-muted p-3 rounded-full group-hover:bg-prism-orange/20 transition-colors">
                <Heart className="text-prism-orange" />
              </div>
              <h2 className="text-4xl font-bold">디지털 치료제</h2>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              우울증과 번아웃은 현대의 전염병입니다.
              LMPD는 스마트폰과 워치를 '마음 건강 지킴이'로 변화시켜
              병원에 가기 전, 일상 속에서 가장 가까운 심리 케어 솔루션을 제공합니다.
            </p>
          </div>

          {/* Essay 3 */}
          <div className="group">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-muted p-3 rounded-full group-hover:bg-yellow-500/20 transition-colors">
                <Shield className="text-yellow-400" />
              </div>
              <h2 className="text-4xl font-bold">자폐 스펙트럼을 위한 기술</h2>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              감정을 읽는 데 어려움을 겪는 자폐 스펙트럼(ASD) 아동들에게,
              LMPD의 안경은 세상과 소통하는 창이 됩니다.
              기술을 통해 공감의 장벽을 허물고, 누구나 평등하게 감정을 나눌 수 있는 세상을 꿈꿉니다.
            </p>
          </div>
        </div>
      </section>

      {/* 윤리적 AI */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-6xl font-bold mb-12 text-center">
            책임 있는 AI
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="border-l-4 border-prism-orange pl-6 py-2">
              <h4 className="text-2xl font-bold mb-4">프라이버시</h4>
              <p className="text-muted-foreground">
                감정은 가장 내밀한 정보.
                Privacy-by-Design 원칙 적용.
              </p>
            </div>
            <div className="border-l-4 border-border pl-6 py-2">
              <h4 className="text-2xl font-bold mb-4">다양성</h4>
              <p className="text-muted-foreground">
                문화적 차이를 고려한
                Global Diversity 데이터셋.
              </p>
            </div>
            <div className="border-l-4 border-border pl-6 py-2">
              <h4 className="text-2xl font-bold mb-4">투명성</h4>
              <p className="text-muted-foreground">
                설명 가능한 AI (XAI)로
                판단 근거를 투명하게 제시.
              </p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-2xl text-muted-foreground italic mb-8">
              "미래 시장에서 기업의 경쟁력은
              <br />
              <strong>윤리적 신뢰도</strong>가 될 것입니다."
            </p>
            <Link
              href="/contact"
              className="inline-flex py-4 px-12 border-2 border-prism-orange text-prism-orange font-bold uppercase hover:bg-prism-orange hover:text-black transition-all text-sm rounded-lg"
            >
              파트너십 문의하기
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 border-t border-border bg-card text-center">
        <p className="text-muted-foreground">© 2025 LAMDAMPD. All rights reserved.</p>
      </footer>
    </div>
  );
}
