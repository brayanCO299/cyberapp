'use client';

import { useState, useEffect, useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { THEORY_TOPICS, TheoryTopic } from '@/data/theory';
import { sound } from '@/lib/sound';
import Navbar from '@/components/ui/Navbar';
import Link from 'next/link';
import {
    BookOpen,
    ChevronLeft,
    ChevronRight,
    CheckCircle2,
    Lightbulb,
    AlertCircle,
    Presentation,
    Play,
    Sparkles,
    XCircle
} from 'lucide-react';

export default function TheoryModulePage() {
    const profile = useLiveQuery(() => db.profile.toCollection().first());

    const [selectedTopic, setSelectedTopic] = useState<TheoryTopic>(THEORY_TOPICS[0]);
    const [slideIndex, setSlideIndex] = useState(0);
    const [projectorMode, setProjectorMode] = useState(false);
    const [quizAnswer, setQuizAnswer] = useState<number | null>(null);

    const completedTheory = profile?.completedTheory || [];
    const totalSteps = selectedTopic.slides.length + 1; // Slides + 1 pregunta final
    const isQuizStep = slideIndex === selectedTopic.slides.length;

    const handleSelectTopic = (topic: TheoryTopic) => {
        sound.playClick();
        setSelectedTopic(topic);
        setSlideIndex(0);
        setQuizAnswer(null);
    };

    const handleNext = useCallback(() => {
        if (slideIndex < totalSteps - 1) {
            sound.playClick();
            setSlideIndex((prev) => prev + 1);
        }
    }, [slideIndex, totalSteps]);

    const handlePrev = useCallback(() => {
        if (slideIndex > 0) {
            sound.playClick();
            setSlideIndex((prev) => prev - 1);
        }
    }, [slideIndex]);

    // Navegación con flechas del teclado para proyección en aula
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') handleNext();
            if (e.key === 'ArrowLeft') handlePrev();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [handleNext, handlePrev]);

    const handleAnswerQuiz = async (optionIdx: number) => {
        if (quizAnswer !== null) return;
        setQuizAnswer(optionIdx);

        const isCorrect = optionIdx === selectedTopic.quickCheck.correctIndex;
        if (isCorrect) {
            sound.playSuccess();
            if (profile?.id && !completedTheory.includes(selectedTopic.id)) {
                await db.profile.update(profile.id, {
                    xp: profile.xp + selectedTopic.xpReward,
                    completedTheory: [...completedTheory, selectedTopic.id],
                });
            }
        } else {
            sound.playError();
        }
    };

    return (
        <div className="flex-1 flex flex-col">
            <Navbar showBack backHref="/play" title="Módulo de Teoría" />

            <div className="p-5 md:p-8 space-y-5 flex-1 flex flex-col">
                {/* Cabecera + Botón Modo Pizarra Docente */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0">
                            <BookOpen className="w-5 h-5 text-cyan-400" />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-white">Academia Cyber</h2>
                            <p className="text-xs text-slate-400">
                                Píldoras visuales rápidas antes de pasar a la práctica.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => {
                            sound.playClick();
                            setProjectorMode(!projectorMode);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer self-start sm:self-center ${projectorMode
                                ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                                : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-300'
                            }`}
                    >
                        <Presentation className="w-4 h-4" />
                        <span>{projectorMode ? 'Salir Modo Pizarra' : 'Modo Pizarra Docente'}</span>
                    </button>
                </div>

                {/* Selector de Temas */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {THEORY_TOPICS.map((topic) => {
                        const isSelected = topic.id === selectedTopic.id;
                        const isDone = completedTheory.includes(topic.id);
                        return (
                            <button
                                key={topic.id}
                                type="button"
                                onClick={() => handleSelectTopic(topic)}
                                className={`p-3 rounded-xl border text-left transition cursor-pointer ${isSelected
                                        ? 'bg-cyan-950/50 border-cyan-400/60 text-white'
                                        : 'bg-slate-900/80 hover:bg-slate-800/80 border-slate-800 text-slate-400'
                                    }`}
                            >
                                <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                                    <span className={isSelected ? 'text-cyan-400 font-bold' : ''}>{topic.number}</span>
                                    {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                                </div>
                                <p className="text-xs font-bold leading-snug line-clamp-2">{topic.title}</p>
                            </button>
                        );
                    })}
                </div>

                {/* Indicador de progreso de diapositivas */}
                <div className="flex gap-1.5">
                    {Array.from({ length: totalSteps }).map((_, idx) => (
                        <div
                            key={idx}
                            className={`h-1.5 flex-1 rounded-full transition-all ${idx <= slideIndex ? 'bg-cyan-400' : 'bg-slate-800'
                                }`}
                        />
                    ))}
                </div>

                {/* Tarjeta Principal (Diapositiva o Pregunta de Comprobación) */}
                <div className="flex-1 flex flex-col justify-between bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl">
                    {!isQuizStep ? (
                        <div className="space-y-5 my-auto">
                            <div className="flex items-center justify-between">
                                <span className="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-bold">
                                    {selectedTopic.slides[slideIndex].badge}
                                </span>
                                <span className="text-xs font-mono text-slate-500">
                                    Diapositiva {slideIndex + 1} de {selectedTopic.slides.length}
                                </span>
                            </div>

                            <h3
                                className={`font-extrabold text-white leading-tight ${projectorMode ? 'text-2xl md:text-4xl' : 'text-xl md:text-2xl'
                                    }`}
                            >
                                {selectedTopic.slides[slideIndex].heading}
                            </h3>

                            <p
                                className={`text-slate-200 leading-relaxed ${projectorMode ? 'text-lg md:text-2xl' : 'text-sm md:text-base'
                                    }`}
                            >
                                {selectedTopic.slides[slideIndex].keyIdea}
                            </p>

                            {/* Caja de Ejemplo Real */}
                            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-1">
                                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
                                    <AlertCircle className="w-4 h-4" />
                                    <span>Ejemplo en la vida real</span>
                                </div>
                                <p
                                    className={`font-mono text-slate-300 ${projectorMode ? 'text-base md:text-lg' : 'text-xs md:text-sm'
                                        }`}
                                >
                                    {selectedTopic.slides[slideIndex].realExample}
                                </p>
                            </div>

                            {/* Consejo de Oro */}
                            <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-4 flex items-start gap-2.5">
                                <Lightbulb className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                                <p
                                    className={`text-emerald-200 leading-relaxed ${projectorMode ? 'text-base md:text-lg' : 'text-xs md:text-sm'
                                        }`}
                                >
                                    <strong>Tip de Agente:</strong> {selectedTopic.slides[slideIndex].proTip}
                                </p>
                            </div>
                        </div>
                    ) : (
                        /* Micro-pregunta de cierre del tema */
                        <div className="space-y-5 my-auto">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>Comprobación Rápida (+{selectedTopic.xpReward} XP)</span>
                            </div>

                            <h3 className="text-lg md:text-xl font-bold text-white">
                                {selectedTopic.quickCheck.question}
                            </h3>

                            <div className="space-y-2.5">
                                {selectedTopic.quickCheck.options.map((opt, idx) => {
                                    const isAnswered = quizAnswer !== null;
                                    const isCorrectOpt = idx === selectedTopic.quickCheck.correctIndex;
                                    const isChosen = quizAnswer === idx;

                                    let style = 'bg-slate-950 hover:bg-slate-800 border-slate-800 text-slate-200';
                                    if (isAnswered) {
                                        if (isCorrectOpt) {
                                            style = 'bg-emerald-950/60 border-emerald-500 text-emerald-200';
                                        } else if (isChosen) {
                                            style = 'bg-rose-950/60 border-rose-500 text-rose-200';
                                        } else {
                                            style = 'bg-slate-950/50 border-slate-800/50 text-slate-500';
                                        }
                                    }

                                    return (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => handleAnswerQuiz(idx)}
                                            disabled={isAnswered}
                                            className={`w-full p-4 rounded-xl border text-left text-xs md:text-sm font-medium transition flex items-center justify-between gap-3 cursor-pointer ${style}`}
                                        >
                                            <span>{opt}</span>
                                            {isAnswered && isCorrectOpt && (
                                                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                                            )}
                                            {isAnswered && isChosen && !isCorrectOpt && (
                                                <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>

                            {quizAnswer !== null && (
                                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                                    <Link
                                        href="/play/simulator"
                                        className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-xs md:text-sm transition"
                                    >
                                        <Play className="w-4 h-4 fill-slate-950" />
                                        <span>Ir al Módulo de Práctica</span>
                                    </Link>
                                    {quizAnswer !== selectedTopic.quickCheck.correctIndex && (
                                        <button
                                            type="button"
                                            onClick={() => setQuizAnswer(null)}
                                            className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 px-4 rounded-xl text-xs cursor-pointer"
                                        >
                                            Reintentar pregunta
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Controles Anterior / Siguiente */}
                    <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-800">
                        <button
                            type="button"
                            onClick={handlePrev}
                            disabled={slideIndex === 0}
                            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white text-xs font-bold transition cursor-pointer"
                        >
                            <ChevronLeft className="w-4 h-4" />
                            <span>Anterior</span>
                        </button>

                        <span className="text-xs text-slate-500 hidden sm:inline">
                            Usa las flechas ← → del teclado
                        </span>

                        {!isQuizStep ? (
                            <button
                                type="button"
                                onClick={handleNext}
                                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition cursor-pointer"
                            >
                                <span>{slideIndex === selectedTopic.slides.length - 1 ? 'Ir a Pregunta' : 'Siguiente'}</span>
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        ) : (
                            <span className="text-xs font-bold text-emerald-400">Fin del tema</span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}