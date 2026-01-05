'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Activity, Radio, Cpu, Database, Zap, Clock, ShieldCheck, ChevronRight } from 'lucide-react';

// Emotion Channels Configuration
const EMOTION_CHANNELS = [
    { id: 'P', name: 'Pleasure', color: '#60a5fa', fullName: 'Pleasure (긍정)' },
    { id: 'E', name: 'Engagement', color: '#a78bfa', fullName: 'Engagement (몰입)' },
    { id: 'S', name: 'Stress', color: '#fb923c', fullName: 'Stress (스트레스)' },
    { id: 'M', name: 'Motivation', color: '#fbbf24', fullName: 'Motivation (동기)' },
    { id: 'A', name: 'Arousal', color: '#4ade80', fullName: 'Arousal (각성)' },
    { id: 'D', name: 'Depression', color: '#818cf8', fullName: 'Depression (우울)' },
];

const SystemMonitor = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [elapsed, setElapsed] = useState(0);
    const [status, setStatus] = useState<'MONITORING' | 'ANALYZING' | 'DETECTED'>('MONITORING');
    const [logs, setLogs] = useState<string[]>([]);

    // Internal state for values to avoid React render loop lag, we use refs for animation loop
    const vectorsRef = useRef(EMOTION_CHANNELS.map(() => Math.random()));
    const historyRef = useRef(EMOTION_CHANNELS.map(() => new Array(300).fill(0))); // 300 points for longer history

    // Visible state for UI numbers
    const [displayVectors, setDisplayVectors] = useState(EMOTION_CHANNELS.map(() => 0));

    useEffect(() => {
        // High-frequency simulation loop (60fps synced)
        let frameId = 0;
        let lastTime = performance.now();
        let logTimer = 0;

        const systemLogs = [
            'Packet sequence verified',
            'Layer-4 fusion: OK',
            'Drift delta < 0.05%',
            'Updating manifold projection',
            'Neural baseline calibrated',
            'GSR variance within noise floor',
            'Heart rate variability parsed',
            'Context vector re-aligned',
            'Subconscious pattern detected',
            'Sequence buffer flushed'
        ];

        const animate = (time: number) => {
            const delta = time - lastTime;

            if (delta > 33) { // Update Logic at ~30fps equivalent or faster
                lastTime = time;

                // 1. Update Vectors using smoother random walk (Perlin-ish)
                vectorsRef.current = vectorsRef.current.map((val, idx) => {
                    const change = (Math.random() - 0.5) * 0.05; // Small precise changes
                    let newVal = val + change;
                    // Elastic pull slightly towards center to keep in bounds
                    newVal += (0.5 - newVal) * 0.02;
                    return Math.max(0.05, Math.min(0.95, newVal));
                });

                // 2. Update History Buffer
                historyRef.current.forEach((arr, idx) => {
                    arr.shift();
                    arr.push(vectorsRef.current[idx]);
                });

                // 3. Update Status Randomly
                if (Math.random() > 0.995) {
                    const statuses: ('MONITORING' | 'ANALYZING' | 'DETECTED')[] = ['MONITORING', 'ANALYZING', 'DETECTED'];
                    setStatus(statuses[Math.floor(Math.random() * statuses.length)]);
                }

                // 4. Update Logs occasionally
                logTimer += delta;
                if (logTimer > 1200) { // Every 1.2s
                    logTimer = 0;
                    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', fractionalSecondDigits: 2 });
                    const newLog = `[${timestamp}] ${systemLogs[Math.floor(Math.random() * systemLogs.length)]}`;
                    setLogs(prev => [newLog, ...prev].slice(0, 12)); // Keep 12 lines
                }

                // 5. Update Elapsed Time
                setElapsed(prev => prev + delta / 1000);

                // 6. Sync to UI (throttled slightly by React, which is fine)
                setDisplayVectors([...vectorsRef.current]);
            }

            // --- RENDER CANVAS ---
            const canvas = canvasRef.current;
            if (canvas) {
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    const w = canvas.width;
                    const h = canvas.height;

                    ctx.clearRect(0, 0, w, h);

                    // Draw Dynamic Grid
                    ctx.strokeStyle = '#1e293b'; // slate-800
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    // Moving vertical grid lines
                    const gridOffset = (Date.now() / 50) % 50;
                    for (let x = -gridOffset; x < w; x += 50) {
                        ctx.moveTo(x, 0); ctx.lineTo(x, h);
                    }
                    // Static horizontal lines
                    for (let y = 0; y < h; y += 40) {
                        ctx.moveTo(0, y); ctx.lineTo(w, y);
                    }
                    ctx.stroke();

                    // Draw Channels
                    historyRef.current.forEach((dataArr, idx) => {
                        const channel = EMOTION_CHANNELS[idx];
                        ctx.strokeStyle = channel.color;
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();

                        // Draw Path
                        for (let i = 0; i < dataArr.length; i++) {
                            const x = (i / (dataArr.length - 1)) * w;
                            const y = h - (dataArr[i] * (h - 20) + 10);
                            if (i === 0) ctx.moveTo(x, y);
                            else ctx.lineTo(x, y);
                        }
                        ctx.stroke();

                        // Draw endpoint glow pulse
                        const endY = h - (dataArr[dataArr.length - 1] * (h - 20) + 10);
                        ctx.fillStyle = channel.color;
                        ctx.beginPath();
                        ctx.arc(w - 2, endY, 2, 0, Math.PI * 2);
                        ctx.fill();
                    });
                }
            }

            frameId = requestAnimationFrame(animate);
        };

        frameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frameId);
    }, []);

    return (
        <div className="w-full bg-[#0B0F17] rounded-xl overflow-hidden border border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.5)] font-mono text-xs relative group ring-1 ring-white/5">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between px-4 py-3 bg-[#111928] border-b border-slate-800 gap-2 md:gap-0">
                <div className="flex items-center gap-3">
                    <Activity size={16} className="text-emerald-500 animate-pulse shrink-0" />
                    <span className="text-emerald-500 font-bold tracking-[0.2em] text-sm max-md:text-xs">SYSTEM_MONITOR_V2.4</span>
                </div>
                <div className="flex items-center gap-4 text-slate-400 max-md:text-[10px] max-md:gap-2 justify-between w-full md:w-auto">
                    <span className="flex items-center gap-2">
                        <Clock size={12} />
                        T+{elapsed.toFixed(1)}s
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${status === 'MONITORING' ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' :
                        status === 'ANALYZING' ? 'bg-amber-500/10 border-amber-500/40 text-amber-400' :
                            'bg-red-500/10 border-red-500/40 text-red-400 animate-pulse'
                        }`}>
                        {status}
                    </span>
                </div>
            </div>

            {/* Main Content: Vertical Stack */}
            <div className="p-1 space-y-1 bg-[#0f172a]/50">

                {/* 1. Large Timeline Graph (Extended History) */}
                <div className="relative h-64 w-full bg-[#020617] border-y border-slate-800">
                    <canvas ref={canvasRef} width={800} height={256} className="w-full h-full" />
                    {/* Legend Overlay */}
                    <div className="absolute top-2 left-2 flex flex-col gap-1 bg-black/60 p-2 rounded border border-white/10 backdrop-blur-sm">
                        {EMOTION_CHANNELS.map((ch, idx) => (
                            <div key={ch.id} className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: ch.color }}></span>
                                <span className="text-[10px] text-slate-300 w-24">{ch.name}</span>
                                <span className="text-[10px] font-bold w-8 text-right" style={{ color: ch.color }}>{(displayVectors[idx] * 100).toFixed(0)}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-1 p-3">
                    {/* 2. Detailed Channel Metrics (Left Col) */}
                    <div className="md:col-span-8 grid grid-cols-2 gap-2">
                        {EMOTION_CHANNELS.map((ch, idx) => (
                            <div key={ch.id} className="bg-[#1e293b]/40 border border-slate-800 p-2 rounded flex flex-col gap-1">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-slate-400 text-[10px] font-semibold">{ch.fullName}</span>
                                    <span className="text-[10px]" style={{ color: ch.color }}>{(displayVectors[idx] * 100).toFixed(1)}%</span>
                                </div>
                                {/* Progress Bar */}
                                <div className="h-1.5 w-full bg-[#0f172a] rounded-full overflow-hidden">
                                    <div
                                        className="h-full transition-transform duration-100 ease-linear rounded-full"
                                        style={{
                                            width: '100%',
                                            backgroundColor: ch.color,
                                            transform: `translateX(-${100 - (displayVectors[idx] * 100)}%)`
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* 3. System Logs (Right Col) */}
                    <div className="md:col-span-4 bg-black border border-slate-800 rounded p-2 overflow-hidden flex flex-col h-full min-h-[140px]">
                        <div className="flex items-center gap-2 text-slate-500 mb-2 pb-2 border-b border-slate-800/50">
                            <Database size={10} />
                            <span className="text-[10px]">EVENT_LOG_STREAM</span>
                        </div>
                        <div className="flex-1 overflow-hidden relative">
                            {logs.map((log, i) => (
                                <div key={i} className="mb-1 text-[9px] text-slate-400 truncate flex gap-1 animate-in slide-in-from-left-2 fade-in duration-300">
                                    <span className="text-emerald-900">::</span>
                                    {log}
                                </div>
                            ))}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Status Bar */}
            <div className="flex justify-between bg-[#0B0F17] px-4 py-1.5 border-t border-slate-800 text-[10px] text-slate-600">
                <div className="flex gap-6">
                    <span className="flex items-center gap-1.5"><Cpu size={10} /> CORE_A: ACTIVE</span>
                    <span className="flex items-center gap-1.5"><Zap size={10} /> POWER: STABLE</span>
                    <span className="flex items-center gap-1.5"><ShieldCheck size={10} /> SECURITY: ENCRYPTED-256</span>
                </div>
                <div className="flex items-center gap-1 text-emerald-500/50">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                    ONLINE
                </div>
            </div>
        </div>
    );
};

export default SystemMonitor;
