import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-prism-orange/30 font-sans overflow-x-hidden pt-24">

      {/* HERO */}
      <section className="px-6 md:px-12 lg:px-24 mb-32 min-h-[70vh] flex items-center">
        <div className="max-w-5xl">
          <span className="text-prism-orange font-mono text-sm tracking-widest uppercase mb-6 block">
            About LMPD
          </span>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.85] mb-16">
            감정을
            <br />
            이해하고
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-blue to-prism-violet">
              추적하는
            </span>
          </h1>

          <blockquote className="text-3xl md:text-4xl font-light text-muted-foreground leading-relaxed border-l-4 border-prism-orange pl-8">
            "단순한 분석을 넘어,
            <br />
            변화를 감지하고
            <br />
            개입하기 전에 골든타임을 확보합니다."
          </blockquote>
        </div>
      </section>

      {/* 현재 상태 - MVP */}
      <section className="px-6 md:px-12 lg:px-24 mb-32 py-24 bg-card/50 border-y border-border">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-prism-orange font-mono text-sm tracking-widest uppercase mb-4 block">
              Current Status
            </span>
            <h2 className="text-5xl font-bold mb-8">데이터 엔진 구축 중</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              감정 분석 AI 모듈의 핵심 엔진인 MVP를 개발하고 있으며,
              실제 사용자 데이터를 확보하기 위해 심리 테스트 서비스를 운영 중입니다.
            </p>
            <div className="space-y-4">
              <div className="p-6 bg-card border border-border rounded-xl hover:border-green-500/50 transition-colors">
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Layer 2 완료
                </h4>
                <p className="text-sm text-muted-foreground">감정 벡터 데이터 엔진 구축 완료. 챗봇 모듈 구현 준비 완료.</p>
              </div>
              <div className="p-6 bg-card border border-border rounded-xl hover:border-blue-500/50 transition-colors">
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                  실사용자 데이터 확보
                </h4>
                <p className="text-sm text-muted-foreground">심리 테스트를 통한 자연 유입 및 고품질 라벨링 데이터 수집 중.</p>
              </div>
            </div>
          </div>

          <div className="relative aspect-square border border-border rounded-2xl overflow-hidden bg-gradient-to-br from-prism-blue/10 to-prism-violet/10">
            <Image
              src="/images/molecular-hero.png"
              alt="MVP Development"
              fill
              className="object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <span className="px-3 py-1 bg-prism-violet/20 backdrop-blur border border-prism-violet/50 rounded-full text-xs text-prism-violet font-bold uppercase">
                MVP Stage
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 팀 구성 */}
      <section className="px-6 md:px-12 lg:px-24 mb-32">
        <div className="mb-16">
          <h2 className="text-6xl font-bold mb-6">핵심 팀</h2>
          <p className="text-xl text-muted-foreground">
            각 분야의 전문성을 갖춘 4명의 핵심 인력이 MVP 개발 및 초기 검증을 주도하고 있습니다
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="group border border-border rounded-xl p-8 bg-card hover:bg-muted/50 transition-colors">
            <div className="w-20 h-20 bg-gradient-to-br from-prism-orange/20 to-prism-violet/20 rounded-full mb-6 flex items-center justify-center text-4xl font-black group-hover:scale-110 transition-transform">
              M
            </div>
            <div className="text-xs text-prism-orange uppercase tracking-widest mb-2 font-mono">ML Lead</div>
            <h3 className="text-xl font-bold mb-4">Machine Learning</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• 6차원 벡터 모델 설계</li>
              <li>• 멀티모달 데이터 학습</li>
              <li>• 감정 지문 알고리즘</li>
            </ul>
          </div>

          <div className="group border border-border rounded-xl p-8 bg-card hover:bg-muted/50 transition-colors">
            <div className="w-20 h-20 bg-gradient-to-br from-prism-blue/20 to-prism-green/20 rounded-full mb-6 flex items-center justify-center text-4xl font-black group-hover:scale-110 transition-transform">
              B
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-widest mb-2 font-mono">Backend Lead</div>
            <h3 className="text-xl font-bold mb-4">Backend Engineer</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• API 모듈 아키텍처</li>
              <li>• 대용량 트래픽 처리</li>
              <li>• 데이터 보안/암호화</li>
            </ul>
          </div>

          <div className="group border border-border rounded-xl p-8 bg-card hover:bg-muted/50 transition-colors">
            <div className="w-20 h-20 bg-gradient-to-br from-prism-violet/20 to-prism-red/20 rounded-full mb-6 flex items-center justify-center text-4xl font-black group-hover:scale-110 transition-transform">
              F
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-widest mb-2 font-mono">Frontend Lead</div>
            <h3 className="text-xl font-bold mb-4">Frontend Engineer</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• B2C 앱 UX/UI 구현</li>
              <li>• B2B 대시보드 개발</li>
              <li>• 시각화 차트 연동</li>
            </ul>
          </div>

          <div className="group border border-border rounded-xl p-8 bg-card hover:bg-muted/50 transition-colors">
            <div className="w-20 h-20 bg-gradient-to-br from-prism-green/20 to-prism-orange/20 rounded-full mb-6 flex items-center justify-center text-4xl font-black group-hover:scale-110 transition-transform">
              P
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-widest mb-2 font-mono">Product Owner</div>
            <h3 className="text-xl font-bold mb-4">Product Manager</h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• 서비스 로드맵 관리</li>
              <li>• 심리 콘텐츠 기획</li>
              <li>• 데이터 라벨링 검수</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 연구 중심 문화 */}
      <section className="px-6 md:px-12 lg:px-24 mb-32 bg-card/50 py-24 border-y border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">연구 중심 문화</h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-12">
            빠른 출시보다 깊이 있는 탐구를 지향합니다.
            <br />
            매주 Paper Reading과 심리학 스터디를 통해 인간에 대한 이해를 넓힙니다.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-6 border border-border rounded-xl bg-card">
              <div className="text-5xl font-bold mb-2">15+</div>
              <div className="text-xs text-muted-foreground uppercase">논문 발표</div>
            </div>
            <div className="p-6 border border-border rounded-xl bg-card">
              <div className="text-5xl font-bold mb-2">4</div>
              <div className="text-xs text-muted-foreground uppercase">특허</div>
            </div>
            <div className="p-6 border border-border rounded-xl bg-card">
              <div className="text-5xl font-bold mb-2">80<span className="text-xl">%</span></div>
              <div className="text-xs text-muted-foreground uppercase">박사/석사 비율</div>
            </div>
            <div className="p-6 border border-border rounded-xl bg-card">
              <div className="text-5xl font-bold mb-2">2025</div>
              <div className="text-xs text-muted-foreground uppercase">설립</div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 border-t border-border bg-card/30 text-center">
        <p className="text-muted-foreground">© 2025 LAMDAMPD. All rights reserved.</p>
      </footer>
    </div>
  );
}
