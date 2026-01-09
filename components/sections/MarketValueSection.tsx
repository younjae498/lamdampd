'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function MarketValueSection() {
    return (
        <section className="relative py-32 px-4 bg-[#000000] overflow-hidden">
            {/* Minimalist Background Glow */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,rgba(245,158,11,0.02)_0%,transparent_50%)] pointer-events-none" />
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto max-w-6xl relative z-10">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-serif text-stone-100 mb-8"
                    >
                        미래 시장, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">우리가 선도합니다</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-stone-400 text-xl font-light max-w-3xl mx-auto leading-relaxed"
                    >
                        Emotion AI 시장은 2030년까지 <span className="text-stone-100 font-medium">$181B</span> 규모로 성장하며, <br className="hidden md:block" />
                        연평균 <span className="text-stone-100 font-medium">21.9%</span>의 폭발적인 성장세를 보이고 있습니다.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Global Market */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="p-12 rounded-[40px] bg-stone-100/[0.02] border border-stone-100/10 backdrop-blur-xl relative overflow-hidden group"
                    >
                        <div className="relative z-10">
                            <span className="text-amber-500 font-sans text-xs tracking-[0.4em] uppercase mb-4 block font-medium">Global Market</span>
                            <div className="text-6xl font-sans text-stone-100 mb-4">$181B</div>
                            <div className="text-stone-500 mb-8 font-light">Emotion AI 시장 (2030)</div>

                            <div className="space-y-4">
                                <div className="flex justify-between items-end border-b border-stone-100/5 pb-2">
                                    <span className="text-stone-400 text-sm font-light">Mental Health 시장</span>
                                    <span className="text-stone-100 font-medium">$12.4B</span>
                                </div>
                                <div className="flex justify-between items-end border-b border-stone-100/5 pb-2">
                                    <span className="text-stone-400 text-sm font-light">Avg. Annual Growth</span>
                                    <span className="text-amber-500 font-medium">+21.9%</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Korean Market */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="p-12 rounded-[40px] bg-stone-100/[0.02] border border-stone-100/10 backdrop-blur-xl relative overflow-hidden group"
                    >
                        <div className="relative z-10">
                            <span className="text-stone-500 font-sans text-xs tracking-[0.4em] uppercase mb-4 block font-medium">Korean Market</span>
                            <div className="text-6xl font-sans text-stone-100 mb-4">12조 원</div>
                            <div className="text-stone-500 mb-8 font-light">정신건강 시장 규모</div>

                            <div className="space-y-4">
                                <div className="flex justify-between items-end border-b border-stone-100/5 pb-2">
                                    <span className="text-stone-400 text-sm font-light">웰니스 인프라</span>
                                    <span className="text-stone-100 font-medium">5.5억 달러</span>
                                </div>
                                <div className="flex justify-between items-end border-b border-stone-100/5 pb-2">
                                    <span className="text-stone-400 text-sm font-light">잠재적 회색지대 타겟</span>
                                    <span className="text-stone-500 font-medium">~7.2M 명</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="mt-16 text-center">
                    <p className="text-[10px] text-stone-700 font-mono tracking-widest uppercase">
                        SOURCES: KPMG 2024, MARKET & MARKET, S&S INSIDER, ACUMEN RESEARCH
                    </p>
                </div>
            </div>
        </section>
    );
}
