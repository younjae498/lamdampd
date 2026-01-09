'use client';

import Image from "next/image";
import { Network, Cpu, Zap, Activity, Layers, Database, Bell, TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";
import { EyePictogram, SoundPictogram, MessagePictogram, HeartbeatPictogram } from "@/components/ui/pictograms";
import SystemMonitor from "@/components/system-monitor";
import { SolutionStepsSection } from "@/components/sections/SolutionStepsSection";

export default function TechnologyPage() {
   // PESMA Image Cycling
   const pesmaImages = [
      '/assets/pesma/pesma-7.png',
      '/assets/pesma/pesma-8.png',
      '/assets/pesma/pesma-9.png',
      '/assets/pesma/pesma-11.png'
   ];

   const [currentImageIndex, setCurrentImageIndex] = useState(0);

   useEffect(() => {
      const interval = setInterval(() => {
         setCurrentImageIndex((prev) => (prev + 1) % pesmaImages.length);
      }, 2000);

      return () => clearInterval(interval);
   }, [pesmaImages.length]);

   return (
      <div className="min-h-screen bg-background text-foreground selection:bg-prism-orange/30 font-sans overflow-x-hidden pt-24">

         {/* HERO - Neural Prism */}
         <section className="px-6 md:px-12 lg:px-24 mb-32 max-md:mb-8 min-h-[80vh] flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
               <div>
                  <span className="text-prism-orange font-mono text-sm tracking-widest uppercase mb-6 block">
                     Core Technology
                  </span>
                  <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.85] mb-12 max-md:mb-4 max-md:text-4xl">
                     NEURAL
                     <br />
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-orange to-prism-violet">
                        PRISM™
                     </span>
                  </h1>

                  <p className="text-2xl text-muted-foreground font-light leading-relaxed mb-12">
                     비정형 감정 데이터를
                     <br />
                     <span className="text-foreground font-medium">Vision Learning</span> 가능한
                     <br />
                     고해상도 다차원 이미지로 변환합니다
                  </p>
               </div>

               <div className="relative aspect-square">
                  <div className="relative w-full h-full animate-[float_8s_ease-in-out_infinite]">
                     <Image
                        src="/images/tech-neural.png"
                        alt="Neural Network"
                        fill
                        className="object-contain drop-shadow-[0_0_100px_rgba(255,165,0,0.3)]"
                        priority
                     />
                  </div>
               </div>
            </div>
         </section>

         {/* 6DL - 핵심 기술 */}
         <section className="py-24 max-md:py-8 px-6 md:px-12 lg:px-24 bg-card/50 border-y border-border">
            <div className="mb-16">
               <h2 className="text-6xl font-bold mb-6 max-md:text-2xl">6DL (6-Directory Layer) 연산</h2>
               <p className="text-xl text-muted-foreground max-w-3xl">
                  단순한 감정 분류를 넘어, <strong>행동지향(Behavioral)</strong>, <strong>인지성능(Cognitive)</strong>, <strong>심리상태(Psychology)</strong>를
                  <br />
                  6개의 독립 레이어로 적층하여 실시간 동시 연산합니다.
               </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
               <div className="bg-card border border-border p-8 max-md:p-3 rounded-xl hover:border-prism-orange transition-colors group">
                  <Activity className="text-prism-orange mb-6 w-12 h-12 group-hover:scale-110 transition-transform" />
                  <h4 className="text-2xl font-bold mb-3">Behavioral Orientation</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-2">행동 지향성 및 충동 조절</p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                     <li>• Action Tendency (행동 경향성)</li>
                     <li>• Impulse Control (충동 조절)</li>
                     <li>• Social Interaction (사회적 상호작용)</li>
                  </ul>
               </div>

               <div className="bg-card border border-border p-8 max-md:p-3 rounded-xl hover:border-blue-500 transition-colors group">
                  <Cpu className="text-blue-500 mb-6 group-hover:scale-110 transition-transform" size={48} />
                  <h4 className="text-2xl font-bold mb-3">Cognitive Performance</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-2">인지 처리 및 판단 능력</p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                     <li>• Attention Span (주의 집중력)</li>
                     <li>• Processing Speed (정보 처리 속도)</li>
                     <li>• Decision Making (의사결정 패턴)</li>
                  </ul>
               </div>

               <div className="bg-card border border-border p-8 max-md:p-3 rounded-xl hover:border-green-500 transition-colors group">
                  <Layers className="text-green-500 mb-6 w-12 h-12 group-hover:scale-110 transition-transform" />
                  <h4 className="text-2xl font-bold mb-3">Psychological State</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-2">심리 및 정서 상태 (PESMA)</p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                     <li>• Emotional Valence (정서가)</li>
                     <li>• Stress & Resilience (회복 탄력성)</li>
                     <li>• Mood Stability (기분 안정성)</li>
                  </ul>
               </div>
            </div>
         </section>

         {/* 멀티모달 입력 */}
         <section className="mt-32 py-24 max-md:mt-16 max-md:py-8 px-6 md:px-12 lg:px-24">
            <div className="mb-16">
               <h2 className="text-6xl font-bold mb-6 max-md:text-2xl">4-Channel 멀티모달 퓨전</h2>
               <p className="text-xl text-muted-foreground mb-4">
                  4가지 <strong>입력 신호(Input Signal)</strong>를 동시 연산하여 불확실성을 최소화하는 퓨전 아키텍처
               </p>
               <div className="p-4 bg-prism-violet/10 border border-prism-violet/20 rounded-lg inline-block">
                  <p className="text-sm text-prism-violet font-semibold">
                     * 6DL (6-Directory Layer) Parallel Computing
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                     행동지향, 인지성능, 심리 데이터를 6개의 독립 레이어로 적층(Stacking)하여<br />
                     다중 차원의 데이터를 실시간 동시 연산 처리합니다.
                  </p>
               </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
               <div className="p-6 max-md:p-3 bg-card border border-border rounded-xl">
                  <EyePictogram size={48} className="mb-4 text-prism-blue" />
                  <h4 className="font-bold mb-2">Visual Input Signal</h4>
                  <p className="text-sm text-muted-foreground mb-4 font-mono">Facial Action Coding System</p>
                  <ul className="text-xs text-muted-foreground space-y-2">
                     <li className="flex items-start gap-2">
                        <span className="text-prism-blue">•</span> AU(Action Unit) 단위 근육 분석
                     </li>
                     <li className="flex items-start gap-2">
                        <span className="text-prism-blue">•</span> Gaze Tracking (시선 추적)
                     </li>
                     <li className="flex items-start gap-2">
                        <span className="text-prism-blue">•</span> rPPG 비접촉 심박 측정
                     </li>
                  </ul>
               </div>

               <div className="p-6 max-md:p-3 bg-card border border-border rounded-xl">
                  <SoundPictogram size={48} className="mb-4 text-prism-orange" />
                  <h4 className="font-bold mb-2">Audio Input Signal</h4>
                  <p className="text-sm text-muted-foreground mb-4 font-mono">Prosodic Features</p>
                  <ul className="text-xs text-muted-foreground space-y-2">
                     <li className="flex items-start gap-2">
                        <span className="text-prism-orange">•</span> Pitch, Jitter, Shimmer 분석
                     </li>
                     <li className="flex items-start gap-2">
                        <span className="text-prism-orange">•</span> 발화 속도 및 휴지기 측정
                     </li>
                     <li className="flex items-start gap-2">
                        <span className="text-prism-orange">•</span> 비언어적 음성(한숨 등) 감지
                     </li>
                  </ul>
               </div>

               <div className="p-6 max-md:p-3 bg-card border border-border rounded-xl">
                  <MessagePictogram size={48} className="mb-4 text-prism-violet" />
                  <h4 className="font-bold mb-2">Text Input Signal</h4>
                  <p className="text-sm text-muted-foreground mb-4 font-mono">NLP & Sentiment Analysis</p>
                  <ul className="text-xs text-muted-foreground space-y-2">
                     <li className="flex items-start gap-2">
                        <span className="text-prism-violet">•</span> BERT 기반 문맥 감성 분석
                     </li>
                     <li className="flex items-start gap-2">
                        <span className="text-prism-violet">•</span> 은유 및 반어법 탐지
                     </li>
                     <li className="flex items-start gap-2">
                        <span className="text-prism-violet">•</span> 대화 의도(Intent) 분류
                     </li>
                  </ul>
               </div>

               <div className="p-6 max-md:p-3 bg-card border border-border rounded-xl">
                  <HeartbeatPictogram size={48} className="mb-4 text-prism-green" />
                  <h4 className="font-bold mb-2">Bio Input Signal</h4>
                  <p className="text-sm text-muted-foreground mb-4 font-mono">Physiological Signals</p>
                  <ul className="text-xs text-muted-foreground space-y-2">
                     <li className="flex items-start gap-2">
                        <span className="text-prism-green">•</span> HRV(심박 변이도) 스트레스 지표
                     </li>
                     <li className="flex items-start gap-2">
                        <span className="text-prism-green">•</span> GSR(피부 전도도) 각성 수준
                     </li>
                     <li className="flex items-start gap-2">
                        <span className="text-prism-green">•</span> 수면 퀄리티 및 생체 리듬
                     </li>
                  </ul>
               </div>
            </div>
         </section>

         {/* 감정 이미지화 - Vision Learning */}
         <section className="py-24 max-md:py-8 px-6 md:px-12 lg:px-24 bg-card/50 border-y border-border">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <div>
                  <h2 className="text-5xl font-bold mb-8">
                     Vision Learning
                     <br />
                     <span className="text-prism-violet">다중 레이어 2D 시각화</span>
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                     6차원 PESMA 벡터와 멀티모달 데이터를 <strong className="text-foreground">고해상도 2D 스펙트럼 이미지</strong>로 변환합니다.
                     <br />
                     숫자가 아닌 '이미지'로 학습함으로써 CNN(Convolutional Neural Network)의 강력한 패턴 인식 능력을 감정 분석에 적용합니다.
                  </p>
                  <div className="space-y-6">
                     <div className="flex gap-4">
                        <div className="w-12 h-12 bg-prism-blue/10 rounded-full flex items-center justify-center shrink-0">
                           <Layers className="text-prism-blue" />
                        </div>
                        <div>
                           <h4 className="font-bold mb-1">CNN 패턴 분류</h4>
                           <p className="text-sm text-muted-foreground">
                              ResNet 기반 아키텍처를 사용하여 비선형적이고 복잡한 감정의 패턴 분류 (Target Accuracy: 94%+)
                           </p>
                        </div>
                     </div>
                     <div className="flex gap-4">
                        <div className="w-12 h-12 bg-prism-orange/10 rounded-full flex items-center justify-center shrink-0">
                           <TrendingUp className="text-prism-orange" />
                        </div>
                        <div>
                           <h4 className="font-bold mb-1">Anomaly Detection</h4>
                           <p className="text-sm text-muted-foreground">
                              정상 범주 이미지와 다른 패턴(Drift)이 발생할 경우, 시각적 차이를 즉시 감지하여 이상 징후를 조기에 경고합니다.
                           </p>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="bg-card p-4 rounded-2xl border border-border">
                  <div className="aspect-square bg-black rounded-xl overflow-hidden relative">
                     <Image
                        src="/images/pesma-3d-single.jpg"
                        alt="Neural Prism Visualization"
                        fill
                        className="object-cover"
                     />
                     <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur px-4 py-2 rounded border border-white/10">
                        <div className="text-xs text-green-400 font-mono">Neural Prism Output Layer</div>
                        <div className="text-[10px] text-gray-400 font-mono mt-1">Target: Multi-layer Manifold Projection</div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* Technology Workflow - 4 Step Process */}
         <SolutionStepsSection />

         {/* 조기 경보 시스템 */}
         <section className="py-24 max-md:py-8 px-6 md:px-12 lg:px-24">
            <div className="grid lg:grid-cols-2 gap-16">
               <div>
                  <h2 className="text-5xl font-bold mb-8">
                     변화 감지 및
                     <br />
                     <span className="text-prism-orange">조기 경보</span>
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                     단발성 분석이 아닌, 시계열 데이터(Time-series)의 연속적인 흐름을 추적합니다.
                     LSTM 알고리즘을 통해 사용자의 감정 기준선 이탈(Drift)을 감지하고 골든타임을 확보합니다.
                  </p>

                  <div className="grid grid-cols-2 gap-6 mb-8">
                     <div className="p-6 max-md:p-3 bg-card border border-border rounded-xl">
                        <div className="text-4xl font-bold text-prism-orange mb-2">Target 94%</div>
                        <div className="text-xs text-muted-foreground">위험 감지 목표 정확도</div>
                     </div>
                     <div className="p-6 max-md:p-3 bg-card border border-border rounded-xl">
                        <div className="text-4xl font-bold text-prism-blue mb-2">Target 24h+</div>
                        <div className="text-xs text-muted-foreground">목표 선행 탐지 시간</div>
                     </div>
                  </div>

                  <ul className="space-y-6">
                     <li className="flex gap-4">
                        <Database className="text-muted-foreground mt-1 shrink-0" />
                        <div>
                           <h4 className="font-bold mb-1">장기 기억 (Long-term Memory)</h4>
                           <p className="text-sm text-muted-foreground">Vector DB를 활용하여 사용자의 장기적인 감정 히스토리를 저장하고 맥락을 유지합니다.</p>
                        </div>
                     </li>
                     <li className="flex gap-4">
                        <Bell className="text-red-500 mt-1 shrink-0" />
                        <div>
                           <h4 className="font-bold mb-1">임계치 기반 알림</h4>
                           <p className="text-sm text-muted-foreground">개인화된 Stress/Depression 임계치 초과 시, 보호자 및 전문가에게 즉시 Alert를 전송합니다.</p>
                        </div>
                     </li>
                  </ul>
               </div>

               {/* Live System Monitor Dashboard */}
               <div className="w-full">
                  <SystemMonitor />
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
