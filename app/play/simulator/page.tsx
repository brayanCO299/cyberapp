'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { SCENARIOS } from '@/data/scenarios';
import Navbar from '@/components/ui/Navbar';
import ChatBubble from '@/components/simulator/ChatBubble';
import confetti from 'canvas-confetti';
import { sound } from '@/lib/sound';
import {
    ShieldCheck,
    ShieldAlert,
    CheckCircle2,
    XCircle,
    ArrowRight,
    RotateCcw,
    Award,
    Flame,
    HeartCrack,
    RefreshCw,
    Keyboard
} from 'lucide-react';

export default function SimulatorPage() {
    const router = useRouter();
    const profile = useLiveQuery(() => db.profile.toCollection().first());

    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
    const [combo, setCombo] = useState(0);
    const [earnedInTurn, setEarnedInTurn] = useState(0);
    const [isFinished, setIsFinished] = useState(false);

    const currentScenario = SCENARIOS[currentIndex];
    const shields = profile?.shields ?? 3;

    const handleDecision = useCallback(
        async (userSaysFraud: boolean) => {
            if (selectedAnswer !== null || !profile?.id || shields <= 0) return;

            setSelectedAnswer(userSaysFraud);
            const isCorrect = userSaysFraud === currentScenario.isFraud;

            await db.attempts.add({
                scenarioId: currentScenario.id,
                isCorrect,
                category: currentScenario.category,
                timestamp: new Date(),
                synced: false,
            });

            if (isCorrect) {
                const nextCombo = combo + 1;
                setCombo(nextCombo);
                const multiplier = nextCombo >= 2 ? 2 : 1;
                const alreadyDone = profile.completedScenarios.includes(currentScenario.id);
                const basePoints = alreadyDone ? 15 : currentScenario.xpReward;
                const totalPoints = basePoints * multiplier;
                setEarnedInTurn(totalPoints);

                const updatedCompleted = alreadyDone
                    ? profile.completedScenarios
                    : [...profile.completedScenarios, currentScenario.id];

                await db.profile.update(profile.id, {
                    xp: profile.xp + totalPoints,
                    completedScenarios: updatedCompleted,
                });
            } else {
                setCombo(0);
                setEarnedInTurn(0);
                await db.profile.update(profile.id, {
                    shields: Math.max(0, shields - 1),
                });
            }
        },
        [selectedAnswer, profile, shields, currentScenario, combo]
    );

    const handleNext = useCallback(() => {
        if (currentIndex + 1 < SCENARIOS.length) {
            setCurrentIndex((prev) => prev + 1);
            setSelectedAnswer(null);
        } else {
            setIsFinished(true);
            confetti({
                particleCount: 90,
                spread: 75,
                origin: { y: 0.6 },
            });
        }
    }, [currentIndex]);

    // Atajos de teclado para PC / Laptop
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (isFinished || shields <= 0) return;
            if (selectedAnswer === null) {
                if (e.key === 'ArrowLeft') handleDecision(false);
                if (e.key === 'ArrowRight') handleDecision(true);
            } else if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleNext();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isFinished, shields, selectedAnswer, handleDecision, handleNext]);

    const handleRechargeShields = async () => {
        if (!profile?.id) return;
        await db.profile.update(profile.id, { shields: 3 });
    };

    if (!profile) return null;

    return (
        <div className="flex-1 flex flex-col">
            <Navbar showBack backHref="/play" title="Detector de Engaños" />

            <div className="p-5 md:p-8 flex-1 flex flex-col justify-between max-w-2xl mx-auto w-full">
                {shields <= 0 ? (
                    /* Pantalla de Cuarentena cuando se agotan los 3 escudos */
                    <div className="my-auto text-center bg-rose-950/30 border border-rose-500/40 rounded-2xl p-6 space-y-4">
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-500/20 flex items-center justify-center">
                            <HeartCrack className="w-9 h-9 text-rose-400" />
                        </div>
                        <h2 className="text-xl font-extrabold text-white">¡Escudos Agotados!</h2>
                        <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
                            Caíste en 3 trampas digitales y tu sistema entró en cuarentena preventiva. Recuerda revisar siempre el remitente y los enlaces antes de confiar.
                        </p>
                        <button
                            onClick={handleRechargeShields}
                            className="w-full max-w-xs mx-auto bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-xl flex items-center justify-center gap-2 text-xs transition cursor-pointer"
                        >
                            <RefreshCw className="w-4 h-4" />
                            <span>Restaurar 3 Escudos y Continuar</span>
                        </button>
                    </div>
                ) : !isFinished ? (
                    <>
                        {/* Barra de progreso + Indicador de Combo */}
                        <div className="space-y-2">
                            <div className="flex justify-between items-center text-xs text-slate-400">
                                <span>
                                    Caso {currentIndex + 1} de {SCENARIOS.length}
                                </span>

                                <div className="flex items-center gap-2">
                                    {combo >= 2 && (
                                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-300 font-extrabold text-[11px] animate-pulse">
                                            <Flame className="w-3 h-3 fill-orange-400" /> COMBO x2
                                        </span>
                                    )}
                                    <span className="uppercase font-mono text-emerald-400">
                                        #{currentScenario.category}
                                    </span>
                                </div>
                            </div>

                            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-emerald-400 transition-all duration-300"
                                    style={{
                                        width: `${((currentIndex + 1) / SCENARIOS.length) * 100}%`,
                                    }}
                                />
                            </div>
                        </div>

                        {/* Tarjeta del Mensaje Simulado */}
                        <div className="my-4">
                            <ChatBubble scenario={currentScenario} />
                        </div>

                        {/* Botones de Decisión o Retroalimentación */}
                        {selectedAnswer === null ? (
                            <div className="space-y-3 pt-2">
                                <p className="text-center text-xs font-semibold text-slate-300">
                                    ¿Cómo actuarías frente a este mensaje?
                                </p>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => handleDecision(false)}
                                        className="bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 font-bold py-3.5 px-4 rounded-2xl flex flex-col items-center gap-1.5 transition cursor-pointer"
                                    >
                                        <ShieldCheck className="w-6 h-6 text-emerald-400" />
                                        <span className="text-xs">Es Seguro</span>
                                    </button>

                                    <button
                                        onClick={() => handleDecision(true)}
                                        className="bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-300 font-bold py-3.5 px-4 rounded-2xl flex flex-col items-center gap-1.5 transition cursor-pointer"
                                    >
                                        <ShieldAlert className="w-6 h-6 text-rose-400" />
                                        <span className="text-xs">Es Fraude / Peligro</span>
                                    </button>
                                </div>

                                {/* Ayuda visual de teclado solo en PC */}
                                <p className="hidden md:flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1">
                                    <Keyboard className="w-3.5 h-3.5" />
                                    <span>Atajo PC: Flecha Izquierda (←) Seguro • Flecha Derecha (→) Fraude</span>
                                </p>
                            </div>
                        ) : (
                            <div
                                className={`rounded-2xl p-4 border space-y-3 ${selectedAnswer === currentScenario.isFraud
                                        ? 'bg-emerald-950/50 border-emerald-500/40'
                                        : 'bg-rose-950/50 border-rose-500/40'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        {selectedAnswer === currentScenario.isFraud ? (
                                            <>
                                                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                                                <h3 className="font-bold text-sm text-emerald-300">
                                                    ¡Excelente ojo! (+{earnedInTurn} XP)
                                                </h3>
                                            </>
                                        ) : (
                                            <>
                                                <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                                                <h3 className="font-bold text-sm text-rose-300">
                                                    ¡Cuidado! Perdiste 1 Escudo
                                                </h3>
                                            </>
                                        )}
                                    </div>
                                    {combo >= 2 && selectedAnswer === currentScenario.isFraud && (
                                        <span className="text-[11px] font-bold text-orange-300">
                                            ¡Bono Racha x2!
                                        </span>
                                    )}
                                </div>

                                <p className="text-xs text-slate-200 leading-relaxed">
                                    {currentScenario.explanation}
                                </p>

                                <div className="bg-slate-950/60 rounded-xl p-3 space-y-1.5">
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                        Claves para detectarlo:
                                    </p>
                                    <ul className="space-y-1">
                                        {currentScenario.redFlags.map((flag, i) => (
                                            <li key={i} className="text-xs text-slate-300 flex items-start gap-1.5">
                                                <span className="text-cyan-400 font-bold">•</span>
                                                <span>{flag}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <button
                                    onClick={handleNext}
                                    className="w-full bg-white hover:bg-slate-200 text-slate-950 font-bold py-3 rounded-xl flex items-center justify-center gap-2 text-sm transition cursor-pointer"
                                >
                                    <span>
                                        {currentIndex + 1 < SCENARIOS.length ? 'Siguiente Caso' : 'Ver Resultados'}
                                    </span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="my-auto text-center space-y-5 py-6">
                        <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                            <Award className="w-11 h-11 text-emerald-400" />
                        </div>

                        <div className="space-y-1.5">
                            <h2 className="text-2xl font-extrabold text-white">
                                ¡Entrenamiento Completado!
                            </h2>
                            <p className="text-xs text-slate-400 max-w-xs mx-auto">
                                Tu puntaje acumulado es de{' '}
                                <span className="text-cyan-400 font-bold">{profile.xp} XP</span>.
                            </p>
                        </div>

                        <div className="flex flex-col gap-2.5 pt-2 max-w-xs mx-auto">
                            <button
                                onClick={() => router.push('/play')}
                                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-xl text-sm transition cursor-pointer"
                            >
                                Volver al Centro de Mando
                            </button>
                            <button
                                onClick={() => {
                                    setCurrentIndex(0);
                                    setSelectedAnswer(null);
                                    setCombo(0);
                                    setIsFinished(false);
                                }}
                                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                <span>Practicar de nuevo</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}