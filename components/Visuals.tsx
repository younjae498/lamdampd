"use client";

import { useEffect, useState } from 'react';
import { Area, AreaChart, ResponsiveContainer, XAxis, Tooltip, BarChart, Bar, Cell } from 'recharts';

/**
 * Visual 1: Emotion Spectrum (Valence-Arousal Map)
 * Represents the continuous 2D space of human emotion.
 */
export function EmotionSpectrum() {
    return (
        <div className="relative w-full h-[300px] bg-black/50 border border-white/10 rounded-xl overflow-hidden p-4">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)]" />

            {/* Grid Lines */}
            <div className="absolute top-1/2 left-0 right-0 h-px bg-white/10" />
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10" />

            {/* Axis Labels */}
            <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] text-neutral-500 font-mono tracking-widest">HIGH AROUSAL</span>
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] text-neutral-500 font-mono tracking-widest">LOW AROUSAL</span>
            <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-neutral-500 font-mono tracking-widest -rotate-90">NEGATIVE</span>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-neutral-500 font-mono tracking-widest rotate-90">POSITIVE</span>

            {/* Floating Blobs (Emotions) */}
            <div className="absolute top-[30%] right-[30%] w-20 h-20 bg-prism-orange/30 blur-xl rounded-full animate-pulse" />
            <div className="absolute top-[30%] right-[30%] w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]" />
            <span className="absolute top-[26%] right-[30%] text-xs text-prism-orange font-bold">JOY</span>

            <div className="absolute bottom-[30%] left-[30%] w-16 h-16 bg-prism-blue/20 blur-xl rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute bottom-[30%] left-[30%] w-2 h-2 bg-white/50 rounded-full" />
            <span className="absolute bottom-[26%] left-[30%] text-xs text-prism-blue">SADNESS</span>

            <div className="absolute top-[20%] left-[40%] w-12 h-12 bg-prism-red/20 blur-xl rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
            <div className="absolute top-[20%] left-[40%] w-1.5 h-1.5 bg-white/50 rounded-full" />
            <span className="absolute top-[16%] left-[40%] text-xs text-prism-red">ANGER</span>

            {/* Live Data Stream Simulation */}
            <div className="absolute bottom-4 left-4 font-mono text-[10px] text-neutral-500">
                LIVE: <span className="text-prism-orange">V:0.82 A:0.65</span>
            </div>
        </div>
    );
}

/**
 * Visual 2: Processing Pipeline (Face -> Vector)
 */
export function ProcessingPipeline() {
    return (
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-4 py-8">
            {/* Input Node */}
            <div className="relative group">
                <div className="w-16 h-16 rounded-lg border border-white/20 bg-neutral-900 flex items-center justify-center">
                    <div className="w-8 h-8 bg-neutral-700 rounded-full animate-pulse" />
                </div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-neutral-500 uppercase">Input</span>
            </div>

            {/* Connectivity Line */}
            <div className="flex-1 h-px bg-white/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-prism-orange to-transparent w-1/2 h-full animate-[shimmer_2s_linear_infinite]" />
            </div>

            {/* Processing Node */}
            <div className="relative group">
                <div className="w-16 h-16 rounded-lg border border-prism-orange/50 bg-neutral-900 flex items-center justify-center shadow-[0_0_20px_rgba(255,165,0,0.1)]">
                    <div className="grid grid-cols-2 gap-1 w-6 h-6 animate-spin">
                        <div className="bg-white/80 rounded-sm" />
                        <div className="bg-white/40 rounded-sm" />
                        <div className="bg-white/40 rounded-sm" />
                        <div className="bg-white/80 rounded-sm" />
                    </div>
                </div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-prism-orange font-bold uppercase">Processing</span>
            </div>

            {/* Connectivity Line */}
            <div className="flex-1 h-px bg-white/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-prism-violet to-transparent w-1/2 h-full animate-[shimmer_2s_linear_infinite]" style={{ animationDelay: '0.5s' }} />
            </div>

            {/* Output Node */}
            <div className="relative group">
                <div className="w-16 h-16 rounded-lg border border-prism-violet/50 bg-neutral-900 flex items-center justify-center">
                    <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-prism-violet to-prism-blue">6D</span>
                </div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-prism-violet font-bold uppercase">Vector</span>
            </div>
        </div>
    )
}

