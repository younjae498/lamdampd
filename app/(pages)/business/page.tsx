import Image from "next/image";
import Link from "next/link";
import { TrendingUp, PieChart } from "lucide-react";
import { UsersPictogram, HandshakePictogram, ScalePictogram, CoinsPictogram } from "@/components/ui/pictograms";

export default function BusinessPage() {
    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-prism-orange/30 font-sans overflow-x-hidden pt-24">

            {/* HERO */}
            <section className="px-6 md:px-12 lg:px-24 mb-32 max-md:mb-8 min-h-[70vh] flex items-center">
                <div className="max-w-5xl">
                    <span className="text-prism-orange font-mono text-sm tracking-widest uppercase mb-6 block">
                        Business Model
                    </span>
                    <h1 className="text-7xl md:text-9xl font-black leading-[0.9] mb-12 max-md:mb-4 max-md:text-4xl" style={{ letterSpacing: '0' }}>
                        확장 가능한
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-prism-orange to-prism-red">
                            수익 구조
                        </span>
                    </h1>
                    <p className="text-2xl text-muted-foreground font-light leading-relaxed">
                        단일 수익원에 의존하지 않는 견고한 포트폴리오.
                        <br />
                        B2C, B2B, B2G까지—감정 데이터의 가치를 극대화합니다.
                    </p>
                </div>
            </section>

            {/* 시장 기회 */}
            <section className="px-6 md:px-12 lg:px-24 mb-32 max-md:mb-8 max-md:py-8 bg-card/50 border-y border-border">
                <div className="mb-16">
                    <h2 className="text-6xl font-bold mb-6 max-md:text-2xl">시장 기회</h2>
                    <p className="text-xl text-muted-foreground max-w-3xl">
                        Emotion AI 시장은 연평균 21.9% 성장하는 고성장 산업입니다.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 max-md:gap-2">
                    <div className="p-8 border border-border rounded-2xl bg-card hover:border-prism-orange transition-colors max-md:p-3">
                        <div className="text-6xl font-bold mb-2 max-md:text-2xl">$556<span className="text-2xl text-muted-foreground">M</span></div>
                        <div className="h-1 w-full bg-muted rounded mb-4 overflow-hidden">
                            <div className="h-full bg-prism-orange w-[80%]"></div>
                        </div>
                        <p className="text-sm text-muted-foreground">국내 디지털 멘탈케어 시장 (2024)</p>
                    </div>
                    <div className="p-8 border border-border rounded-2xl bg-card hover:border-green-500 transition-colors">
                        <div className="text-6xl font-bold mb-2 max-md:text-2xl">12<span className="text-2xl text-muted-foreground">조원</span></div>
                        <div className="h-1 w-full bg-muted rounded mb-4 overflow-hidden">
                            <div className="h-full bg-green-500 w-[60%]"></div>
                        </div>
                        <p className="text-sm text-muted-foreground">국내 정신건강 전체 시장 (Total TAM)</p>
                    </div>
                    <div className="p-8 border border-border rounded-2xl bg-card hover:border-blue-500 transition-colors">
                        <div className="text-6xl font-bold mb-2 max-md:text-2xl">21.9<span className="text-2xl text-muted-foreground">%</span></div>
                        <div className="h-1 w-full bg-muted rounded mb-4 overflow-hidden">
                            <div className="h-full bg-blue-500 w-[30%]"></div>
                        </div>
                        <p className="text-sm text-muted-foreground">연평균 성장률 (CAGR)</p>
                    </div>
                </div>

                <p className="text-xs text-muted-foreground mt-8 text-center">
                    출처: MarketsandMarkets Emotion AI Market Report
                </p>
            </section>

            {/* 수익 모델 */}
            <section className="px-6 md:px-12 lg:px-24 mb-32 max-md:mb-8">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <h2 className="text-6xl font-bold mb-6 max-md:text-2xl">수익 모델</h2>
                    <p className="text-lg text-muted-foreground">
                        4가지 핵심 수익원을 통한 안정적 성장 구조
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
                    {/* B2C */}
                    <div className="bg-card border border-border p-8 max-md:p-3 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group">
                        <div className="w-16 h-16 bg-prism-orange/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-prism-orange/20 transition-colors">
                            <UsersPictogram className="text-prism-orange" size={32} />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">B2C 구독</h3>
                        <p className="text-prism-orange font-mono text-xs mb-4 uppercase">월 구독 수익</p>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                            개인 심리 관리 플랫폼. 기본 무료, 프리미엄 ₩9,900/월
                        </p>
                        <div className="text-xs text-muted-foreground space-y-1 border-t border-border pt-4">
                            <div>• 감정 추적 및 분석</div>
                            <div>• 맞춤형 개입 추천</div>
                        </div>
                    </div>

                    {/* B2B */}
                    <div className="bg-card border border-border p-8 max-md:p-3 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group">
                        <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                            <HandshakePictogram className="text-blue-500" size={32} />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">B2B API</h3>
                        <p className="text-blue-500 font-mono text-xs mb-4 uppercase">라이선스 수익</p>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                            기업용 SDK/API 및 대시보드. 사용량 기반 과금
                        </p>
                        <div className="text-xs text-muted-foreground space-y-1 border-t border-border pt-4">
                            <div>• 웰빙 관리 도구</div>
                            <div>• 리스크 감지 시스템</div>
                        </div>
                    </div>

                    {/* B2G */}
                    <div className="bg-card border border-border p-8 max-md:p-3 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group">
                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-green-500/20 transition-colors">
                            <ScalePictogram className="text-green-500" size={32} />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">B2G 패키지</h3>
                        <p className="text-green-500 font-mono text-xs mb-4 uppercase">공공 솔루션</p>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                            교육청/복지부/국방부 통합 솔루션 납품
                        </p>
                        <div className="text-xs text-muted-foreground space-y-1 border-t border-border pt-4">
                            <div>• 예방 모니터링</div>
                            <div>• 전문가 연계</div>
                        </div>
                    </div>

                    {/* 전문가 매칭 */}
                    <div className="bg-card border border-border p-8 max-md:p-3 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group">
                        <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
                            <CoinsPictogram className="text-purple-500" size={32} />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">전문가 매칭</h3>
                        <p className="text-purple-500 font-mono text-xs mb-4 uppercase">중개 수수료</p>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                            고위험군 상담사 연결 및 중개 수수료
                        </p>
                        <div className="text-xs text-muted-foreground space-y-1 border-t border-border pt-4">
                            <div>• 위험도 기반 라우팅</div>
                            <div>• 건당 매칭 수수료</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 재무 효율성 */}
            <section className="px-6 md:px-12 lg:px-24 mb-32 max-md:mb-8 max-md:py-8 bg-card/50 border-y border-border">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-5xl font-bold mb-6">압도적인 비용 효율성</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                            무거운 인프라 없이도 고성능을 내는 Lean Start-up 구조.
                            자체 경량화 모델로 추론 비용을 획기적으로 절감.
                        </p>

                        <div className="space-y-6">
                            <div className="flex justify-between items-center border-b border-border pb-4">
                                <span className="text-muted-foreground">인건비 효율</span>
                                <span className="text-green-500 font-bold font-mono text-xl">▼ 40%</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-border pb-4">
                                <span className="text-muted-foreground">인프라 비용</span>
                                <span className="text-green-500 font-bold font-mono text-xl">▼ 65%</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-border pb-4">
                                <span className="text-muted-foreground">마케팅 집행</span>
                                <span className="text-green-500 font-bold font-mono text-xl">▼ 70%</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card p-8 rounded-2xl border border-border text-center">
                        <CoinsPictogram className="text-yellow-500 w-20 h-20 mx-auto mb-6" size={80} />
                        <h3 className="text-3xl font-bold mb-4">흑자 구조 확립</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                            각 사업 단계(Phase)마다 독립적인 흑자 구조를 확보하여
                            외부 자금 의존도를 낮추고 지속 가능한 성장을 만듭니다.
                        </p>
                        <div className="mb-8 p-6 bg-background/50 rounded-xl border border-border/50">
                            <p className="text-sm text-muted-foreground">
                                상세한 재무 로드맵과 수익성 지표는
                                <br />
                                <span className="font-semibold text-foreground">IR 자료</span>를 통해 확인하실 수 있습니다.
                            </p>
                        </div>
                        <Link href="/contact" className="inline-block w-full py-4 bg-foreground text-background font-bold rounded-lg hover:bg-foreground/90 transition-colors">
                            투자 문의하기
                        </Link>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="py-20 border-t border-border bg-card/30 text-center">
                <p className="text-muted-foreground">© 2025 LAMDAMPD. All rights reserved.</p>
            </footer>
        </div>
    );
}
