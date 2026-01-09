'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowUp } from 'lucide-react';

export function CompetitiveAdvantagesSection() {
    const advantages = [
        { feature: "실시간 감정 상태 확인", status: "YES" },
        { feature: "감정 변화 라이브 트래킹", status: "YES" },
        { feature: "4차원 감정 시각화", status: "YES" },
        { feature: "감정 해상도 (미세 감정)", status: "HIGH" },
        { feature: "6~7개 감정 이상 표현", status: "YES" },
        { feature: "복합 감정 동시 인식", status: "YES" },
        { feature: "감정 패턴 누적 분석", status: "YES" },
        { feature: "감정 문제 조기 신호 탐지", status: "YES" },
        { feature: "감정 악화 경향 예측", status: "YES" },
        { feature: "감정 일계점(붕괴) 점근 감지", status: "YES" },
        { feature: "반어/우울 전이 예측", status: "YES" },
        { feature: "사용자 맞춤 감정 베이스라인", status: "YES" },
        { feature: "감정 변화 속도·방향 분석", status: "YES" },
        { feature: "감정 이상치 (Anomaly) 감지", status: "YES" },
        { feature: "감정 상태 행동 개입 연결", status: "YES" },
    ];

    return (
        <section className="relative py-32 px-4 bg-[#000000] overflow-hidden">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-20 space-y-4">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-amber-500 font-mono text-xs tracking-[0.2em] uppercase"
                    >
                        Competitive Advantage
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif text-stone-100"
                    >
                        압도적인 <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">기술 우위</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-stone-400 max-w-2xl mx-auto font-light"
                    >
                        15개 핵심 기능에서 경쟁사 대비 기술적 해자를 확보했습니다.
                    </motion.p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    {advantages.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                            className="p-4 rounded-2xl bg-stone-100/[0.02] border border-stone-100/5 hover:border-amber-500/30 transition-all group"
                        >
                            <div className="flex items-center gap-3 mb-2">
                                {item.status === "YES" ? (
                                    <div className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                                        <Check className="text-amber-500 w-3 h-3" />
                                    </div>
                                ) : (
                                    <div className="w-5 h-5 rounded-full bg-stone-500/20 flex items-center justify-center flex-shrink-0">
                                        <ArrowUp className="text-stone-400 w-3 h-3" />
                                    </div>
                                )}
                                <span className="text-[13px] font-medium text-stone-200 leading-tight">{item.feature}</span>
                            </div>
                            <div className="text-[10px] text-stone-500 uppercase tracking-widest pl-8">
                                {item.status === "YES" ? "Full Support" : "High Resolution"}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-16 p-6 rounded-2xl bg-stone-100/[0.01] border border-stone-100/5 text-center"
                >
                    <p className="text-sm text-stone-500 font-light">
                        Replika, iMotions, 마인드카페 등 기존 멘탈케어 플랫폼 대비 전 영역에서 기술 우위를 확보했습니다.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
