'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Activity, Zap, Cpu, Lock, Signal } from 'lucide-react';

// Emotion Channels Configuration
const EMOTION_CHANNELS = [
    { id: 'P', name: 'Pleasure', color: '#60a5fa', fullName: 'Pleasure' },    // Blue
    { id: 'E', name: 'Engagement', color: '#c084fc', fullName: 'Engagement' }, // Purple
    { id: 'S', name: 'Stress', color: '#fb923c', fullName: 'Stress' },         // Orange
    { id: 'M', name: 'Motivation', color: '#fbbf24', fullName: 'Motivation' }, // Amber
    { id: 'A', name: 'Arousal', color: '#4ade80', fullName: 'Arousal' },       // Green
    { id: 'D', name: 'Depression', color: '#818cf8', fullName: 'Depression' }, // Indigo
];

const SystemMonitor = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [elapsed, setElapsed] = useState(0);
    const [status, setStatus] = useState<'MONITORING' | 'ANALYZING' | 'DETECTED'>('MONITORING');

    // Internal state for values
    const vectorsRef = useRef(EMOTION_CHANNELS.map(() => Math.random() * 0.5 + 0.25));
    const historyRef = useRef(EMOTION_CHANNELS.map(() => new Array(150).fill(0.5))); // Shorter history for cleaner look

    // Visible state for UI numbers
    const [displayVectors, setDisplayVectors] = useState(EMOTION_CHANNELS.map(() => 0));

    useEffect(() => {
        let frameId = 0;
        let lastTime = performance.now();

        const animate = (time: number) => {
            const delta = time - lastTime;

            if (delta > 33) { // ~30fps update logic
                lastTime = time;

                // 1. Update Vectors (smoother random walk)
                vectorsRef.current = vectorsRef.current.map((val) => {
                    const change = (Math.random() - 0.5) * 0.08;
                    let newVal = val + change;
                    newVal += (0.5 - newVal) * 0.05; // Stronger pull to center
                    return Math.max(0.1, Math.min(0.9, newVal));
                });

                // 2. Update History
                historyRef.current.forEach((arr, idx) => {
                    arr.shift();
                    arr.push(vectorsRef.current[idx]);
                });

                // 3. Update Status
                if (Math.random() > 0.99) {
                    const statuses: ('MONITORING' | 'ANALYZING' | 'DETECTED')[] = ['MONITORING', 'ANALYZING', 'DETECTED'];
                    setStatus(statuses[Math.floor(Math.random() * statuses.length)]);
                }

                // 4. Update Time
                setElapsed(prev => prev + delta / 1000);

                // 5. Sync UI
                setDisplayVectors([...vectorsRef.current]);
            }

            // --- RENDER CANVAS ---
            const canvas = canvasRef.current;
            const container = containerRef.current;

            if (canvas && container) {
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    // Responsive sizing
                    const rect = container.getBoundingClientRect();
                    canvas.width = rect.width;
                    canvas.height = rect.height; // Fill container exactly

                    const w = canvas.width;
                    const h = canvas.height;

                    ctx.clearRect(0, 0, w, h);

                    // No Grid - Clean Look

                    // Draw Channels
                    historyRef.current.forEach((dataArr, idx) => {
                        const channel = EMOTION_CHANNELS[idx];

                        // Glow Effect
                        ctx.shadowBlur = 10;
                        ctx.shadowColor = channel.color;
                        ctx.strokeStyle = channel.color;
                        ctx.lineWidth = 2;
                        ctx.lineJoin = 'round';
                        ctx.lineCap = 'round';

                        ctx.beginPath();
                        for (let i = 0; i < dataArr.length; i++) {
                            const x = (i / (dataArr.length - 1)) * w;
                            // Smooth interpolation for Y
                            const y = h - (dataArr[i] * (h * 0.6) + h * 0.2); // Keep within middle 60%
                            if (i === 0) ctx.moveTo(x, y);
                            else ctx.lineTo(x, y);
                        }
                        ctx.stroke();

                        // Reset shadow for next operations
                        ctx.shadowBlur = 0;
                    });
                }
            }
            frameId = requestAnimationFrame(animate);
        };

        frameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frameId);
    }, []);

    return (
        <div className="w-full bg-black/40 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative">
            {/* Header / Status Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
                    <span className="text-sm font-bold tracking-widest text-white/90">LIVE MONITOR</span>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono text-white/50">
                    <span className="flex items-center gap-1.5">
                        <Activity size={12} /> T+{elapsed.toFixed(1)}s
                    </span>
                    <span className={`px-2 py-0.5 rounded-full font-bold border ${status === 'MONITORING' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                            status === 'ANALYZING' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' :
                                'bg-red-500/10 border-red-500/20 text-red-400 animate-pulse'
                        }`}>
                        {status}
                    </span>
                </div>
            </div>

            {/* Main Visual Layout - Fixed Height */}
            <div className="grid grid-cols-1 md:grid-cols-3 h-auto md:h-[360px]">

                {/* Left: Graph Area (2/3 width on desktop) */}
                <div className="relative md:col-span-2 bg-gradient-to-b from-transparent to-black/20 min-h-[250px]" ref={containerRef}>
                    <canvas ref={canvasRef} className="w-full h-full block" />

                    {/* Floating Labels on Graph */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-3">
                        {EMOTION_CHANNELS.map((ch) => (
                            <div key={ch.id} className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-white/5">
                                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: ch.color }} />
                                <span className="text-[10px] text-white/70 font-medium">{ch.id}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Metrics Panel (1/3 width) */}
                <div className="border-t md:border-t-0 md:border-l border-white/5 bg-white/[0.02] p-5 flex flex-col justify-between gap-4 md:gap-0">

                    <div className="space-y-3">
                        <div className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3">Signal Analysis</div>
                        {EMOTION_CHANNELS.map((ch, idx) => (
                            <div key={ch.id} className="flex items-center justify-between group">
                                <span className="text-xs text-white/60 group-hover:text-white transition-colors">{ch.fullName}</span>
                                <div className="flex items-center gap-2">
                                    <div className="h-1 w-16 bg-white/10 rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full transition-all duration-300"
                                            style={{ width: `${displayVectors[idx] * 100}%`, backgroundColor: ch.color }}
                                        />
                                    </div>
                                    <span className="text-xs font-mono w-8 text-right text-white/80">
                                        {(displayVectors[idx] * 100).toFixed(0)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="pt-4 border-t border-white/5 grid grid-cols-2 gap-2">
                        <div className="bg-white/5 rounded-lg p-2.5 flex flex-col items-center justify-center gap-1">
                            <Cpu size={14} className="text-white/40" />
                            <span className="text-[10px] text-white/40">NEURAL ENGINE</span>
                            <span className="text-xs text-emerald-400 font-bold">ACTIVE</span>
                        </div>
                        <div className="bg-white/5 rounded-lg p-2.5 flex flex-col items-center justify-center gap-1">
                            <Signal size={14} className="text-white/40" />
                            <span className="text-[10px] text-white/40">LATENCY</span>
                            <span className="text-xs text-prism-blue font-bold">4ms</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SystemMonitor;
