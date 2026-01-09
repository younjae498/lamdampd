'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function ProblemSection() {
    const stats = [
        { label: "우울 위험군 성인", value: "22.8%", sub: "성인 4명 중 1명" },
        { label: "상담 미이용 (비용 부담)", value: "42.6%", sub: "경제적 문턱" },
        { label: "상담 미이용 (심리적 낙인)", value: "33.4%", sub: "사회적 시선" },
    ];

    return (
        <section className="relative py-32 px-4 bg-[#000000] border-t border-white/5">
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="inline-block px-4 py-1.5 rounded-full border border-stone-100/10 bg-stone-100/5 backdrop-blur-md text-xs font-medium tracking-[0.3em] uppercase text-stone-400 mb-6"
                        >
                            Market Opportunity: The Grey Zone
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-serif text-stone-100 mb-8 leading-[1.1] tracking-tight"
                        >
                            비임상 구간의<br />
                            거대한 <span className="text-stone-400 italic">사각지대</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-stone-400 text-xl font-normal leading-relaxed mb-10 border-l-2 border-stone-800 pl-8"
                        >
                            20~30대는 인지 스트레스가 가장 높지만,<br />
                            병원이나 상담센터에 갈 정도는 아니라고 생각하며<br />
                            자신을 <span className="text-stone-200 font-medium">방치하는 ‘회색 지대(The Grey Zone)’</span>에 놓여 있습니다.<br /><br />
                            이 시기를 놓치면 정서적 회복력을 상실하는<br />
                            <span className="text-amber-700/80 font-bold">마음의 골든타임</span>을 놓치게 됩니다.
                        </motion.p>

                        <div className="space-y-6">
                            {["전문 상담 접근성의 한계", "지속적 모니터링 부재", "골든타임의 상실"].map((text, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + i * 0.1 }}
                                    className="flex items-center gap-4 text-stone-300"
                                >
                                    <div className="w-1.5 h-1.5 rounded-full bg-stone-500" />
                                    <span className="font-medium">{text}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-stone-900/40 border border-white/5 p-8 rounded-3xl backdrop-blur-sm hover:bg-stone-900/60 transition-colors group"
                            >
                                <div className="text-5xl font-mono font-black text-stone-200 mb-2 group-hover:scale-105 transition-transform origin-left tracking-tight">{stat.value}</div>
                                <div className="text-stone-300 font-medium mb-1">{stat.label}</div>
                                <div className="text-stone-500 text-[10px] uppercase tracking-[0.2em]">{stat.sub}</div>
                            </motion.div>
                        ))}
                        <p className="text-[10px] text-stone-600 font-mono mt-4">
                            SOURCE: 보건복지부 2023 정신건강 실태조사
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
