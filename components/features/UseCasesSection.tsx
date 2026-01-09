'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Building2, User, GraduationCap, ArrowUpRight, Globe } from 'lucide-react';

const cases = [
    {
        id: 'mobility',
        title: 'Adaptive Mobility',
        subtitle: 'B2B: 적응형 모빌리티',
        description: '로드 레이지 예방, 졸음 감지, 탑승객 맞춤 환경 제공',
        tags: ['Road Rage', 'Drowsiness', 'Passenger'],
        image: '/images/usecase-car.png',
        color: '#d97706', // Amber-600
        icon: Building2,
        colSpan: 'lg:col-span-1'
    },
    {
        id: 'home',
        title: 'Ambient Home',
        subtitle: 'B2C: 앰비언트 홈',
        description: '명령어 없이 공기처럼 스며드는 케어 시스템',
        tags: ['Silent Welcome', 'Family Harmony', 'Sleep Care'],
        image: '/images/future-home-hq.png',
        color: '#a8a29e', // Stone-400
        icon: User,
        colSpan: 'lg:col-span-1'
    },
    {
        id: 'content',
        title: 'Interactive Content',
        subtitle: 'B2B/C: 반응형 스토리텔링',
        description: '당신의 심장박동이 곧 스토리의 전개가 되는 기술',
        tags: ['Adaptive Horror', 'Interactive Cinema', 'Empathetic Tutor'],
        image: '/images/glass-brain.png',
        color: '#78350f', // Amber-900 (Earth)
        icon: GraduationCap,
        colSpan: 'lg:col-span-1'
    },
    {
        id: 'public',
        title: 'Public Sector',
        subtitle: 'B2G: 공공 솔루션',
        description: '교육 및 복지 사각지대 해소를 위한 조기 발굴 시스템',
        tags: ['Student Care', 'Early Warning', 'Triage'],
        image: '/images/usecase-education.png',
        color: '#57534e', // Stone-600
        icon: Globe,
        colSpan: 'lg:col-span-1'
    }
];

export function UseCasesSection() {
    return (
        <section className="relative py-32 px-4 bg-[#000000] overflow-hidden">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-20 space-y-4">
                    <span className="text-stone-400 font-sans text-xs tracking-[0.4em] uppercase font-medium">
                        Emotional Contexts
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif text-stone-100">
                        Real-world Applications
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-auto">
                    {cases.map((item) => (
                        <motion.div
                            key={item.id}
                            className={`relative rounded-3xl overflow-hidden group border border-white/5 ${item.colSpan}`}
                            initial="initial"
                            whileHover="hover"
                            animate="initial"
                        >
                            {/* Background: Minimalist Color Glow */}
                            <div className="absolute inset-0">
                                <motion.div
                                    className="absolute inset-0 opacity-10 transition-colors duration-500"
                                    variants={{
                                        initial: { backgroundColor: 'transparent' },
                                        hover: { backgroundColor: item.color }
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-br from-stone-100/[0.03] to-transparent" />
                            </div>

                            {/* Content */}
                            <div className="relative h-full p-8 flex flex-col justify-between z-10">
                                {/* Header */}
                                <div className="flex justify-between items-start">
                                    <div className="p-3 rounded-full bg-white/5 backdrop-blur-sm group-hover:bg-white/10 transition-colors">
                                        <item.icon className="text-stone-200 w-6 h-6" />
                                    </div>
                                    <ArrowUpRight className="text-stone-500 group-hover:text-stone-100 transition-colors" />
                                </div>

                                {/* Text - Floating Animation */}
                                <motion.div
                                    variants={{
                                        initial: { y: 0 },
                                        hover: { y: -10 }
                                    }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                >
                                    <h3 className="text-3xl font-serif text-stone-100 mb-2 leading-tight">{item.title}</h3>
                                    <p className="text-xs font-sans text-stone-500 mb-4 uppercase tracking-[0.2em] font-medium">
                                        {item.subtitle}
                                    </p>
                                    <p className="text-stone-400 font-light leading-relaxed mb-6 text-[15px]">
                                        {item.description}
                                    </p>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2">
                                        {item.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 rounded-full bg-stone-100/[0.03] border border-stone-100/10 text-[10px] text-stone-400 font-sans tracking-wider uppercase">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