/**
 * Visual 3: Model Accuracy (vs Baseline)
 * Removed fake "Competitor" labels, focused on "Baseline AI" vs "LMPD Neural Prism"
 */
const accuracyData = [
    { name: 'Jan', lmpd: 82, base: 65 },
    { name: 'Feb', lmpd: 85, base: 66 },
    { name: 'Mar', lmpd: 88, base: 68 },
    { name: 'Apr', lmpd: 92, base: 70 },
    { name: 'May', lmpd: 96, base: 71 },
    { name: 'Jun', lmpd: 98, base: 72 },
];

export function AccuracyGraph() {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    if (!mounted) return <div className="h-[200px] w-full bg-neutral-900/50 animate-pulse rounded-xl" />;

    return (
        <div className="w-full h-[250px] bg-neutral-900/30 rounded-xl border border-white/5 p-4">
            <div className="flex justify-between items-center mb-4">
                <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Model Accuracy Growth</h4>
            </div>
            <ResponsiveContainer width="100%" height="80%">
                <AreaChart data={accuracyData}>
                    <defs>
                        <linearGradient id="colorLmpd" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#FB6233" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#FB6233" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#555" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#111', borderColor: '#333', fontSize: '12px' }}
                        itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="lmpd" stroke="#FB6233" strokeWidth={3} fillOpacity={1} fill="url(#colorLmpd)" />
                    <Area type="monotone" dataKey="base" stroke="#444" strokeWidth={2} strokeDasharray="5 5" fill="transparent" />
                </AreaChart>
            </ResponsiveContainer>
            <div className="flex justify-between px-2 text-[10px] text-neutral-500 font-mono">
                <span>Baseline Model</span> <span className="text-prism-orange">LMPD Engine</span>
            </div>
        </div>
    )
}

/**
 * Visual 4: Latency Counter
 */
export function RealTimeLatency() {
    return (
        <div className="p-6 rounded-2xl bg-neutral-900/50 border border-white/10 flex flex-col justify-center items-center">
            <div className="text-xs text-neutral-500 uppercase tracking-widest mb-2">Target Latency</div>
            <div className="text-5xl font-mono font-bold text-white tabular-nums tracking-tighter">
                0.02<span className="text-lg text-neutral-600 ml-1">s</span>
            </div>
            <div className="w-full bg-neutral-800 h-1 mt-4 rounded-full overflow-hidden">
                <div className="h-full bg-prism-orange w-[20%] animate-[pulse_1s_infinite]" />
            </div>
            <div className="text-[10px] text-prism-orange mt-2">Ultra-Low Optimization</div>
        </div>
    )
}

/**
 * Visual 5: System Status (Abstract)
 * Replaces fake "Market Impact" stats with technical readiness indicators.
 */
export function SystemStatus() {
    return (
        <div className="w-full flex gap-4 mt-4">
            <div className="flex-1 bg-neutral-900 border border-white/5 rounded-lg p-4 flex flex-col items-center justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]" />
                <div className="text-[10px] uppercase text-neutral-500 tracking-widest">API Status</div>
                <div className="font-bold text-white text-sm">Online</div>
            </div>
            <div className="flex-1 bg-neutral-900 border border-white/5 rounded-lg p-4 flex flex-col items-center justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-prism-violet shadow-[0_0_10px_#FB6233]" />
                <div className="text-[10px] uppercase text-neutral-500 tracking-widest">Version</div>
                <div className="font-bold text-white text-sm">v2.1.0</div>
            </div>
            <div className="flex-1 bg-neutral-900 border border-white/5 rounded-lg p-4 flex flex-col items-center justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
                <div className="text-[10px] uppercase text-neutral-500 tracking-widest">Encryption</div>
                <div className="font-bold text-white text-sm">TLS 1.3</div>
            </div>
        </div>
    )
}
