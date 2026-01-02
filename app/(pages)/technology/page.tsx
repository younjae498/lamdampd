'use client';

import Image from "next/image";
import { Network, Cpu, Zap, Activity, Layers, Database, Bell, TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";
import { EyePictogram, SoundPictogram, MessagePictogram, HeartbeatPictogram } from "@/components/ui/pictograms";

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
         <section className="px-6 md:px-12 lg:px-24 mb-32 min-h-[80vh] flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
               <div>
                  <span className="text-prism-orange font-mono text-sm tracking-widest uppercase mb-6 block">
                     Core Technology
                  </span>
                  <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.85] mb-12">
                     NEURAL
                     <br />
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-orange to-prism-violet">
                        PRISM™
                     </span>
                  </h1>

                  <p className="text-2xl text-muted-foreground font-light leading-relaxed mb-12">
                     <br />
                     이미지화하여 추적하는
                     <br />
                     독자적 분석 파이프라인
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

         {/* 6D VECTOR - 핵심 기술 */}
         <section className="py-24 px-6 md:px-12 lg:px-24 bg-card/50 border-y border-border">
            <div className="mb-16">
               <h2 className="text-6xl font-bold mb-6">6차원 감정 벡터</h2>
               <p className="text-xl text-muted-foreground max-w-3xl">
                  Ekman의 6대 감정을 넘어선 초정밀 벡터.
                  <br />
                  단순 긍/부정이 아닌, 다차원 공간 상의 좌표로 감정의 '결'을 해석합니다.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               <div className="bg-card border border-border p-8 rounded-xl hover:border-prism-orange transition-colors group">
                  <Layers className="text-prism-orange mb-6 w-12 h-12 group-hover:scale-110 transition-transform" />
                  <h4 className="text-2xl font-bold mb-3">고차원 공간 매핑</h4>
                  <p className="text-muted-foreground">
                     Valence, Arousal 등 6개 축을 통해 '슬프지만 후련한' 같은 복합적인 감정 상태를 정밀하게 매핑합니다.
                  </p>
               </div>

               <div className="bg-card border border-border p-8 rounded-xl hover:border-blue-500 transition-colors group">
                  <EyePictogram className="text-blue-500 mb-6 group-hover:scale-110 transition-transform" size={48} />
                  <h4 className="text-2xl font-bold mb-3">미세 표정 분석</h4>
                  <p className="text-muted-foreground">
                     0.1초 단위의 미세 표정 근육 변화와 눈 깜빡임을 포착하여 의식적으로 숨긴 감정까지 찾아냅니다.
                  </p>
               </div>

               <div className="bg-card border border-border p-8 rounded-xl hover:border-green-500 transition-colors group">
                  <Activity className="text-green-500 mb-6 w-12 h-12 group-hover:scale-110 transition-transform" />
                  <h4 className="text-2xl font-bold mb-3">신뢰도 점수 산출</h4>
                  <p className="text-muted-foreground">
                     단순한 결과뿐만 아니라 AI 판단의 '확신도(Confidence Score)'를 함께 출력하여 신뢰성을 확보합니다.
                  </p>
               </div>
            </div>
         </section>

         {/* 멀티모달 입력 */}
         <section className="py-24 px-6 md:px-12 lg:px-24">
            <div className="mb-16">
               <h2 className="text-6xl font-bold mb-6">멀티모달 감정 입력</h2>
               <p className="text-xl text-muted-foreground">
                  단일 데이터의 한계를 넘어, 4가지 핵심 모달리티를 종합적으로 분석
               </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
               <div className="p-6 bg-card border border-border rounded-xl">
                  <EyePictogram size={48} className="mb-4 text-prism-blue" />
                  <h4 className="font-bold mb-2">얼굴 표정</h4>
                  <p className="text-sm text-muted-foreground mb-4">Visual Cues</p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                     <li>• 미세 표정 근육 변화 감지</li>
                     <li>• 눈 깜빡임 및 시선 추적</li>
                     <li>• 실시간 혈류 변화(PPG)</li>
                  </ul>
               </div>

               <div className="p-6 bg-card border border-border rounded-xl">
                  <SoundPictogram size={48} className="mb-4 text-prism-orange" />
                  <h4 className="font-bold mb-2">음성 신호</h4>
                  <p className="text-sm text-muted-foreground mb-4">Auditory Cues</p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                     <li>• 톤, 높낮이(Pitch), 속도 분석</li>
                     <li>• 음성 떨림 및 강세 패턴</li>
                     <li>• 비언어적 발성(한숨 등)</li>
                  </ul>
               </div>

               <div className="p-6 bg-card border border-border rounded-xl">
                  <MessagePictogram size={48} className="mb-4 text-prism-violet" />
                  <h4 className="font-bold mb-2">텍스트 문맥</h4>
                  <p className="text-sm text-muted-foreground mb-4">Linguistic Cues</p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                     <li>• 사용 단어의 감성 극성</li>
                     <li>• 문장 구조 및 맥락 파악</li>
                     <li>• 의도 및 숨겨진 감정 추론</li>
                  </ul>
               </div>

               <div className="p-6 bg-card border border-border rounded-xl">
                  <HeartbeatPictogram size={48} className="mb-4 text-prism-green" />
                  <h4 className="font-bold mb-2">생체 신호</h4>
                  <p className="text-sm text-muted-foreground mb-4">Physiological Cues</p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                     <li>• 심박 변이도(HRV) 측정</li>
                     <li>• 피부 전기 전도도(GSR)</li>
                     <li>• 수면 패턴 및 활동량</li>
                  </ul>
               </div>
            </div>
         </section>

         {/* 감정 이미지화 */}
         <section className="py-24 px-6 md:px-12 lg:px-24 bg-card/50 border-y border-border">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <div>
                  <h2 className="text-5xl font-bold mb-8">
                     감정을 이미지로
                     <br />
                     시각적 학습과 예측
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                     복잡한 감정 데이터를 시각화된 벡터 이미지로 변환하여
                     고성능 컴퓨터 비전(Computer Vision) 모델의 학습 데이터로 활용합니다.
                  </p>
                  <div className="space-y-6">
                     <div className="flex gap-4">
                        <div className="w-12 h-12 bg-prism-blue/10 rounded-full flex items-center justify-center shrink-0">
                           <TrendingUp className="text-prism-blue" />
                        </div>
                        <div>
                           <h4 className="font-bold mb-1">CNN 딥러닝</h4>
                           <p className="text-sm text-muted-foreground">
                              변환된 벡터 이미지를 CNN 모델로 학습하여 비선형적 감정 패턴 인식 및 분류
                           </p>
                        </div>
                     </div>
                     <div className="flex gap-4">
                        <div className="w-12 h-12 bg-prism-orange/10 rounded-full flex items-center justify-center shrink-0">
                           <Zap className="text-prism-orange" />
                        </div>
                        <div>
                           <h4 className="font-bold mb-1">예측 분석</h4>
                           <p className="text-sm text-muted-foreground">
                              시계열 이미지 분석을 통해 감정 상태의 미래 변화 추이와 이상 징후 조기 예측
                           </p>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="bg-card p-4 rounded-2xl border border-border">
                  <div className="aspect-square bg-black rounded-xl overflow-hidden relative">
                     <div className="absolute inset-0">
                        {pesmaImages.map((img, index) => (
                           <img
                              key={index}
                              src={img}
                              alt={`PESMA Emotion Spectrum ${index + 1}`}
                              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
                              style={{
                                 opacity: currentImageIndex === index ? 1 : 0,
                                 zIndex: currentImageIndex === index ? 1 : 0,
                                 transform: 'scale(1.5)'
                              }}
                           />
                        ))}
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* 조기 경보 시스템 */}
         <section className="py-24 px-6 md:px-12 lg:px-24">
            <div className="grid lg:grid-cols-2 gap-16">
               <div>
                  <h2 className="text-5xl font-bold mb-8">
                     변화 감지 및
                     <br />
                     <span className="text-prism-orange">조기 경보</span>
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                     단순한 상태 확인을 넘어, 사용자의 감정 기준선 이탈(Drift)과
                     위험 트리거를 실시간으로 탐지하여 골든타임을 확보합니다.
                  </p>

                  <div className="grid grid-cols-2 gap-6 mb-8">
                     <div className="p-6 bg-card border border-border rounded-xl">
                        <div className="text-4xl font-bold text-prism-orange mb-2">94.2%</div>
                        <div className="text-xs text-muted-foreground">위험 감지 정확도</div>
                     </div>
                     <div className="p-6 bg-card border border-border rounded-xl">
                        <div className="text-4xl font-bold text-prism-blue mb-2">1.5일</div>
                        <div className="text-xs text-muted-foreground">평균 감지 선행 시간</div>
                     </div>
                  </div>

                  <ul className="space-y-6">
                     <li className="flex gap-4">
                        <Database className="text-muted-foreground mt-1 shrink-0" />
                        <div>
                           <h4 className="font-bold mb-1">장기 기억</h4>
                           <p className="text-sm text-muted-foreground">일시적 기분이 아닌, 장기적인 감정의 흐름(Flow)을 기억합니다</p>
                        </div>
                     </li>
                     <li className="flex gap-4">
                        <Bell className="text-red-500 mt-1 shrink-0" />
                        <div>
                           <h4 className="font-bold mb-1">조기 경보 시스템</h4>
                           <p className="text-sm text-muted-foreground">우울/불안 급증 등 이상 징후 포착 시 즉각적인 Alert를 발생시킵니다</p>
                        </div>
                     </li>
                  </ul>
               </div>

               {/* Dashboard Mockup */}
               <div className="bg-card rounded-2xl p-8 border border-border relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-50">
                     <Activity size={100} className="text-muted/20" />
                  </div>
                  <div className="space-y-4 relative z-10">
                     <div className="flex justify-between items-center pb-4 border-b border-border">
                        <span className="text-xs font-mono text-muted-foreground">시스템 모니터</span>
                        <span className="text-xs font-bold text-green-500 flex items-center gap-2">
                           <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div> 실시간
                        </span>
                     </div>
                     <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                           <span className="text-muted-foreground">현재 Valence</span>
                           <span className="font-mono">-0.42</span>
                        </div>
                        <div className="w-full bg-muted h-1 rounded overflow-hidden">
                           <div className="bg-prism-orange w-[30%] h-full"></div>
                        </div>
                     </div>
                     <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                           <span className="text-muted-foreground">Drift 수준</span>
                           <span className="text-red-500 font-mono font-bold">위험 (85%)</span>
                        </div>
                        <div className="w-full bg-muted h-1 rounded overflow-hidden">
                           <div className="bg-red-500 w-[85%] h-full animate-pulse"></div>
                        </div>
                     </div>
                     <div className="mt-6 bg-red-500/10 border border-red-500/50 p-4 rounded text-sm text-red-600 dark:text-red-200">
                        <strong className="block mb-1 text-red-600 dark:text-red-500 uppercase text-xs">경보 발생</strong>
                        급격한 부정적 변화 감지. 개입 권장.
                     </div>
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
