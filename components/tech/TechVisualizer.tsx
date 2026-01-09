'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// 감정 데이터 스트림 (Mock Data) - Warm Theme
const LOG_DATA = [
    { id: 1, text: "내일이 오는 게 조금 불안해요...", mood: "불안", color: "#d97706" }, // Amber-600
    { id: 2, text: "오늘 본 노을은 정말 따뜻했어요.", mood: "기쁨", color: "#fbbf24" }, // Amber-400
    { id: 3, text: "결국 모든 게 다 괜찮아질 거예요.", mood: "평온", color: "#a8a29e" }, // Stone-400
    { id: 4, text: "자꾸만 마음 한구석이 허전하네요.", mood: "슬픔", color: "#57534e" }, // Stone-600
];

export function TechVisualizer() {
    const [activeLog, setActiveLog] = useState(0);
    const [pointPos, setPointPos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveLog((prev) => {
                const next = (prev + 1) % LOG_DATA.length;
                const nextMood = LOG_DATA[next].mood;

                // 감정에 따른 영역(Quadrant) 좌표 설정
                // x: [-120, 120], y: [-120, 120] 범위 내에서 이동
                let targetX = 0;
                let targetY = 0;

                const range = 80;
                const offset = 30;

                if (nextMood === "불안") {       // Top-Left
                    targetX = -(Math.random() * range + offset);
                    targetY = -(Math.random() * range + offset);
                } else if (nextMood === "기쁨") { // Top-Right
                    targetX = (Math.random() * range + offset);
                    targetY = -(Math.random() * range + offset);
                } else if (nextMood === "평온") { // Bottom-Right
                    targetX = (Math.random() * range + offset);
                    targetY = (Math.random() * range + offset);
                } else if (nextMood === "슬픔") { // Bottom-Left
                    targetX = -(Math.random() * range + offset);
                    targetY = (Math.random() * range + offset);
                }

                setPointPos({ x: targetX, y: targetY });
                return next;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const currentData = LOG_DATA[activeLog];
    const prevIndex = (activeLog - 1 + LOG_DATA.length) % LOG_DATA.length;
    const nextIndex = (activeLog + 1) % LOG_DATA.length;
    const displayIndices = [prevIndex, activeLog, nextIndex];

    return (
        <div className="relative w-full h-[450px] md:h-[550px] flex flex-col md:flex-row gap-4 p-4">
            {/* Left/Top: Data Stream Log */}
            <div className="md:w-1/3 h-[250px] md:h-full bg-stone-900/30 backdrop-blur-xl rounded-2xl p-6 overflow-hidden flex flex-col border border-white/5">
                <div className="text-stone-500 mb-4 border-b border-stone-800 pb-2 tracking-widest font-sans flex justify-between items-center">
                    <span className="font-bold text-[11px]">실시간 감정 데이터 스트림</span>
                    <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse shadow-[0_0_8px_rgba(217,119,6,0.5)]" />
                </div>

                <div className="flex-1 relative flex flex-col justify-center items-center perspective-[1000px]">
                    <AnimatePresence initial={false}>
                        {displayIndices.map((idx: number, i: number) => {
                            const isPrev = i === 0;
                            const isActive = i === 1;
                            const isNext = i === 2;

                            return (
                                <motion.div
                                    key={idx}
                                    initial={{
                                        opacity: 0,
                                        y: isPrev ? -180 : isNext ? 180 : 0,
                                        scale: 0.75,
                                        z: -100,
                                        rotateX: 0
                                    }}
                                    animate={{
                                        opacity: isActive ? 1 : 0.45,
                                        y: isPrev ? -120 : isNext ? 120 : 0,
                                        scale: isActive ? 1 : 0.85,
                                        z: isActive ? 0 : -50,
                                        rotateX: 0,
                                        filter: isActive ? 'blur(0px)' : 'blur(0.5px)',
                                    }}
                                    exit={{
                                        opacity: 0,
                                        y: isPrev ? -180 : isNext ? 180 : 0,
                                        scale: 0.75,
                                        z: -100,
                                        rotateX: 0
                                    }}
                                    transition={{
                                        duration: 1,
                                        ease: [0.22, 1, 0.36, 1]
                                    }}
                                    className="absolute w-full px-2"
                                    style={{ zIndex: isActive ? 20 : 10 }}
                                >
                                    <div
                                        className={`flex justify-between items-center border-l-4 pl-4 py-4 rounded-r-xl backdrop-blur-md transition-all duration-700
                                            ${isActive ? 'bg-stone-800/40 shadow-xl border-opacity-100' : 'bg-stone-800/10 border-opacity-30'}`}
                                        style={{ borderColor: LOG_DATA[idx].color }}
                                    >
                                        <div className="flex flex-col gap-1.5 min-w-0">
                                            <span className="text-stone-500 font-mono text-[9px] tracking-tighter opacity-70">
                                                ID: {LOG_DATA[idx].id.toString().padStart(4, '0')}
                                            </span>
                                            <span className="font-sans font-medium leading-tight tracking-tight text-stone-200 text-[17px] md:text-[19px] transition-colors duration-700">
                                                "{LOG_DATA[idx].text}"
                                            </span>
                                        </div>
                                        {isActive && (
                                            <motion.span
                                                initial={{ opacity: 0, x: 10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                style={{
                                                    color: LOG_DATA[idx].color,
                                                    backgroundColor: `${LOG_DATA[idx].color}15`,
                                                    borderColor: `${LOG_DATA[idx].color}30`
                                                }}
                                                className="font-sans font-bold px-4 py-1.5 rounded-full text-[12px] border tracking-tight shadow-md shrink-0 transition-colors duration-700"
                                            >
                                                {LOG_DATA[idx].mood}
                                            </motion.span>
                                        )}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            </div>

            {/* Right/Bottom: 4D Vector Space */}
            <div className="flex-1 bg-stone-950/60 backdrop-blur-2xl rounded-2xl relative overflow-hidden flex items-center justify-center border border-white/5 shadow-2xl">

                {/* Ambient Dynamic Background Glow */}
                <motion.div
                    animate={{
                        background: `radial-gradient(circle at center, ${currentData.color}20 0%, transparent 70%)`,
                        opacity: [0.3, 0.5, 0.3],
                        scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 blur-[80px]"
                />

                {/* Vector Space Mesh */}
                <motion.div
                    animate={{
                        opacity: 0.1,
                    }}
                    className="absolute inset-0"
                    style={{
                        backgroundImage: `radial-gradient(${currentData.color} 1.5px, transparent 1.5px)`,
                        backgroundSize: '32px 32px'
                    }}
                />

                <motion.div
                    animate={{
                        borderColor: `${currentData.color}20`,
                    }}
                    className="absolute inset-0 border-2 rounded-2xl pointer-events-none"
                />

                <div className="relative w-80 h-80 flex items-center justify-center">
                    {/* Quadrant Labels */}
                    <div className="absolute top-4 left-4 text-[9px] font-sans font-bold text-stone-500 uppercase tracking-widest">불안</div>
                    <div className="absolute top-4 right-4 text-[9px] font-sans font-bold text-stone-500 uppercase tracking-widest">기쁨</div>
                    <div className="absolute bottom-4 left-4 text-[9px] font-sans font-bold text-stone-500 uppercase tracking-widest">슬픔</div>
                    <div className="absolute bottom-4 right-4 text-[9px] font-sans font-bold text-stone-500 uppercase tracking-widest">평온</div>

                    {/* Minimal Axis - Increased Visibility */}
                    <motion.div
                        animate={{ backgroundColor: `${currentData.color}30` }}
                        className="absolute w-full h-[1.5px]"
                    />
                    <motion.div
                        animate={{ backgroundColor: `${currentData.color}30` }}
                        className="absolute h-full w-[1.5px]"
                    />

                    {/* Active Data Point with Label */}
                    <motion.div
                        animate={{
                            x: pointPos.x,
                            y: pointPos.y
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 30,
                            damping: 20
                        }}
                        className="absolute"
                    >
                        {/* Point Visualization */}
                        <div className="relative w-4 h-4 rounded-full flex items-center justify-center" style={{ backgroundColor: currentData.color }}>
                            <div className="absolute inset-0 rounded-full animate-ping opacity-50" style={{ backgroundColor: currentData.color }} />
                            <div className="absolute inset-[-10px] rounded-full blur-md opacity-30" style={{ backgroundColor: currentData.color }} />
                        </div>

                        {/* Floating Metadata Label */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 10 }}
                            key={activeLog}
                            className="absolute left-full top-1/2 -translate-y-1/2 ml-4 flex flex-col gap-1 pointer-events-none"
                        >
                            <div className="bg-stone-900/90 backdrop-blur-md border border-stone-700/50 px-3 py-1.5 rounded-lg shadow-xl min-w-24">
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: currentData.color }} />
                                    <span className="text-[11px] font-sans font-bold tracking-tight text-stone-200">
                                        {currentData.mood}
                                    </span>
                                </div>
                                <div className="font-mono text-[8px] text-stone-500 space-y-0.5">
                                    <div className="flex justify-between gap-4">
                                        <span className="opacity-50">벡터_X</span>
                                        <span className="text-stone-400">{pointPos.x.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between gap-4">
                                        <span className="opacity-50">벡터_Y</span>
                                        <span className="text-stone-400">{pointPos.y.toFixed(2)}</span>
                                    </div>
                                    <div className="pt-1 border-t border-stone-800 text-[7px] tracking-widest text-amber-500/50">
                                        4D_데이터_동기화
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </div >
    );
}
