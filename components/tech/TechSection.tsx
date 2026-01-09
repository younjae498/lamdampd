import { motion } from "framer-motion";
export function TechSection() {
    return (
        <section className="relative py-32 px-4 bg-[#000000] overflow-hidden">

            {/* Content Container */}
            <div className="relative z-10 container mx-auto">
                {/* Minimalist Background Glow - Warm */}
                <div className="absolute -top-40 -right-20 w-[600px] h-[600px] bg-amber-900/10 blur-[120px] rounded-full pointer-events-none" />

                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Text Area */}
                    <div className="lg:w-1/3 space-y-8">
                        <span className="text-stone-400 font-sans text-[10px] tracking-[0.4em] uppercase border-b border-stone-800 pb-2 font-bold">
                            Engine Core: Neural Prism™
                        </span>

                        <h2 className="text-5xl md:text-7xl font-serif text-stone-100 leading-[1.05] tracking-tighter">
                            LMPD 6-DL<br />
                            <span className="text-amber-200/80 font-medium">Analysis Engine</span>
                        </h2>

                        <div className="space-y-6">
                            <p className="text-stone-200 text-xl md:text-2xl font-sans font-bold leading-tight">
                                단순 텍스트 분석이 아닙니다.
                            </p>
                            <p className="text-stone-400 text-lg md:text-xl font-sans font-light leading-relaxed border-l-4 border-amber-900/50 pl-6">
                                LMPD는 <span className="text-stone-200 font-medium">보이지 않는 감정</span>을 고차원 데이터로 변환하여<br />
                                <span className="text-amber-700/80 font-medium">감정의 흐름</span>을 실시간으로 정밀 추적합니다.
                            </p>
                            <p className="text-stone-500 text-base md:text-lg font-sans font-light leading-relaxed">
                                복잡한 연산 결과를 <span className="text-stone-300 font-medium">2D 이미지로 시각화</span>하여,<br />
                                AI가 인간도 놓치는 감정 패턴을 학습합니다.
                            </p>
                        </div>

                        <div className="space-y-3 pt-4">
                            {[
                                "Emotion Embedding (6D) 생성",
                                "Emotion Fingerprint Image 생성",
                                "Emotion State 추론 및 불확실성 계산",
                                "변화 감지(Drift) 및 위험 신호 탐지",
                                "개입 추천(Intervention Routing) 알고리즘"
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 * i }}
                                    className="flex items-center gap-3 text-base md:text-lg text-stone-400 font-normal"
                                >
                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-700 flex-shrink-0" />
                                    <span>{feature}</span>
                                </motion.div>
                            ))}
                        </div>

                        {/* "White Mode" Acrylic Cards Layering */}
                        <div className="relative pt-8">
                            {/* Base Layer */}
                            <div className="absolute top-8 left-4 w-full h-full bg-stone-100/5 rounded-2xl blur-sm" />
                            {/* Top Layer (Acrylic) */}
                            <div className="relative p-6 rounded-2xl bg-stone-900/60 backdrop-blur-md border border-white/5 shadow-xl overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-stone-100/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="grid grid-cols-2 gap-8 relative z-10">
                                    <div>
                                        <div className="text-5xl md:text-6xl font-mono font-black text-stone-200 tracking-tight">95%+</div>
                                        <div className="text-xs md:text-sm font-sans font-semibold text-amber-700/80 uppercase tracking-wider mt-2">Target Accuracy</div>
                                    </div>
                                    <div>
                                        <div className="text-5xl md:text-6xl font-mono font-black text-amber-700/80 tracking-tight">6-DL</div>
                                        <div className="text-xs md:text-sm font-sans font-semibold text-stone-400 uppercase tracking-wider mt-2">Multi-layer Analysis</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Visualizer Area: Vector Lines */}
                    <div className="lg:w-2/3 w-full h-[500px] rounded-3xl border border-white/5 bg-[#1c1917]/50 backdrop-blur-sm relative overflow-hidden">
                        {/* Simulation of Vector Lines */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <TechVisualizer />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
import { TechVisualizer } from "./TechVisualizer";
