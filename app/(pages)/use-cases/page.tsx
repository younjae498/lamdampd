import Image from "next/image";
import { Car, Home, Gamepad } from "lucide-react";
import { AlertPictogram, MoonStarsPictogram, MusicNotePictogram, SunRisePictogram, UsersPictogram, GhostPictogram, ClapperboardPictogram, BookOpenPictogram } from "@/components/ui/pictograms";

export default function UseCasesPage() {
   return (
      <div className="min-h-screen bg-background text-foreground selection:bg-prism-orange/30 font-sans overflow-x-hidden pt-24">

         {/* HERO */}
         <section className="px-6 md:px-12 lg:px-24 mb-32 max-md:mb-8 min-h-[70vh] flex items-center">
            <div className="max-w-5xl">
               <span className="text-prism-orange font-mono text-sm tracking-widest uppercase mb-6 block">
                  Future Vision
               </span>
               <h1 className="text-6xl md:text-8xl font-black leading-[0.95] mb-16 max-md:mb-4 max-md:text-4xl" style={{ letterSpacing: '-0.015em' }}>
                  LAMDAMPD와
                  <br />
                  함께하는
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-blue to-prism-green">
                     미래
                  </span>
               </h1>
               <p className="text-2xl text-muted-foreground font-light leading-relaxed">
                  우리의 기술로 구현 가능한 새로운 일상을 제안합니다.
                  <br />
                  아직 닿지 않은, 하지만 곧 경험하게 될 감정 기술의 확장성.
               </p>
            </div>
         </section>

         {/* VERTICAL 1: ADAPTIVE MOBILITY */}
         <section className="py-24 max-md:mb-8 max-md:py-8 bg-card/30 border-y border-border">
            <div className="px-6 md:px-12 lg:px-24">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border">
                     <Image
                        src="/images/usecase-car.png"
                        alt="Adaptive Mobility"
                        fill
                        className="object-cover"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
                     <div className="absolute bottom-0 left-0 right-0 p-8">
                        <span className="px-3 py-1 bg-prism-orange/20 backdrop-blur border border-prism-orange/50 rounded-full text-xs text-prism-orange font-bold uppercase">
                           Adaptive Mobility
                        </span>
                     </div>
                  </div>

                  <div>
                     <div className="flex items-center gap-6 mb-8">
                        <Car size={64} className="text-foreground" />
                        <h2 className="text-6xl font-bold max-md:text-2xl" style={{ letterSpacing: '-0.02em' }}>적응형 모빌리티</h2>
                     </div>
                     <p className="text-xl text-muted-foreground mb-8">
                        도로 위에서 당신을 가장 잘 이해하는 움직이는 성소(Sanctuary)
                     </p>
                  </div>
               </div>

               <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 max-md:gap-2">
                  <div className="bg-card border border-border rounded-2xl p-8 hover:border-red-500 transition-colors group max-md:p-3">
                     <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
                        <AlertPictogram size={36} className="text-red-500" />
                     </div>
                     <h3 className="text-2xl font-bold mb-4">로드 레이지 예방</h3>
                     <p className="text-muted-foreground text-sm mb-6">
                        교통 체증으로 인한 운전자의 스트레스 스파이크를 실시간으로 감지하여 사고 위험을 원천 차단
                     </p>
                     <div className="text-xs text-muted-foreground space-y-2 border-t border-border pt-4">
                        <div>• GSR & 호흡 패턴 분석</div>
                        <div>• 실내 온도 조절 & 진정 음악</div>
                     </div>
                  </div>

                  <div className="bg-card border border-border rounded-2xl p-8 hover:border-blue-500 transition-colors group max-md:p-3">
                     <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                        <MoonStarsPictogram size={36} className="text-blue-500" />
                     </div>
                     <h3 className="text-2xl font-bold mb-4">졸음 & 활력 관리</h3>
                     <p className="text-muted-foreground text-sm mb-6">
                        각성 상태를 부드럽게 끌어올려 졸음 운전 방지. 기존의 시끄러운 경고를 넘어선 섬세한 개입
                     </p>
                     <div className="text-xs text-muted-foreground space-y-2 border-t border-border pt-4">
                        <div>• 눈꺼풀 떨림 & 시선 고정 측정</div>
                        <div>• 산소 공급 & 시트 진동</div>
                     </div>
                  </div>

                  <div className="bg-card border border-border rounded-2xl p-8 hover:border-purple-500 transition-colors group max-md:p-3">
                     <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
                        <MusicNotePictogram size={36} className="text-purple-500" />
                     </div>
                     <h3 className="text-2xl font-bold mb-4">탑승객 버블</h3>
                     <p className="text-muted-foreground text-sm mb-6">
                        좌석별 독립된 사운드 존과 조명 제공. 각자의 감정 상태에 맞춘 개인화된 공간
                     </p>
                     <div className="text-xs text-muted-foreground space-y-2 border-t border-border pt-4">
                        <div>• 음성 톤 & 표정 인식</div>
                        <div>• 지향성 스피커 & 개별 조명</div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* VERTICAL 2: AMBIENT HOME */}
         <section className="py-24 mb-32 px-6 md:px-12 lg:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
               <div>
                  <div className="flex items-center gap-6 mb-8">
                     <Home size={64} className="text-foreground" />
                     <h2 className="text-6xl font-bold max-md:text-2xl" style={{ letterSpacing: '-0.02em' }}>앰비언트 홈</h2>
                  </div>
                  <p className="text-xl text-muted-foreground mb-8">
                     명령어 없이 공기처럼 스며드는 케어
                  </p>
               </div>

               <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border">
                  <Image
                     src="/images/future-home-hq.png"
                     alt="Ambient Home"
                     fill
                     className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                     <span className="px-3 py-1 bg-prism-blue/20 backdrop-blur border border-prism-blue/50 rounded-full text-xs text-prism-blue font-bold uppercase">
                        Ambient Home
                     </span>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 max-md:gap-2">
               <div className="border border-border rounded-2xl p-8 bg-card hover:border-yellow-500 transition-colors max-md:p-3">
                  <SunRisePictogram size={48} className="mb-6 text-yellow-500" />
                  <h3 className="text-2xl font-bold mb-4">침묵의 환영</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                     발걸음 무게와 한숨 소리로 피로도를 감지.
                     따뜻한 캔들라이트로 자동 전환.
                  </p>
               </div>

               <div className="border border-border rounded-2xl p-8 bg-card hover:border-green-500 transition-colors max-md:p-3">
                  <UsersPictogram size={48} className="mb-6 text-green-500" />
                  <h3 className="text-2xl font-bold mb-4">가족 조화</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                     대화 속 긴장감을 감지하여
                     환경을 통해 감정을 중재하는 공간적 넛지.
                  </p>
               </div>

               <div className="border border-border rounded-2xl p-8 bg-card hover:border-purple-500 transition-colors max-md:p-3">
                  <MoonStarsPictogram size={48} className="mb-6 text-purple-500" />
                  <h3 className="text-2xl font-bold mb-4">깊은 수면 케어</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                     심박수 분석으로 수면 유도 주파수를 미세하게 재생.
                     호흡을 편안하게 만드는 습도 조절.
                  </p>
               </div>
            </div>
         </section>

         {/* VERTICAL 3: INTERACTIVE CONTENT */}
         <section className="mb-32 px-6 md:px-12 lg:px-24 py-24 bg-card/30 border-y border-border">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
               <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border">
                  <Image
                     src="/images/glass-brain.png"
                     alt="Interactive Content"
                     fill
                     className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                     <span className="px-3 py-1 bg-prism-violet/20 backdrop-blur border border-prism-violet/50 rounded-full text-xs text-prism-violet font-bold uppercase">
                        Interactive Content
                     </span>
                  </div>
               </div>

               <div>
                  <div className="flex items-center gap-6 mb-8">
                     <Gamepad size={64} className="text-foreground" />
                     <h2 className="text-6xl font-bold max-md:text-2xl" style={{ letterSpacing: '-0.02em' }}>반응형 스토리텔링</h2>
                  </div>
                  <p className="text-xl text-muted-foreground mb-8">
                     당신의 심장박동이 곧 스토리의 전개가 됩니다
                  </p>
               </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 max-md:gap-2">
               <div className="border border-border rounded-2xl p-8 bg-card hover:border-red-500 transition-colors max-md:p-3">
                  <GhostPictogram size={48} className="mb-6 text-red-500" />
                  <h3 className="text-2xl font-bold mb-4">적응형 호러</h3>
                  <p className="text-muted-foreground text-sm">
                     심박수가 평온하면 점프 스케어 빈도를 높이고 조명을 더 어둡게 조절
                  </p>
               </div>

               <div className="border border-border rounded-2xl p-8 bg-card hover:border-pink-500 transition-colors max-md:p-3">
                  <ClapperboardPictogram size={48} className="mb-6 text-pink-500" />
                  <h3 className="text-2xl font-bold mb-4">인터랙티브 시네마</h3>
                  <p className="text-muted-foreground text-sm">
                     안타까워하는 표정을 지으면 주인공이 용기를 얻고 위기를 극복
                  </p>
               </div>

               <div className="border border-border rounded-2xl p-8 bg-card hover:border-blue-500 transition-colors max-md:p-3">
                  <BookOpenPictogram size={48} className="mb-6 text-blue-500" />
                  <h3 className="text-2xl font-bold mb-4">공감형 튜터</h3>
                  <p className="text-muted-foreground text-sm">
                     미간을 찌푸리거나 하품하는 순간을 포착하여 학습 속도 조절
                  </p>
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
