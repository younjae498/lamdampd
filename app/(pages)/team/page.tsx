import Image from "next/image";

export default function TeamPage() {
  const team = [
    {
      role: "ML Lead",
      name: "Machine Learning Lead",
      bio: "6차원 벡터 모델 설계 및 멀티모달 데이터 학습 주도"
    },
    {
      role: "Backend Lead",
      name: "Backend Engineer",
      bio: "서버 & API 구축 및 대용량 트래픽 처리"
    },
    {
      role: "Frontend Lead",
      name: "Frontend Engineer",
      bio: "서비스/대시보드 개발 및 시각화 차트 연동"
    },
    {
      role: "Product Owner",
      name: "Product Manager",
      bio: "서비스 로드맵 관리 및 심리 콘텐츠 기획"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-prism-orange/30 font-sans overflow-x-hidden pt-24">

      {/* HERO */}
      <section className="px-6 md:px-12 lg:px-24 mb-32 min-h-[70vh] flex items-center">
        <div className="max-w-5xl">
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.85] mb-16">
            ARCHITECTS
            <br />
            OF
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-violet to-prism-blue">
              EMOTION
            </span>
          </h1>
          <p className="text-2xl text-muted-foreground font-light leading-relaxed">
            공학자이기 이전에 인본주의자입니다.
            <br />
            차가운 코드를 통해 가장 따뜻한 가치를 만들어냅니다.
          </p>
        </div>
      </section>

      {/* TEAM GRID */}
      <section className="px-6 md:px-12 lg:px-24 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="group border border-border rounded-xl p-8 bg-card hover:bg-muted/50 transition-colors">
              <div className="w-20 h-20 bg-gradient-to-br from-prism-orange/20 to-prism-violet/20 rounded-full mb-6 flex items-center justify-center text-4xl font-black group-hover:scale-110 transition-transform">
                {member.name[0]}
              </div>
              <div className="text-xs text-prism-orange uppercase tracking-widest mb-2 font-mono">{member.role}</div>
              <h3 className="text-xl font-bold mb-4">{member.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CULTURE */}
      <section className="px-6 md:px-12 lg:px-24 mb-32 bg-card/50 py-24 border-y border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">Research-Driven Culture</h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-12">
            빠른 출시보다 깊이 있는 탐구를 지향합니다.
            <br />
            매주 Paper Reading과 심리학 스터디를 통해 인간에 대한 이해를 넓힙니다.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-6 border border-border rounded-xl bg-card">
              <div className="text-5xl font-bold mb-2">15+</div>
              <div className="text-xs text-muted-foreground uppercase">Papers Published</div>
            </div>
            <div className="p-6 border border-border rounded-xl bg-card">
              <div className="text-5xl font-bold mb-2">4</div>
              <div className="text-xs text-muted-foreground uppercase">Patents</div>
            </div>
            <div className="p-6 border border-border rounded-xl bg-card">
              <div className="text-5xl font-bold mb-2">80<span className="text-xl">%</span></div>
              <div className="text-xs text-muted-foreground uppercase">PhD/MS Ratio</div>
            </div>
            <div className="p-6 border border-border rounded-xl bg-card">
              <div className="text-5xl font-bold mb-2">2025</div>
              <div className="text-xs text-muted-foreground uppercase">Founded</div>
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
