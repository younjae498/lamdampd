'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function RoadmapSection() {
    const phases = [
        {
            id: "01",
            title: "데이터 엔진 구축",
            phase: "Phase 01",
            desc: "심리테스트 고도화로 감정 데이터를 수집 및 학습. 문화·사회적 맥락에 맞는 챗봇 엔진을 위한 초기 데이터 파이프라인 완성.",
            target: "Psychometric Market",
            color: "from-stone-500 to-stone-400"
        },
        {
            id: "02",
            title: "B2C 챗봇 플랫폼",
            phase: "Phase 02",
            desc: "음성/텍스트 대화로 스트레스를 완화하고 일상을 기록하는 구독형 플랫폼. 새로운 형태의 추억(단편영화) 제공.",
            target: "Mental Care Market",
            color: "from-amber-500 to-orange-500"
        },
        {
            id: "03",
            title: "감정 모듈 상품화",
            phase: "Phase 03",
            desc: "직접 서비스 운영 배제, 오직 API/SDK 형태로만 제공하는 윤리적 전략. 기업 및 공공기관에 라이선스 제공.",
            target: "Emotion AI Market",
            color: "from-orange-600 to-red-500"
        }
    ];

    return (
        <section className="relative py-32 px-4 bg-[#000000] overflow-hidden">
            {/* Minimalist Background Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="container mx-auto max-w-6xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-center mb-24"
                >
                    <h2 className="text-4xl md:text-5xl font-serif text-stone-100 mb-6">3단계 확장 전략</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                    {/* Progress Line */}
                    <div className="absolute top-1/2 left-0 w-full h-px bg-stone-100/5 hidden md:block" />

                    {phases.map((phase, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                            className="relative z-10"
                        >
                            <div className="mb-8">
                                <span className={`text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br ${phase.color} opacity-20`}>
                                    {phase.id}
                                </span>
                            </div>

                            <div className="space-y-4">
                                <span className="text-stone-500 font-sans text-xs tracking-[0.4em] uppercase font-medium">{phase.phase}</span>
                                <h3 className="text-2xl font-serif text-stone-100 leading-tight">{phase.title}</h3>
                                <p className="text-stone-400 text-sm leading-relaxed font-light">
                                    {phase.desc}
                                </p>
                                <div className="pt-4 border-t border-stone-100/5">
                                    <span className="text-[10px] text-stone-600 font-sans tracking-[0.2em] uppercase">Target: {phase.target}</span>
                                </div>
                            </div>

                            {/* Dot on line */}
                            <div className={`absolute top-[calc(50%-4px)] -left-2 w-2 h-2 rounded-full hidden md:block bg-gradient-to-r ${phase.color}`} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
