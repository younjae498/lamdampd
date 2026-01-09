'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Database, Image as ImageIcon, Cpu, LineChart, ShieldCheck, Zap } from 'lucide-react';

export function SolutionStepsSection() {
    const steps = [
        {
            title: "01 Vectorize",
            desc: "비정형 감정 데이터를 6차원 벡터 구조로 정밀하게 변환하여 데이터 사이언스의 기반을 마련합니다.",
            icon: ShieldCheck,
            color: "from-cyan-500/20 to-transparent"
        },
        {
            title: "02 Fingerprint",
            desc: "복잡한 벡터 데이터를 LMPD만의 ‘감정 지문’ 이미지 평면으로 압축하여 시각적 분석 효율을 극대화합니다.",
            icon: Cpu,
            color: "from-indigo-500/20 to-transparent"
        },
        {
            title: "03 AI Analysis",
            desc: "고성능 Vision 모델이 생성된 감정 지문의 미세 패턴과 특징을 분석하여 인간의 직관을 넘어서는 통찰을 제공합니다.",
            icon: Zap,
            color: "from-purple-500/20 to-transparent"
        },
        {
            title: "04 Tracking",
            desc: "시간축에 따른 감정 변화와 심리적 위험 임계를 실시간으로 추적하여 선제적 개입 시스템을 구축합니다.",
            icon: LineChart,
            color: "from-emerald-500/20 to-transparent"
        }
    ];

    return (
        <section className="relative py-32 px-4 bg-[#01040f] overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="container mx-auto max-w-6xl relative z-10">
                <div className="max-w-3xl mb-24">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="bg-white/5 border border-white/10 px-3 py-1 rounded-md text-cyan-400 font-sans text-[10px] tracking-[0.4em] uppercase mb-6 block w-fit font-bold"
                    >
                        Technology Workflow
                    </motion.span>
                    <h2 className="text-4xl md:text-6xl font-serif text-white mb-8 leading-[1.1] tracking-tight">
                        감정을 벡터로 보고,<br />
                        이미지로 <span className="text-cyan-400 italic font-medium">그려냅니다</span>
                    </h2>
                    <p className="text-gray-400 text-lg border-l border-white/20 pl-6">
                        LMPD만의 독자적인 4단계 분석 프로세스는 비정형 데이터를 고도의 비즈니스 자산으로 전환합니다.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="group relative h-[450px] rounded-[32px] overflow-hidden border border-white/5 bg-black"
                        >
                            {/* Minimalist Gradient Background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                            {/* Content */}
                            <div className="relative h-full p-10 flex flex-col justify-end z-20">
                                <div className="space-y-4">
                                    <div className="w-14 h-14 rounded-2xl bg-white/5 backdrop-blur-xl flex items-center justify-center border border-white/10 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/50 transition-all duration-500">
                                        <step.icon className="text-white w-6 h-6" />
                                    </div>
                                    <h3 className="text-3xl font-serif text-white leading-tight">{step.title}</h3>
                                    <p className="text-gray-300 text-base font-normal leading-relaxed tracking-wide">
                                        {step.desc}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
