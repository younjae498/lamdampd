'use client';

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, TrendingUp, Shield, Zap, Mail, Phone, FileText } from "lucide-react";
import { useState, useEffect } from "react";
import { ChartPictogram, TargetPictogram, ShieldPictogram, LockPictogram, HandshakePictogram, ScalePictogram, BrainPictogram, HeartbeatPictogram, NetworkPictogram, DatabasePictogram, GlobePictogram } from "@/components/ui/pictograms";
import { MARKET_DATA, COMPETITIVE_ADVANTAGES, CONTACT_INFO } from "@/lib/content";

export default function Home() {
  const [visualIndex, setVisualIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisualIndex((prev) => (prev + 1) % 2);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  // PESMA Image Cycling - Using actual PESMA spectrum images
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
    <div className="min-h-screen bg-background text-foreground selection:bg-prism-orange/30 font-sans overflow-x-hidden">

      {/* HERO - 신뢰성 & 사업 명확성 - Always Dark for Consistency */}
      <section className="relative min-h-screen flex items-center justify-center px-24 max-lg:px-12 max-md:px-3 overflow-hidden bg-slate-950 text-white">
        {/* Ambient Glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] max-md:w-[400px] max-md:h-[400px] bg-prism-blue/20 blur-[150px] rounded-full animate-blob" />
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] max-md:w-[300px] max-md:h-[300px] bg-prism-violet/20 blur-[150px] rounded-full animate-blob animation-delay-2000" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* 상단 크레덴셜 */}
          <div className="text-center mb-2">
            <span className="inline-block px-4 py-2 bg-white/10 border border-white/20 rounded-full text-sm font-mono mb-4 !text-white">
              차세대 감정 분석 AI 솔루션
            </span>
          </div>

          {/* 메인 헤드라인 */}
          <h1 className="text-center text-[7rem] max-xl:text-[5.5rem] max-lg:text-[7vw] max-md:text-[12vw] font-black leading-[0.95] max-md:leading-[1.1] mb-6 !text-white" style={{ letterSpacing: '-0.015em' }}>
            보이지 않는
            <br />
            마음을
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-blue via-prism-violet to-prism-orange">
              데이터로 읽다
            </span>
          </h1>

          {/* 서브 헤드라인 */}
          <p className="text-center text-xl max-md:text-lg !text-slate-300 font-light max-w-4xl mx-auto mb-12 leading-relaxed">
            감정을 이미지로 변환하여 추적하는
            <br />
            <span className="font-semibold text-white">감정 이해 솔루션</span>
          </p>

          {/* CTA Buttons with Glassmorphism */}
          <div className="flex flex-wrap gap-6 justify-center">
            <Link
              href="/technology"
              className="group relative px-6 py-3 max-md:px-4 max-md:py-2 font-bold rounded-xl text-base max-md:text-sm overflow-hidden"
            >
              {/* Glass Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-prism-violet/90 via-prism-blue/90 to-prism-green/90 backdrop-blur-xl animate-[rainbow-shimmer_6s_ease-in-out_infinite]" style={{ backgroundSize: '200% 200%' }} />
              {/* Light Refraction Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              {/* Border Glow */}
              <div className="absolute inset-0 rounded-xl animate-[prism-glow_3s_ease-in-out_infinite]" />
              <span className="relative z-10 text-white drop-shadow-lg">기술 알아보기</span>
            </Link>

            <Link
              href="/business"
              className="group relative px-6 py-3 max-md:px-4 max-md:py-2 font-bold rounded-xl text-base max-md:text-sm overflow-hidden text-white"
            >
              {/* Glass Background */}
              <div className="absolute inset-0 bg-white/10 backdrop-blur-xl border-2 border-prism-violet/50" />
              {/* Animated Border */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-prism-violet via-prism-blue via-prism-green to-prism-orange opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-[rainbow-shimmer_4s_linear_infinite]" style={{ backgroundSize: '200% 200%', padding: '2px', WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }} />
              {/* Light Refraction */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-prism-violet/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <span className="relative z-10">비즈니스 모델</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 감정 스펙트럼 시각화 - Neural Prism Vision Learning */}
      <section className="py-32 max-md:py-8 px-24 max-lg:px-12 max-md:px-3 bg-gradient-to-b from-background via-card/20 to-background">
        <div className="max-w-7xl mx-auto">
          {/* Stats Grid - Mobile Optimized */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-8 mb-12 md:mb-16">
            {/* Assuming PROBLEM_SECTION.stats is defined elsewhere, e.g., in lib/content.js */}
            {/* Placeholder for PROBLEM_SECTION.stats */}
            {[
              {
                value: (
                  <div className="flex flex-col items-center justify-center -space-y-1 leading-none">
                    <span className="text-sm max-md:text-xs font-medium text-prism-orange/80 tracking-widest uppercase">Target</span>
                    <span>90%+</span>
                  </div>
                ), label: "패턴 예측 정확도"
              },
              { value: "24/7", label: "실시간 모니터링" },
            ].map((stat, index) => (
              <div key={index} className="bg-card/50 backdrop-blur-sm border border-border p-4 md:p-6 rounded-xl text-center">
                <div className="text-2xl md:text-4xl font-bold text-prism-orange mb-1 md:mb-2">{stat.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 md:gap-16 items-center mb-12 md:mb-20">
            {/* 2D Spectrum Grid - Mobile Optimized */}
            <div className="relative aspect-video md:aspect-square bg-black/50 rounded-2xl md:rounded-3xl overflow-hidden border border-border/50 shadow-2xl order-2 md:order-none">
              <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
                {pesmaImages.map((src, i) => (
                  <div key={i} className="relative border border-white/5">
                    <Image
                      src={src}
                      alt={`PESMA Visual ${i + 1}`}
                      fill
                      className="object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
                    />
                  </div>
                ))}
              </div>

              {/* Central Overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-16 h-16 md:w-24 md:h-24 bg-black/80 backdrop-blur-md rounded-full border border-prism-orange/30 flex items-center justify-center shadow-[0_0_30px_rgba(255,107,0,0.3)]">
                  <span className="text-prism-orange font-bold text-xs md:text-sm text-center leading-tight">
                    Neural<br />Prism™
                  </span>
                </div>
              </div>
            </div>

            <div>
              <span className="px-3 py-1.5 md:px-4 md:py-2 bg-prism-orange/10 border border-prism-orange/30 rounded-full text-prism-orange text-xs md:text-sm font-bold uppercase tracking-wider inline-block mb-4 md:mb-8">
                Neural Prism™
              </span>
              <h2 className="text-4xl md:text-6xl font-bold mb-4 md:mb-8 text-foreground" style={{ letterSpacing: '-0.02em' }}>
                감정을 이미지로<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-red via-prism-green to-prism-violet">
                  다중 레이어 시각화
                </span>
              </h2>
              <p className="text-base md:text-xl text-muted-foreground leading-relaxed mb-6 md:mb-8">
                복잡한 다중 레이어 연산 결과를 2차원 스펙트럼으로 시각화하여,
                고성능 Vision Learning 모델이 감정의 미세한 패턴과 흐름을 직관적으로 학습합니다.
              </p>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-prism-green/20 to-prism-blue/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <NetworkPictogram size={28} className="text-prism-green" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">패턴 인식 및 예측</h4>
                  <p className="text-muted-foreground text-sm">
                    이미지화된 감정 지도에서 이상 징후(Anomaly)와 변화 추이(Trend)를 예측
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative aspect-square rounded-2xl overflow-hidden border-2 border-border bg-black">
            {/* Image 1: 3D Wave */}
            <div
              className={`absolute inset-0 transition-opacity duration-1000 ${visualIndex === 0 ? 'opacity-100' : 'opacity-0'}`}
            >
              <Image
                src="/images/pesma-visual-1.jpg"
                alt="PESMA Multi-layer Visualization - 3D View"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent">
                <div className="font-mono text-xs text-green-400 mb-2">
                  Neural Prism Output: Layer A
                </div>
                <div className="font-mono text-[10px] text-slate-400">
                  Topographic Manifold Projection
                </div>
              </div>
            </div>

            {/* Image 2: 2D Map */}
            <div
              className={`absolute inset-0 transition-opacity duration-1000 ${visualIndex === 1 ? 'opacity-100' : 'opacity-0'}`}
            >
              <Image
                src="/images/pesma-visual-2.png"
                alt="PESMA Multi-layer Visualization - 2D Map"
                fill
                className="object-cover scale-150"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent">
                <div className="font-mono text-xs text-prism-violet mb-2">
                  Neural Prism Output: Layer B
                </div>
                <div className="font-mono text-[10px] text-slate-400">
                  Vector Field & Gradient Map
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PESMA 2D 스펙트럼 비교 */}
        <div className="mb-12 max-md:mb-4">
          <h3 className="text-3xl max-md:text-2xl font-bold mb-8 max-md:mb-4 text-center">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-violet to-prism-orange">
              개인별 감정 패턴의 시각적 차이
            </span>
          </h3>
          <p className="text-center text-muted-foreground mb-12 max-md:mb-6 max-w-3xl mx-auto">
            동일한 자극도 개인의 심리적 기제에 따라 완전히 다른 연산 결과로 나타납니다.
            <br />
            이러한 복잡성을 2D 이미지로 변환하여 직관적으로 비교·분석합니다.
          </p>
        </div>

        <div className="grid grid-cols-4 max-md:grid-cols-2 gap-6 max-md:gap-4">
          <div className="group relative aspect-square rounded-xl overflow-hidden border border-border hover:border-prism-violet transition-colors bg-black">
            <img
              src="/assets/pesma/pesma-7.png"
              alt="PESMA Vector 7"
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <div className="text-xs font-mono text-prism-violet">
                ID: 7 | 2D Vector
              </div>
            </div>
          </div>

          <div className="group relative aspect-square rounded-xl overflow-hidden border border-border hover:border-prism-blue transition-colors bg-black">
            <img
              src="/assets/pesma/pesma-8.png"
              alt="PESMA Vector 8"
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <div className="text-xs font-mono text-prism-blue">
                ID: 8 | 2D Vector
              </div>
            </div>
          </div>

          <div className="group relative aspect-square rounded-xl overflow-hidden border border-border hover:border-prism-green transition-colors bg-black">
            <img
              src="/assets/pesma/pesma-9.png"
              alt="PESMA Vector 9"
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <div className="text-xs font-mono text-prism-green">
                ID: 9 | 2D Vector
              </div>
            </div>
          </div>

          <div className="group relative aspect-square rounded-xl overflow-hidden border border-border hover:border-prism-orange transition-colors bg-black">
            <img
              src="/assets/pesma/pesma-11.png"
              alt="PESMA Vector 11"
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <div className="text-xs font-mono text-prism-orange">
                ID: 11 | 2D Vector
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="mt-16 grid grid-cols-3 max-md:grid-cols-1 gap-6">
          <div className="p-6 bg-card border border-border rounded-xl">
            <div className="text-3xl font-bold text-prism-blue mb-2">Multi-layer</div>
            <div className="text-sm text-muted-foreground mb-3">Computation</div>
            <div className="text-xs text-muted-foreground">
              다층 레이어 연산 결과를 단일 2D 이미지 평면에 압축 및 표현
            </div>
          </div>

          <div className="p-6 bg-card border border-border rounded-xl">
            <div className="text-3xl font-bold text-prism-orange mb-2">Vector</div>
            <div className="text-sm text-muted-foreground mb-3">Image Format</div>
            <div className="text-xs text-muted-foreground">
              해상도 제약 없는 벡터 이미지로 변환하여 미세한 패턴까지 정밀하게 보존
            </div>
          </div>

          <div className="p-6 bg-card border border-border rounded-xl">
            <div className="text-3xl font-bold text-prism-violet mb-2">Target 95%</div>
            <div className="text-sm text-muted-foreground mb-3">Target Accuracy</div>
            <div className="text-xs text-muted-foreground">
              CNN 기반 감정 분류 정확도 목표 (Research Goal)
            </div>
          </div>
        </div>

      </section>

      {/* 핵심 가치 제안 */}
      <section className="py-32 max-md:py-8 px-24 max-lg:px-12 max-md:px-3 bg-card/30 border-y border-border" >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-6xl max-md:text-3xl font-bold mb-16 max-md:mb-4 text-center">
            단순 분석을 넘어
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-orange to-prism-red">
              변화를 추적합니다
            </span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-8">
            <div className="group relative bg-card border border-border rounded-xl overflow-hidden hover:border-prism-blue transition-colors">
              <div className="h-32 md:h-48 bg-gradient-to-br from-slate-900 to-slate-800 relative">
                <Image src="/images/usecase-car.png" alt="Mobility" fill className="object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2">Mobility</h3>
                <p className="text-xs md:text-sm text-muted-foreground">운전자 감정 케어 시스템</p>
              </div>
            </div>

            <div className="group relative bg-card border border-border rounded-xl overflow-hidden hover:border-prism-violet transition-colors">
              <div className="h-32 md:h-48 bg-gradient-to-br from-slate-900 to-slate-800 relative">
                <Image src="/images/usecase-education.png" alt="Education" fill className="object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2">Education</h3>
                <p className="text-xs md:text-sm text-muted-foreground">학생 몰입도 및 정서 관리</p>
              </div>
            </div>

            <div className="col-span-2 md:col-span-1 group relative bg-card border border-border rounded-xl overflow-hidden hover:border-prism-green transition-colors">
              <div className="h-32 md:h-48 bg-gradient-to-br from-slate-900 to-slate-800 relative">
                <Image src="/images/future-home.png" alt="Healthcare" fill className="object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
              </div>
              <div className="p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2">Healthcare</h3>
                <p className="text-xs md:text-sm text-muted-foreground">디지털 멘탈 헬스케어</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 도덕적 비즈니스 모델 */}
      <section className="py-32 max-md:py-8 px-24 max-lg:px-12 max-md:px-3 bg-gradient-to-b from-card/50 to-background border-y border-border" >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 max-md:mb-4">
            <span className="px-4 py-2 bg-prism-green/10 border border-prism-green/30 rounded-full text-prism-green text-sm font-bold uppercase tracking-wider inline-block mb-8 max-md:mb-4">
              Ethical Business Model
            </span>
            <h2 className="text-6xl max-md:text-3xl font-bold mb-8 max-md:mb-4" style={{ letterSpacing: '-0.02em' }}>
              우리는
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-green to-prism-blue">
                API/SDK만 제공합니다
              </span>
            </h2>
            <p className="text-2xl max-md:text-xl text-muted-foreground font-light leading-relaxed max-w-3xl mx-auto">
              감정 데이터의 민감성을 존중하며,
              <br />
              도덕적 책임을 다하는 기업으로 성장합니다
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:gap-8 mb-8 md:mb-12">
            <div className="p-8 bg-card border-2 border-prism-green/30 rounded-2xl">
              <div className="w-16 h-16 bg-prism-green/10 rounded-full flex items-center justify-center mb-6">
                <ShieldPictogram size={36} className="text-prism-green" />
              </div>
              <h3 className="text-2xl font-bold mb-4">자동 암호화 처리</h3>
              <p className="text-muted-foreground leading-relaxed">
                감정 데이터를 이미지로 변환하여 자동 암호화가 이루어집니다.
                사용자의 직접적인 오더나 개인정보를 기록하지 않습니다.
              </p>
            </div>

            <div className="p-8 bg-card border-2 border-prism-blue/30 rounded-2xl">
              <div className="w-16 h-16 bg-prism-blue/10 rounded-full flex items-center justify-center mb-6">
                <LockPictogram size={36} className="text-prism-blue" />
              </div>
              <h3 className="text-2xl font-bold mb-4">온디바이스 처리</h3>
              <p className="text-muted-foreground leading-relaxed">
                모든 감정 분석은 사용자의 기기 내에서 실시간으로 처리되며,
                외부 서버로 전송되지 않습니다.
              </p>
            </div>

            <div className="p-8 bg-card border-2 border-prism-violet/30 rounded-2xl">
              <div className="w-16 h-16 bg-prism-violet/10 rounded-full flex items-center justify-center mb-6">
                <HandshakePictogram size={36} className="text-prism-violet" />
              </div>
              <h3 className="text-2xl font-bold mb-4">파트너 중심</h3>
              <p className="text-muted-foreground leading-relaxed">
                자동차, 홈 IoT, 콘텐츠 플랫폼 등 파트너사에게 기술만 제공하며,
                최종 사용자와의 관계는 파트너가 관리합니다.
              </p>
            </div>

            <div className="p-8 bg-card border-2 border-prism-orange/30 rounded-2xl">
              <div className="w-16 h-16 bg-prism-orange/10 rounded-full flex items-center justify-center mb-6">
                <ScalePictogram size={36} className="text-prism-orange" />
              </div>
              <h3 className="text-2xl font-bold mb-4">투명한 운영</h3>
              <p className="text-muted-foreground leading-relaxed">
                감정 데이터의 사용 목적과 범위를 명확히 하며,
                파트너사와 함께 윤리적 가이드라인을 준수합니다.
              </p>
            </div>
          </div>

          <div className="text-center p-8 bg-gradient-to-r from-prism-green/5 to-prism-blue/5 border border-border rounded-2xl">
            <p className="text-lg text-foreground font-semibold mb-2">
              "기술은 강력하지만, 사용 방식은 신중해야 합니다"
            </p>
            <p className="text-muted-foreground">
              LMPD는 감정 AI의 힘을 인정하면서도, 그 책임을 결코 잊지 않습니다
            </p>
          </div>
        </div>
      </section>

      {/* 타겟 시장 */}
      <section className="py-32 max-md:py-8 px-24 max-lg:px-12 max-md:px-3" >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-16 max-md:gap-2 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-8">
                비임상 구간의
                <br />
                거대한 사각지대
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                성인 4명 중 1명(22.8%)이 우울 위험군에 해당하지만,
                병원에 갈 정도는 아니라는 이유로 방치됩니다.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-prism-orange rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-bold mb-1">전문 상담 접근성의 한계</h4>
                    <p className="text-sm text-muted-foreground">비용 부담(42.6%), 심리적 낙인(33.4%)으로 상담센터 방문을 주저</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-prism-orange rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-bold mb-1">지속적 모니터링 부재</h4>
                    <p className="text-sm text-muted-foreground">일회성 자가진단으로는 감정의 악화 패턴을 감지할 수 없음</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-prism-orange rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-bold mb-1">골든타임의 상실</h4>
                    <p className="text-sm text-muted-foreground">적절한 개입 타이밍을 놓쳐 사회적 비용이 증가</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card p-8 rounded-2xl border border-border">
              <div className="text-center mb-8">
                <div className="text-7xl font-black mb-4">22.8%</div>
                <p className="text-muted-foreground">대한민국 성인 우울 위험군 비율</p>
              </div>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between p-4 bg-background rounded-lg">
                  <span className="text-muted-foreground">비용 부담</span>
                  <span className="font-bold">42.6%</span>
                </div>
                <div className="flex justify-between p-4 bg-background rounded-lg">
                  <span className="text-muted-foreground">심리적 부담/낙인</span>
                  <span className="font-bold">33.4%</span>
                </div>
                <p className="text-xs text-muted-foreground pt-4">
                  출처: 보건복지부 2023 정신건강 실태조사
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3단계 로드맵 */}
      <section className="py-32 max-md:py-8 px-24 max-lg:px-12 max-md:px-3 bg-card/30 border-y border-border" >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl max-md:text-4xl font-bold mb-16 max-md:mb-4 text-center">3단계 확장 전략</h2>

          <div className="grid grid-cols-3 max-md:grid-cols-1 gap-8 max-md:gap-6">
            <div className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-prism-orange rounded-full"></div>
              <div className="pl-8">
                <div className="text-7xl font-black text-muted-foreground/10 mb-4">01</div>
                <span className="text-prism-orange font-mono text-sm uppercase mb-4 block">Phase 01</span>
                <h3 className="text-3xl font-bold mb-4">데이터 엔진 구축</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  심리테스트 고도화로 감정 데이터를 수집 및 학습. 문화·사회적 맥락에 맞는 챗봇 엔진을 위한 초기 데이터 파이프라인 완성.
                </p>
                <div className="text-sm text-muted-foreground">
                  Target: Psychometric Market
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-border rounded-full"></div>
              <div className="pl-8">
                <div className="text-7xl font-black text-muted-foreground/10 mb-4">02</div>
                <span className="text-muted-foreground font-mono text-sm uppercase mb-4 block">Phase 02</span>
                <h3 className="text-3xl font-bold mb-4">B2C 챗봇 플랫폼</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  음성/텍스트 대화로 스트레스를 완화하고 일상을 기록하는 구독형 플랫폼. 새로운 형태의 추억(단편영화) 제공.
                </p>
                <div className="text-sm text-muted-foreground">
                  Target: Mental Care Market
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-border rounded-full"></div>
              <div className="pl-8">
                <div className="text-7xl font-black text-muted-foreground/10 mb-4">03</div>
                <span className="text-muted-foreground font-mono text-sm uppercase mb-4 block">Phase 03</span>
                <h3 className="text-3xl font-bold mb-4">감정 모듈 상품화</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  직접 서비스 운영 배제, 오직 API/SDK 형태로만 제공하는 윤리적 전략. 기업 및 공공기관에 라이선스 제공.
                </p>
                <div className="text-sm text-muted-foreground">
                  Target: Emotion AI Market
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 기술 시각화 섹션 */}
      <section className="py-32 max-md:py-8 px-24 max-lg:px-12 max-md:px-3" >
        <div className="grid grid-cols-2 max-md:grid-cols-1 gap-16 max-md:gap-2 items-center">
          <div className="relative aspect-square rounded-2xl overflow-hidden border border-border bg-slate-950">
            <Image
              src="/images/tech-neural.png"
              alt="Neural Prism Technology"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <span className="px-3 py-1 bg-prism-orange/20 backdrop-blur border border-prism-orange/50 rounded-full text-xs text-prism-orange font-bold uppercase">
                Neural Prism™
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-5xl font-bold mb-8" style={{ letterSpacing: '-0.02em' }}>
              감정을 이미지로
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-blue to-prism-violet">
                Vision Learning
              </span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              복잡한 감정 데이터를 시각화된 벡터 이미지로 변환하여
              고성능 컴퓨터 비전(Computer Vision) 모델의 학습 데이터로 활용합니다.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-prism-blue/10 rounded-full flex items-center justify-center shrink-0">
                  <BrainPictogram size={28} className="text-prism-blue" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">CNN 딥러닝</h4>
                  <p className="text-sm text-muted-foreground">
                    변환된 벡터 이미지를 CNN 모델로 학습하여 비선형적 감정 패턴 인식
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-prism-orange/10 rounded-full flex items-center justify-center shrink-0">
                  <ChartPictogram size={28} className="text-prism-orange" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">예측 분석</h4>
                  <p className="text-sm text-muted-foreground">
                    이미지 분석을 통해 감정 상태의 미래 변화 추이 예측
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases 비주얼 그리드 */}
      <section className="py-32 max-md:py-8 px-24 max-lg:px-12 max-md:px-3 bg-card/30 border-y border-border" >
        <div className="mb-16 max-md:mb-4 text-center">
          <h2 className="text-6xl max-md:text-3xl font-bold mb-6 max-md:mb-4" style={{ letterSpacing: '-0.02em' }}>
            LambdaMPD가 제시하는
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-green to-prism-blue">
              미래
            </span>
          </h2>
          <p className="text-xl max-md:text-base text-muted-foreground">
            3 Verticals. 9 Scenarios. Infinite Empathy.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8 max-w-7xl mx-auto">
          {/* Adaptive Mobility */}
          <div className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-border hover:border-prism-orange transition-all duration-300 bg-slate-950">
            <Image
              src="/images/usecase-car.png"
              alt="Adaptive Mobility"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <span className="px-3 py-1 bg-white/10 backdrop-blur border border-white/20 rounded-full text-xs text-white font-medium mb-4 self-start">
                Adaptive Mobility
              </span>
              <h3 className="text-3xl font-bold text-white mb-3">적응형 모빌리티</h3>
              <p className="text-neutral-200 text-sm mb-4">
                로드 레이지 예방, 졸음 감지, 탑승객 맞춤 환경 제공
              </p>
              <div className="flex gap-2 flex-wrap">
                <span className="px-2 py-1 bg-red-500/20 text-red-200 text-xs rounded">Road Rage</span>
                <span className="px-2 py-1 bg-blue-500/20 text-blue-200 text-xs rounded">Drowsiness</span>
                <span className="px-2 py-1 bg-purple-500/20 text-purple-200 text-xs rounded">Passenger</span>
              </div>
            </div>
          </div>

          {/* Ambient Home */}
          <div className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-border hover:border-prism-blue transition-all duration-300 bg-slate-950">
            <Image
              src="/images/future-home-hq.png"
              alt="Ambient Home"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <span className="px-3 py-1 bg-white/10 backdrop-blur border border-white/20 rounded-full text-xs text-white font-medium mb-4 self-start">
                Ambient Home
              </span>
              <h3 className="text-3xl font-bold text-white mb-3">앰비언트 홈</h3>
              <p className="text-neutral-200 text-sm mb-4">
                명령어 없이 공기처럼 스며드는 케어
              </p>
              <div className="flex gap-2 flex-wrap">
                <span className="px-2 py-1 bg-yellow-500/20 text-yellow-200 text-xs rounded">Silent Welcome</span>
                <span className="px-2 py-1 bg-green-500/20 text-green-200 text-xs rounded">Family Harmony</span>
                <span className="px-2 py-1 bg-purple-500/20 text-purple-200 text-xs rounded">Sleep Care</span>
              </div>
            </div>
          </div>

          {/* Interactive Content */}
          <div className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-border hover:border-prism-violet transition-all duration-300 bg-slate-950">
            <Image
              src="/images/glass-brain.png"
              alt="Interactive Content"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <span className="px-3 py-1 bg-white/10 backdrop-blur border border-white/20 rounded-full text-xs text-white font-medium mb-4 self-start">
                Interactive Content
              </span>
              <h3 className="text-3xl font-bold text-white mb-3">반응형 스토리텔링</h3>
              <p className="text-neutral-200 text-sm mb-4">
                당신의 심장박동이 곧 스토리의 전개
              </p>
              <div className="flex gap-2 flex-wrap">
                <span className="px-2 py-1 bg-red-500/20 text-red-200 text-xs rounded">Adaptive Horror</span>
                <span className="px-2 py-1 bg-pink-500/20 text-pink-200 text-xs rounded">Interactive Cinema</span>
                <span className="px-2 py-1 bg-blue-500/20 text-blue-200 text-xs rounded">Empathetic Tutor</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact 비주얼 섹션 */}
      <section className="py-32 max-md:py-8 px-24 max-lg:px-12 max-md:px-3" >
        <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-16 max-md:gap-2 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-8" style={{ letterSpacing: '-0.02em' }}>
              안전하고 건강한
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-green to-prism-blue">
                디지털 생태계
              </span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              차가운 네트워크 위에 신뢰를 재건합니다.
              디지털 공간에서도 따뜻한 공감이 흐르도록.
            </p>
            <div className="space-y-6">
              <div className="p-6 bg-card border border-border rounded-xl">
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <GlobePictogram size={24} className="text-prism-blue" />
                  맥락 복원
                </h4>
                <p className="text-sm text-muted-foreground">
                  온라인 혐오와 갈등의 대부분은 '맥락의 부재'에서 시작됩니다.
                  텍스트에 감정의 메타데이터를 부여하여 불필요한 오해를 예방합니다.
                </p>
              </div>
              <div className="p-6 bg-card border border-border rounded-xl">
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <HeartbeatPictogram size={24} className="text-prism-green" />
                  디지털 치료제
                </h4>
                <p className="text-sm text-muted-foreground">
                  스마트폰과 워치를 '마음 건강 지킴이'로 변화시켜
                  병원에 가기 전, 일상 속에서 가장 가까운 심리 케어 솔루션을 제공합니다.
                </p>
              </div>
              <div className="p-6 bg-card border border-border rounded-xl">
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <NetworkPictogram size={24} className="text-prism-violet" />
                  자폐 스펙트럼을 위한 기술
                </h4>
                <p className="text-sm text-muted-foreground">
                  감정을 읽는 데 어려움을 겪는 자폐 스펙트럼(ASD) 아동들에게,
                  LMPD의 안경은 세상과 소통하는 창이 됩니다.
                </p>
              </div>
            </div>
          </div>

          <div className="relative aspect-square rounded-2xl overflow-hidden border border-border">
            <Image
              src="/images/impact-connection.png"
              alt="Social Impact"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <span className="px-3 py-1 bg-prism-green/20 backdrop-blur border border-prism-green/50 rounded-full text-xs text-prism-green font-bold uppercase">
                Social Impact
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 미래 시장 가치 */}
      <section className="py-32 max-md:py-8 px-24 max-lg:px-12 max-md:px-3 bg-gradient-to-b from-background to-card/30" >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 max-md:mb-4">
            <h2 className="text-6xl max-md:text-3xl font-bold mb-8 max-md:mb-4" style={{ letterSpacing: '-0.02em' }}>
              미래 시장,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-orange to-prism-red">
                우리가 선도합니다
              </span>
            </h2>
            <p className="text-2xl max-md:text-xl text-muted-foreground font-light leading-relaxed mb-12 max-md:mb-4 max-w-4xl mx-auto">
              Emotion AI 시장은 2030년까지 <span className="text-foreground font-bold">{MARKET_DATA.global.emotionAI}</span> 규모로 성장하며,
              <br />
              연평균 <span className="text-foreground font-bold">{MARKET_DATA.growth.cagr}</span>의 폭발적인 성장세를 보이고 있습니다.
            </p>
          </div>

          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-8 max-md:gap-6 mb-12 max-md:mb-4">
            <div className="p-8 max-md:p-6 bg-card border-2 border-prism-orange/30 rounded-2xl">
              <div className="text-sm text-prism-orange font-bold uppercase tracking-wider mb-4">Global Market</div>
              <div className="text-5xl max-md:text-4xl font-black mb-2">{MARKET_DATA.global.emotionAI}</div>
              <div className="text-muted-foreground mb-4">Emotion AI 시장 (2030)</div>
              <div className="text-3xl max-md:text-2xl font-bold text-prism-blue mb-2">{MARKET_DATA.global.mentalHealth}</div>
              <div className="text-sm text-muted-foreground">Mental Health 시장</div>
            </div>

            <div className="p-8 max-md:p-6 bg-card border-2 border-prism-blue/30 rounded-2xl">
              <div className="text-sm text-prism-blue font-bold uppercase tracking-wider mb-4">Korean Market</div>
              <div className="text-5xl max-md:text-4xl font-black mb-2">{MARKET_DATA.korea.wellness}</div>
              <div className="text-muted-foreground mb-4">복합적인 시장 규모</div>
              <div className="text-3xl max-md:text-2xl font-bold text-prism-green mb-2">{MARKET_DATA.korea.mentalHealth}</div>
              <div className="text-sm text-muted-foreground">정신건강 시장 (약 65조원)</div>
            </div>
          </div>

          <div className="p-8 max-md:p-6 bg-gradient-to-r from-prism-violet/10 to-prism-blue/10 border border-prism-violet/30 rounded-2xl text-center">
            <p className="text-lg max-md:text-base text-muted-foreground mb-4">
              LMPD는 독자적인 <span className="text-prism-orange font-bold">감정 이해 기술</span>과
              <br className="max-md:hidden" />
              <span className="text-prism-blue font-bold"> 멀티모달 분석 엔진</span>으로
            </p>
            <p className="text-3xl max-md:text-2xl font-bold text-foreground mb-4">
              이 거대한 시장을 선점합니다
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <span>목표:</span>
              <span className="font-semibold text-foreground">{MARKET_DATA.growth.targetRevenue}</span>
            </div>
          </div>

          <div className="mt-8 max-md:mt-6 text-center">
            <p className="text-xs text-muted-foreground">
              출처: {MARKET_DATA.sources.join(", ")}
            </p>
          </div>
        </div>
      </section>

      {/* 경쟁우위 분석 */}
      <section className="py-32 max-md:py-8 px-24 max-lg:px-12 max-md:px-3 border-y border-border" >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 max-md:mb-4">
            <span className="px-4 py-2 bg-prism-blue/10 border border-prism-blue/30 rounded-full text-prism-blue text-sm font-bold uppercase tracking-wider inline-block mb-8 max-md:mb-4">
              Competitive Advantage
            </span>
            <h2 className="text-6xl max-md:text-3xl font-bold mb-6 max-md:mb-4" style={{ letterSpacing: '-0.02em' }}>
              압도적인
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-blue to-prism-violet">
                기술 우위
              </span>
            </h2>
            <p className="text-xl max-md:text-base text-muted-foreground max-w-3xl mx-auto">
              15개 핵심 기능에서 경쟁사 대비 완전한 우위를 확보했습니다
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 max-md:gap-1">
            {COMPETITIVE_ADVANTAGES.map((item, index) => (
              <div
                key={index}
                className="p-6 max-md:p-2 bg-card border border-border rounded-xl hover:border-prism-blue/50 transition-colors max-md:flex max-md:flex-col max-md:items-center max-md:text-center"
              >
                <div className="flex items-center gap-3 mb-2 max-md:flex-col max-md:gap-1 max-md:mb-1">
                  {item.status === "YES" && (
                    <div className="w-6 h-6 rounded-full bg-prism-green/20 flex items-center justify-center flex-shrink-0">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-prism-green">
                        <path d="M2 7L5.5 10.5L12 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                  {item.status === "HIGH" && (
                    <div className="w-6 h-6 rounded-full bg-prism-blue/20 flex items-center justify-center flex-shrink-0">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-prism-blue">
                        <path d="M7 12V2M7 2L3 6M7 2L11 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                  <span className="text-sm font-semibold text-foreground max-md:text-[10px] max-md:break-keep">{item.feature}</span>
                </div>
                <div className="text-xs text-muted-foreground ml-9 max-md:ml-0 max-md:text-[9px]">
                  {item.status === "YES" ? "완전 지원" : "고해상도"}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 max-md:mt-8 p-8 max-md:p-6 bg-gradient-to-r from-prism-blue/5 to-prism-violet/5 border border-prism-blue/20 rounded-2xl text-center">
            <p className="text-lg max-md:text-base font-semibold text-foreground mb-2">
              경쟁사는 부분적 지원 또는 미지원
            </p>
            <p className="text-sm text-muted-foreground">
              Replika, iMotions, 마인드카페/트로스트 등 주요 경쟁사 대비 전 영역에서 기술적 우위 확보
            </p>
          </div>
        </div>
      </section>

      {/* 연락처 및 CTA */}
      <section className="py-32 max-md:py-8 px-24 max-lg:px-12 max-md:px-3 bg-gradient-to-b from-card/30 to-background" >
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-6xl max-md:text-3xl font-bold mb-6 max-md:mb-4" style={{ letterSpacing: '-0.02em' }}>
            함께 성장할
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-orange to-prism-red">
              파트너를 찾습니다
            </span>
          </h2>
          <p className="text-xl max-md:text-lg text-muted-foreground mb-12 max-md:mb-4 max-w-3xl mx-auto leading-relaxed">
            감정 AI의 미래를 함께 만들어갈 파트너사, 투자자, 연구기관을 찾고 있습니다.
            <br />
            SDK/API 통합부터 기술 협력까지, 다양한 형태의 협업이 가능합니다.
          </p>

          <div className="grid grid-cols-3 gap-6 max-md:gap-1 mb-16 max-md:mb-4">
            <a
              href={`mailto:${CONTACT_INFO.email}?subject=비즈니스 문의`}
              className="group relative p-8 max-md:p-2 bg-card border-2 border-prism-orange/30 rounded-2xl hover:border-prism-orange hover:shadow-lg hover:shadow-prism-orange/20 transition-all duration-300"
            >
              <div className="w-16 h-16 max-md:w-8 max-md:h-8 mx-auto mb-6 max-md:mb-2 bg-prism-orange/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail className="w-8 h-8 max-md:w-4 max-md:h-4 text-prism-orange" />
              </div>
              <h3 className="text-2xl max-md:text-[10px] font-bold mb-3 max-md:mb-1 max-md:leading-tight text-center">{CONTACT_INFO.cta.business.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 max-md:mb-2 max-md:text-[8px] max-md:leading-tight text-center">
                {CONTACT_INFO.cta.business.description}
              </p>
              <div className="flex items-center justify-center gap-2 text-prism-orange font-semibold text-sm max-md:text-[9px]">
                <span>문의하기</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>

            <a
              href={`mailto:${CONTACT_INFO.email}?subject=파트너십 상담`}
              className="group relative p-8 max-md:p-2 bg-card border-2 border-prism-blue/30 rounded-2xl hover:border-prism-blue hover:shadow-lg hover:shadow-prism-blue/20 transition-all duration-300"
            >
              <div className="w-16 h-16 max-md:w-8 max-md:h-8 mx-auto mb-6 max-md:mb-2 bg-prism-blue/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Phone className="w-8 h-8 max-md:w-4 max-md:h-4 text-prism-blue" />
              </div>
              <h3 className="text-2xl max-md:text-[10px] font-bold mb-3 max-md:mb-1 max-md:leading-tight text-center">{CONTACT_INFO.cta.partnership.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 max-md:mb-2 max-md:text-[8px] max-md:leading-tight text-center">
                {CONTACT_INFO.cta.partnership.description}
              </p>
              <div className="flex items-center justify-center gap-2 text-prism-blue font-semibold text-sm max-md:text-[9px]">
                <span>상담 신청</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>

            <a
              href={`mailto:${CONTACT_INFO.email}?subject=자료 요청`}
              className="group relative p-8 max-md:p-2 bg-card border-2 border-prism-violet/30 rounded-2xl hover:border-prism-violet hover:shadow-lg hover:shadow-prism-violet/20 transition-all duration-300"
            >
              <div className="w-16 h-16 max-md:w-8 max-md:h-8 mx-auto mb-6 max-md:mb-2 bg-prism-violet/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <FileText className="w-8 h-8 max-md:w-4 max-md:h-4 text-prism-violet" />
              </div>
              <h3 className="text-2xl max-md:text-[10px] font-bold mb-3 max-md:mb-1 max-md:leading-tight text-center">{CONTACT_INFO.cta.materials.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 max-md:mb-2 max-md:text-[8px] max-md:leading-tight text-center">
                {CONTACT_INFO.cta.materials.description}
              </p>
              <div className="flex items-center justify-center gap-2 text-prism-violet font-semibold text-sm max-md:text-[9px]">
                <span>자료 받기</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          </div>

          <div className="p-6 max-md:p-4 bg-card/50 border border-border rounded-xl">
            <div className="flex flex-col max-md:flex-col items-center justify-center gap-6 max-md:gap-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-foreground hover:text-prism-orange transition-colors font-mono">
                  {CONTACT_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-muted-foreground">
                  <path d="M10 2C6.13 2 3 5.13 3 9C3 13.17 10 18 10 18C10 18 17 13.17 17 9C17 5.13 13.87 2 10 2ZM10 11C8.9 11 8 10.1 8 9C8 7.9 8.9 7 10 7C11.1 7 12 7.9 12 9C12 10.1 11.1 11 10 11Z" fill="currentColor" />
                </svg>
                <span className="text-muted-foreground">
                  {CONTACT_INFO.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 테스트 체험 섹션 */}
      <section className="py-32 max-md:py-8 px-24 max-lg:px-12 max-md:px-3 border-t border-border" >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 max-md:mb-4">
            <h2 className="text-6xl max-md:text-3xl font-bold mb-6 max-md:mb-4" style={{ letterSpacing: '-0.02em' }}>
              지금 바로
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-blue to-prism-violet">
                체험해보세요
              </span>
            </h2>
            <p className="text-xl max-md:text-base text-muted-foreground">
              LMPD의 감정 분석 기술을 직접 경험해보세요
            </p>
          </div>

          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-8 max-md:gap-6">
            {/* Test 1: 나의 바다를 찾아서 */}
            <Link
              href="https://perma.lamdampd.com"
              target="_blank"
              className="group block relative aspect-[4/3] rounded-2xl overflow-hidden border border-border shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <Image
                src="/images/test-sea.png"
                alt="나의 바다를 찾아서"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-white/10 backdrop-blur border border-white/20 rounded-full text-xs text-white font-medium">
                    심리 분석
                  </span>
                  <span className="px-3 py-1 bg-white/10 backdrop-blur border border-white/20 rounded-full text-xs text-white font-medium">
                    PERMA 모델
                  </span>
                </div>
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">나의 바다를 찾아서</h3>
                  <p className="text-neutral-200 mb-4 text-sm md:text-base">긍정 심리학(PERMA) 기반 성향 분석으로 당신만의 감정 지도를 발견하세요</p>
                  <div className="flex items-center gap-2 text-white font-semibold">
                    <span>테스트 시작하기</span>
                    <ArrowRight className="transform group-hover:translate-x-2 transition-transform" size={20} />
                  </div>
                </div>
              </div>
            </Link>

            {/* Test 2: Prism Connection */}
            <Link
              href="https://prism.lamdampd.com"
              target="_blank"
              className="group block relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-prism-orange/50 shadow-lg hover:shadow-2xl hover:border-prism-orange transition-all duration-300"
            >
              <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap gap-2 justify-between items-start">
                <span className="px-3 py-1 bg-prism-orange/90 backdrop-blur border border-prism-orange text-white rounded-full text-xs font-bold uppercase shadow-[0_0_15px_rgba(255,165,0,0.4)] whitespace-nowrap">
                  🎁 소프트 런칭 무료 리포트
                </span>
                <div className="relative flex-shrink-0">
                  <span className="flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-prism-orange opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-prism-orange"></span>
                  </span>
                </div>
              </div>

              <Image
                src="/images/test-prism.png"
                alt="Prism Connection"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-prism-orange/20 backdrop-blur border border-prism-orange/50 rounded-full text-xs text-prism-orange font-medium">
                    감정 이해
                  </span>
                  <span className="px-3 py-1 bg-prism-orange/20 backdrop-blur border border-prism-orange/50 rounded-full text-xs text-prism-orange font-medium">
                    감정 ID
                  </span>
                </div>
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">Prism Connection</h3>
                  <p className="text-neutral-200 mb-4 text-sm md:text-base">감정 이해 스펙트럼 분석으로 당신만의 감정 ID를 발급받으세요. 지금 심층 리포트 무료 제공!</p>
                  <div className="flex items-center gap-2 text-prism-orange font-semibold">
                    <span>무료 리포트 받기</span>
                    <ExternalLink className="transform group-hover:translate-x-2 transition-transform" size={20} />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      < footer className="py-20 border-t border-border bg-card/30 text-center" >
        <div className="mb-8 relative w-12 h-12 mx-auto opacity-50">
          <Image src="/images/logo-glass.jpg" alt="LMPD" fill className="object-contain" />
        </div>
        <p className="text-muted-foreground text-sm mb-2">LMPD Labs. Seoul, Republic of Korea.</p>
        <p className="text-muted-foreground/60 text-xs">© 2025 All Rights Reserved.</p>
      </footer >
    </div >
  );
}
