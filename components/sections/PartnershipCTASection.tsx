'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, FileText, ArrowRight } from 'lucide-react';

export function PartnershipCTASection() {
    const cards = [
        {
            title: "Business Inquiry",
            sub: "비즈니스 도입 문의",
            desc: "SDK/API 연동 및 기업용 솔루션 도입에 관한 상세 안내를 도와드립니다.",
            icon: Mail,
            color: "from-amber-500 to-orange-500",
            emailSubject: "비즈니스 도입 문의"
        },
        {
            title: "Partnership",
            sub: "기술 및 사업 협력",
            desc: "공동 연구, 투자, 글로벌 진출 등 LMPD와 함께 성장할 파트너를 찾습니다.",
            icon: Phone,
            color: "from-stone-500 to-stone-400",
            emailSubject: "파트너십 상담"
        },
        {
            title: "Request Materials",
            sub: "상세 자료 요청",
            desc: "LMPD의 기술 백서, 브로슈어, 시장 분석 보고서 등 상세 정보를 제공합니다.",
            icon: FileText,
            color: "from-orange-600 to-rose-500",
            emailSubject: "자료 요청"
        }
    ];

    return (
        <section className="relative py-32 px-4 bg-[#000000]">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-20 space-y-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif text-stone-100 max-w-4xl mx-auto leading-tight"
                    >
                        함께 성장할 <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">파트너를 찾습니다</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-stone-400 max-w-2xl mx-auto font-light"
                    >
                        감정 AI의 미래를 함께 만들어갈 파트너사, 투자자, 연구기관을 기다립니다.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {cards.map((card, i) => (
                        <motion.a
                            key={i}
                            href={`mailto:johan.yu@lamdampd.com?subject=${card.emailSubject}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="group relative p-8 rounded-[32px] bg-stone-100/[0.02] border border-stone-100/10 hover:border-amber-500/30 transition-all overflow-hidden"
                        >
                            {/* Accent Glow */}
                            <div className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity animate-pulse`} />

                            <div className="relative z-10">
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} p-[1px] mb-8 group-hover:scale-110 transition-transform`}>
                                    <div className="w-full h-full rounded-2xl bg-[#0c0a09] flex items-center justify-center">
                                        <card.icon className="text-stone-200 w-6 h-6" />
                                    </div>
                                </div>
                                <h3 className="text-2xl font-serif text-stone-100 mb-1 leading-tight">{card.title}</h3>
                                <p className="text-[10px] font-sans text-stone-500 uppercase tracking-[0.2em] mb-4 font-medium">{card.sub}</p>
                                <p className="text-stone-400 text-sm font-light leading-relaxed mb-8">
                                    {card.desc}
                                </p>
                                <div className="flex items-center gap-2 text-stone-300 text-sm font-medium">
                                    <span>문의하기</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
