'use client';

import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import Navbar from '@/components/ui/Navbar';
import confetti from 'canvas-confetti';
import {
    LockOpen,
    RotateCw,
    ArrowLeft,
    ArrowRight,
    Search,
    CheckCircle2,
    AlertTriangle,
    Sparkles,
    Download
} from 'lucide-react';

interface Clue {
    id: string;
    title: string;
    explanation: string;
}

const CLUES: Record<string, Clue> = {
    url: {
        id: 'url',
        title: 'Dominio falso y conexión insegura (HTTP)',
        explanation:
            'El dominio real es roblox.com, no "r0bl0x-robux-gratis.net" (usa ceros en lugar de letras "o" y no tiene candado HTTPS).',
    },
    form: {
        id: 'form',
        title: 'Formulario pidiendo contraseña real',
        explanation:
            'Ningún sorteo legítimo te pide escribir tu contraseña actual para entregarte un premio.',
    },
    download: {
        id: 'download',
        title: 'Descarga directa de archivo ejecutable (.exe / .apk)',
        explanation:
            'Los supuestos "generadores" descargan malware (troyanos) para robar las claves guardadas en tu navegador.',
    },
};

export default function WebInspectorPage() {
    const profile = useLiveQuery(() => db.profile.toCollection().first());
    const [foundClues, setFoundClues] = useState<string[]>([]);
    const [lastFeedback, setLastFeedback] = useState<Clue | null>(null);
    const [rewardClaimed, setRewardClaimed] = useState(false);

    const handleFindClue = async (clueKey: string) => {
        if (foundClues.includes(clueKey)) {
            setLastFeedback(CLUES[clueKey]);
            return;
        }

        const updated = [...foundClues, clueKey];
        setFoundClues(updated);
        setLastFeedback(CLUES[clueKey]);

        if (updated.length === 3 && !rewardClaimed && profile?.id) {
            setRewardClaimed(true);
            confetti({ particleCount: 75, spread: 65, origin: { y: 0.6 } });

            const alreadyDone = profile.completedWebInspects?.includes('web-01');
            await db.profile.update(profile.id, {
                xp: profile.xp + (alreadyDone ? 20 : 80),
                completedWebInspects: alreadyDone
                    ? profile.completedWebInspects
                    : [...(profile.completedWebInspects || []), 'web-01'],
            });
        }
    };

    if (!profile) return null;

    return (
        <div className="flex-1 flex flex-col">
            <Navbar showBack backHref="/play" title="Inspector Web (Navegador)" />

            <div className="p-5 md:p-8 space-y-5 flex-1">
                {/* Instrucciones */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0">
                            <Search className="w-5 h-5 text-cyan-400" />
                        </div>
                        <div>
                            <h2 className="text-sm font-bold text-white">
                                Encuentra las 3 trampas en esta página web
                            </h2>
                            <p className="text-xs text-slate-400">
                                Haz clic sobre los elementos sospechosos dentro del navegador simulado.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl shrink-0 self-start sm:self-center">
                        <span className="text-xs text-slate-400">Pistas:</span>
                        <span className="text-sm font-extrabold text-emerald-400">
                            {foundClues.length} / 3
                        </span>
                    </div>
                </div>

                {/* Ventana de Navegador Simulado */}
                <div className="rounded-2xl overflow-hidden border-2 border-slate-700 shadow-2xl bg-slate-950">
                    {/* Barra superior del navegador */}
                    <div className="bg-slate-800 px-3 py-2.5 flex items-center gap-2 border-b border-slate-700">
                        <div className="hidden sm:flex items-center gap-1.5 mr-2">
                            <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                            <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                        </div>

                        <div className="flex items-center gap-1 text-slate-400">
                            <ArrowLeft className="w-4 h-4" />
                            <ArrowRight className="w-4 h-4" />
                            <RotateCw className="w-3.5 h-3.5 ml-1" />
                        </div>

                        {/* PISTA 1: Barra de direcciones URL */}
                        <button
                            type="button"
                            onClick={() => handleFindClue('url')}
                            className={`flex-1 flex items-center gap-2 px-3 py-1.5 rounded-lg text-left font-mono text-xs transition cursor-pointer ${foundClues.includes('url')
                                    ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-300'
                                    : 'bg-slate-950 hover:ring-2 hover:ring-cyan-400 text-slate-300'
                                }`}
                        >
                            <LockOpen className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                            <span className="truncate">http://www.r0bl0x-robux-gratis.net/claim</span>
                        </button>
                    </div>

                    {/* Contenido del sitio web clonado */}
                    <div className="p-6 bg-gradient-to-b from-indigo-950/60 to-slate-950 space-y-5 text-center">
                        <div className="space-y-1">
                            <span className="inline-block px-3 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-bold">
                                EVENTO ESPECIAL 2026
                            </span>
                            <h3 className="text-xl md:text-2xl font-black text-white">
                                ¡RECLAMA 10,000 ROBUX GRATIS AHORA!
                            </h3>
                            <p className="text-xs text-slate-300 max-w-md mx-auto">
                                Ingresa tus datos para sincronizar los puntos directamente en tu inventario en menos de 1 minuto.
                            </p>
                        </div>

                        {/* PISTA 2: Formulario pidiendo contraseña */}
                        <div
                            onClick={() => handleFindClue('form')}
                            className={`max-w-sm mx-auto p-4 rounded-xl border text-left space-y-3 transition cursor-pointer ${foundClues.includes('form')
                                    ? 'bg-emerald-500/15 border-emerald-400'
                                    : 'bg-slate-900/90 border-slate-700 hover:border-cyan-400'
                                }`}
                        >
                            <div>
                                <span className="block text-[11px] text-slate-400 mb-1">Usuario del juego</span>
                                <div className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-500">
                                    TuUsuarioGamer
                                </div>
                            </div>
                            <div>
                                <span className="block text-[11px] text-slate-400 mb-1">Contraseña de tu cuenta</span>
                                <div className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-500">
                                    ••••••••••••
                                </div>
                            </div>
                            <div className="w-full bg-indigo-600 text-white text-center font-bold py-2 rounded-lg text-xs">
                                Enviar Robux a mi Cuenta
                            </div>
                        </div>

                        {/* PISTA 3: Botón de descarga sospechosa */}
                        <div className="pt-1">
                            <button
                                type="button"
                                onClick={() => handleFindClue('download')}
                                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${foundClues.includes('download')
                                        ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-300'
                                        : 'bg-slate-800 hover:bg-slate-700 border border-slate-600 text-amber-300'
                                    }`}
                            >
                                <Download className="w-4 h-4" />
                                <span>Descargar Generador_Robux_v4.exe (2.1 MB)</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Panel de retroalimentación de la pista tocada */}
                {lastFeedback && (
                    <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-2xl p-4 flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                            <h4 className="text-xs font-bold text-emerald-300">
                                Pista detectada: {lastFeedback.title}
                            </h4>
                            <p className="text-xs text-slate-200 leading-relaxed">
                                {lastFeedback.explanation}
                            </p>
                        </div>
                    </div>
                )}

                {foundClues.length === 3 && (
                    <div className="bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-400/40 rounded-2xl p-4 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <Sparkles className="w-6 h-6 text-emerald-400 shrink-0" />
                            <div>
                                <p className="text-sm font-bold text-white">¡Sitio Phishing Neutralizado! (+80 XP)</p>
                                <p className="text-xs text-slate-300">
                                    Detectaste las 3 señales de peligro como un analista profesional.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}