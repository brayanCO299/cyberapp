'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { SCENARIOS } from '@/data/scenarios';
import { THEORY_TOPICS } from '@/data/theory';
import { sound } from '@/lib/sound';
import Navbar from '@/components/ui/Navbar';
import { Award, Download, Lock, Sparkles, Share2, Check, CheckCircle2, Circle, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function CertificatePage() {
    const profile = useLiveQuery(() => db.profile.toCollection().first());
    const attempts = useLiveQuery(() => db.attempts.toArray()) || [];
    const [fullName, setFullName] = useState('');
    const [copiedReport, setCopiedReport] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        if (profile && !fullName) {
            setFullName(profile.alias);
        }
    }, [profile, fullName]);

    const isTheoryDone = (profile?.completedTheory?.length || 0) >= THEORY_TOPICS.length;
    const isScenariosDone = (profile?.completedScenarios?.length || 0) >= SCENARIOS.length;
    const isWebDone = (profile?.completedWebInspects?.length || 0) >= 1;
    const isChecklistDone = (profile?.completedChecklist?.length || 0) >= 5;

    const isUnlocked = isTheoryDone && isScenariosDone && isWebDone && isChecklistDone;

    const requirements = [
        {
            label: `Módulo de Teoría (${Math.min(profile?.completedTheory?.length || 0, THEORY_TOPICS.length)}/${THEORY_TOPICS.length} temas)`,
            done: isTheoryDone,
            href: '/theory',
        },
        {
            label: `Detector de Chats (${Math.min(profile?.completedScenarios?.length || 0, SCENARIOS.length)}/${SCENARIOS.length} casos)`,
            done: isScenariosDone,
            href: '/play/simulator',
        },
        {
            label: `Inspector de Páginas Web (${Math.min(profile?.completedWebInspects?.length || 0, 1)}/1 reto)`,
            done: isWebDone,
            href: '/play/web-inspector',
        },
        {
            label: `Checklist de Blindaje (${Math.min(profile?.completedChecklist?.length || 0, 5)}/5 pasos)`,
            done: isChecklistDone,
            href: '/tools/checklist',
        },
    ];

    const drawCertificate = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas || !profile) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const width = 1000;
        const height = 700;
        canvas.width = width;
        canvas.height = height;

        const grad = ctx.createLinearGradient(0, 0, width, height);
        grad.addColorStop(0, '#020617');
        grad.addColorStop(1, '#0f172a');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 6;
        ctx.strokeRect(28, 28, width - 56, height - 56);

        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 2;
        ctx.strokeRect(44, 44, width - 88, height - 88);

        ctx.fillStyle = '#34d399';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CYBERAPP • PROGRAMA DE CIBERSEGURIDAD ESCOLAR', width / 2, 115);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('CERTIFICADO DE GRADUACIÓN', width / 2, 185);

        ctx.fillStyle = '#94a3b8';
        ctx.font = '22px sans-serif';
        ctx.fillText('Se otorga la presente distinción a:', width / 2, 250);

        ctx.fillStyle = '#22d3ee';
        ctx.font = 'bold 48px sans-serif';
        ctx.fillText((fullName.trim() || profile.alias).toUpperCase(), width / 2, 325);

        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(220, 345);
        ctx.lineTo(780, 345);
        ctx.stroke();

        ctx.fillStyle = '#cbd5e1';
        ctx.font = '21px sans-serif';
        ctx.fillText(
            'Por haber completado al 100% el entrenamiento teórico y práctico en',
            width / 2,
            405
        );
        ctx.fillText(
            'Detección de Phishing, Inspección Web, Protección de Cuentas y Privacidad.',
            width / 2,
            438
        );

        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 20px monospace';
        ctx.fillText(
            `AULA: ${profile.classroomCode}   •   PUNTAJE FINAL: ${profile.xp} XP`,
            width / 2,
            505
        );

        const today = new Date().toLocaleDateString('es-PE', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });

        ctx.fillStyle = '#64748b';
        ctx.font = '18px sans-serif';
        ctx.fillText(`Emitido el ${today}`, width / 2, 575);

        ctx.fillStyle = '#94a3b8';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('AGENTE JUNIOR EN CIBERSEGURIDAD • RESPALDADO POR COBYTE', width / 2, 615);
    }, [fullName, profile]);

    useEffect(() => {
        if (isUnlocked) {
            drawCertificate();
        }
    }, [isUnlocked, drawCertificate]);

    const handleDownload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        sound.playSuccess();
        const link = document.createElement('a');
        link.download = `Certificado-CYBERAPP-${(fullName || 'Estudiante').replace(/\s+/g, '_')}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    };

    const handleCopyTeacherCode = () => {
        if (!profile) return;
        const correct = attempts.filter((a) => a.isCorrect).length;
        const payload = {
            alias: fullName.trim() || profile.alias,
            classroomCode: profile.classroomCode,
            xp: profile.xp,
            completed: profile.completedScenarios.length,
            totalAttempts: attempts.length,
            correctAttempts: correct,
            date: new Date().toISOString(),
        };
        const encoded = 'CYBER_' + btoa(encodeURIComponent(JSON.stringify(payload)));
        navigator.clipboard.writeText(encoded);
        sound.playSuccess();
        setCopiedReport(true);
        setTimeout(() => setCopiedReport(false), 3000);
    };

    if (!profile) return null;

    return (
        <div className="flex-1 flex flex-col">
            <Navbar showBack backHref="/play" title="Certificado Oficial" />

            <div className="p-5 md:p-8 max-w-3xl w-full mx-auto space-y-5 flex-1">
                {!isUnlocked ? (
                    <div className="my-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
                        <div className="text-center space-y-2">
                            <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-800 flex items-center justify-center">
                                <Lock className="w-8 h-8 text-amber-400" />
                            </div>
                            <h2 className="text-lg font-bold text-white">Requisitos para tu Diploma</h2>
                            <p className="text-xs text-slate-400 max-w-md mx-auto">
                                Completa los 4 módulos del programa para desbloquear tu certificado oficial de graduación. Toca cualquier requisito pendiente para ir directo a completarlo:
                            </p>
                        </div>

                        <div className="space-y-2.5">
                            {requirements.map((req, idx) => (
                                <Link
                                    key={idx}
                                    href={req.href}
                                    className={`flex items-center justify-between p-3.5 rounded-xl border text-xs font-semibold transition ${req.done
                                            ? 'bg-emerald-950/25 border-emerald-500/30 text-emerald-300'
                                            : 'bg-slate-950 hover:bg-slate-800 border-slate-800 text-slate-200'
                                        }`}
                                >
                                    <div className="flex items-center gap-2.5">
                                        {req.done ? (
                                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                        ) : (
                                            <Circle className="w-4 h-4 text-amber-400 shrink-0" />
                                        )}
                                        <span>{req.label}</span>
                                    </div>
                                    <span className="text-[11px] flex items-center gap-1">
                                        {req.done ? 'Listo' : 'Completar'}
                                        <ChevronRight className="w-3.5 h-3.5" />
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 flex items-center gap-3">
                            <Award className="w-7 h-7 text-emerald-400 shrink-0" />
                            <div>
                                <h2 className="text-sm font-bold text-emerald-300 flex items-center gap-1">
                                    <span>¡Felicitaciones! Has completado el 100% del curso</span>
                                    <Sparkles className="w-3.5 h-3.5" />
                                </h2>
                                <p className="text-xs text-slate-300">
                                    Escribe tus nombres y apellidos reales para descargar tu diploma oficial.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                                Nombres y Apellidos para el Diploma
                            </label>
                            <input
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="Ej: María Fernanda Torres"
                                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-sm text-white outline-none transition"
                            />
                        </div>

                        <div className="rounded-xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-950">
                            <canvas ref={canvasRef} className="w-full h-auto block" />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <button
                                onClick={handleDownload}
                                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm shadow-lg shadow-emerald-500/20 transition cursor-pointer"
                            >
                                <Download className="w-4 h-4" />
                                <span>Descargar Diploma (PNG)</span>
                            </button>

                            <button
                                onClick={handleCopyTeacherCode}
                                className="w-full bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm transition cursor-pointer"
                            >
                                {copiedReport ? (
                                    <>
                                        <Check className="w-4 h-4 text-emerald-400" />
                                        <span>¡Código Copiado!</span>
                                    </>
                                ) : (
                                    <>
                                        <Share2 className="w-4 h-4" />
                                        <span>Copiar Código para Docente</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}