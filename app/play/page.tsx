'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { SCENARIOS } from '@/data/scenarios';
import { THEORY_TOPICS } from '@/data/theory';
import Navbar from '@/components/ui/Navbar';
import Link from 'next/link';
import {
    MessageSquareWarning,
    KeyRound,
    Trophy,
    Play,
    CheckCircle2,
    ShieldAlert,
    ChevronRight,
    ListChecks,
    Siren,
    Award,
    Globe,
    Store,
    BookOpen,
    Flame,
    Sparkles,
    Lock
} from 'lucide-react';

export default function PlayHubPage() {
    const router = useRouter();
    const profile = useLiveQuery(() => db.profile.toCollection().first());

    useEffect(() => {
        if (profile === undefined) return;
        if (!profile) {
            router.push('/');
        }
    }, [profile, router]);

    if (!profile) return null;

    const completedCount = profile.completedScenarios.length;
    const totalScenarios = SCENARIOS.length;
    const progressPercent = Math.round((completedCount / totalScenarios) * 100);

    // Progreso exacto hacia el siguiente nivel (cada nivel son 100 XP)
    const level = Math.floor(profile.xp / 100) + 1;
    const xpInCurrentLevel = profile.xp % 100;

    const checklistDone = profile.completedChecklist?.length || 0;
    const theoryDone = profile.completedTheory?.length || 0;
    const webInspectDone = profile.completedWebInspects?.length || 0;

    // Medallas coleccionables
    const badges = [
        {
            id: 'b-theory',
            icon: '🎓',
            name: 'Mente Alerta',
            desc: 'Completa al menos 1 tema de teoría',
            unlocked: theoryDone >= 1,
        },
        {
            id: 'b-phishing',
            icon: '🕵️',
            name: 'Cazador Phishing',
            desc: 'Resuelve los 6 casos de chat',
            unlocked: completedCount >= totalScenarios,
        },
        {
            id: 'b-web',
            icon: '🌐',
            name: 'Analista Web',
            desc: 'Neutraliza el sitio web falso',
            unlocked: webInspectDone >= 1,
        },
        {
            id: 'b-shield',
            icon: '🔐',
            name: 'Cuenta Blindada',
            desc: 'Completa 3 pasos del Checklist',
            unlocked: checklistDone >= 3,
        },
    ];

    // Misión diaria dinámica según lo que le falte al estudiante
    const dailyMission =
        theoryDone < THEORY_TOPICS.length
            ? {
                title: 'Completa un tema de Academia Cyber',
                reward: '+30 XP',
                href: '/theory',
                cta: 'Estudiar ahora',
            }
            : webInspectDone === 0
                ? {
                    title: 'Inspecciona y neutraliza la web clonada',
                    reward: '+80 XP',
                    href: '/play/web-inspector',
                    cta: 'Ir al Inspector',
                }
                : {
                    title: 'Refuerza tus reflejos en el Detector de Chats',
                    reward: 'Combo x2',
                    href: '/play/simulator',
                    cta: 'Jugar ronda',
                };

    return (
        <div className="flex-1 flex flex-col">
            <Navbar title="Centro de Mando" />

            <div className="p-5 md:p-8 max-w-6xl w-full mx-auto space-y-7 flex-1">
                {/* Fila Superior: Progreso de Nivel + Misión Diaria */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {/* Tarjeta Principal de Nivel y XP */}
                    <div
                        style={{ borderColor: 'var(--cyber-border)' }}
                        className="lg:col-span-2 bg-slate-900/95 border rounded-2xl p-5 md:p-6 shadow-xl flex flex-col justify-between"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-extrabold uppercase tracking-wider">
                                    <Sparkles className="w-3 h-3" />
                                    <span>Nivel {level} • Agente Digital</span>
                                </div>
                                <h2 className="text-xl md:text-2xl font-extrabold text-white mt-2">
                                    Hola, {profile.alias}
                                </h2>
                                <p className="text-xs text-slate-400 mt-0.5">
                                    Te faltan <strong className="text-cyan-400">{100 - xpInCurrentLevel} XP</strong> para subir al Nivel {level + 1}.
                                </p>
                            </div>

                            <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-2xl shrink-0 shadow-inner">
                                {profile.equippedAvatar || '🛡️'}
                            </div>
                        </div>

                        {/* Barra de Nivel XP */}
                        <div className="space-y-1.5 mt-4">
                            <div className="flex justify-between text-xs font-medium">
                                <span className="text-slate-400">Progreso de Nivel</span>
                                <span className="font-mono font-bold text-cyan-400">
                                    {xpInCurrentLevel} / 100 XP
                                </span>
                            </div>
                            <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-0.5">
                                <div
                                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-blue-500 transition-all duration-500"
                                    style={{ width: `${xpInCurrentLevel}%` }}
                                />
                            </div>
                        </div>

                        {/* Acceso directo al Certificado */}
                        <Link
                            href="/certificate"
                            className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs group"
                        >
                            <span className="flex items-center gap-2 font-semibold text-amber-300">
                                <Award className="w-4 h-4 text-amber-400" />
                                <span>
                                    {progressPercent === 100
                                        ? '¡Diploma Oficial listo para descargar!'
                                        : `Casos resueltos: ${completedCount}/${totalScenarios} (${progressPercent}%)`}
                                </span>
                            </span>
                            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition" />
                        </Link>
                    </div>

                    {/* Tarjeta de Misión del Día */}
                    <div className="bg-gradient-to-br from-amber-500/15 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                                    <Flame className="w-3.5 h-3.5 fill-amber-400" />
                                    <span>Misión Recomendada</span>
                                </span>
                                <span className="text-xs font-mono font-bold bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-md">
                                    {dailyMission.reward}
                                </span>
                            </div>
                            <h3 className="text-base font-bold text-white leading-snug pt-1">
                                {dailyMission.title}
                            </h3>
                            <p className="text-xs text-slate-400">
                                Mantén tu racha diaria activa y sube en el ranking de tu salón.
                            </p>
                        </div>

                        <Link
                            href={dailyMission.href}
                            className="mt-4 w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow-lg shadow-amber-500/10"
                        >
                            <span>{dailyMission.cta}</span>
                            <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                {/* PASO 1: Módulo de Teoría */}
                <div className="space-y-3">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-cyan-400 px-1">
                        Paso 1: Fundamentos (Teoría → Práctica)
                    </h3>

                    <Link
                        href="/theory"
                        className="block group bg-slate-900/95 hover:bg-slate-800/90 border border-cyan-500/40 hover:border-cyan-400 rounded-2xl p-5 transition shadow-lg"
                    >
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                                    <BookOpen className="w-6 h-6 text-cyan-400" />
                                </div>
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-bold">
                                            CLASE GUIADA • +30 XP/TEMA
                                        </span>
                                        <span className="text-xs font-mono text-slate-400">
                                            {theoryDone}/{THEORY_TOPICS.length} temas completados
                                        </span>
                                    </div>
                                    <h4 className="text-base md:text-lg font-bold text-white group-hover:text-cyan-300 transition">
                                        Módulo de Teoría (Academia Cyber)
                                    </h4>
                                    <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                                        Aprende los conceptos clave con diapositivas visuales rápidas antes de pasar a los simuladores.
                                    </p>
                                </div>
                            </div>

                            <ChevronRight className="w-6 h-6 text-cyan-400 shrink-0 group-hover:translate-x-1 transition" />
                        </div>
                    </Link>
                </div>

                {/* PASO 2: Misiones Interactivas (Práctica) */}
                <div className="space-y-3">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 px-1">
                        Paso 2: Misiones Interactivas (Práctica)
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link
                            href="/play/simulator"
                            className="block group bg-slate-900/95 hover:bg-slate-800/90 border border-emerald-500/30 hover:border-emerald-400 rounded-2xl p-5 transition shadow-lg"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div className="space-y-2">
                                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-bold">
                                        <ShieldAlert className="w-3.5 h-3.5" />
                                        <span>COMBO x2 ACTIVO</span>
                                    </div>
                                    <h4 className="text-base md:text-lg font-bold text-white group-hover:text-emerald-300 transition">
                                        Detector de Chats y Redes
                                    </h4>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        Analiza mensajes de WhatsApp, Instagram y juegos. Decide rápido si son fraude.
                                    </p>
                                </div>

                                <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0 group-hover:scale-105 transition shadow-lg shadow-emerald-500/20">
                                    <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
                                </div>
                            </div>
                        </Link>

                        <Link
                            href="/play/web-inspector"
                            className="block group bg-slate-900/95 hover:bg-slate-800/90 border border-cyan-500/30 hover:border-cyan-400 rounded-2xl p-5 transition shadow-lg"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div className="space-y-2">
                                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-400 text-[10px] font-bold">
                                        <Globe className="w-3.5 h-3.5" />
                                        <span>DESAFÍO VISUAL • +80 XP</span>
                                    </div>
                                    <h4 className="text-base md:text-lg font-bold text-white group-hover:text-cyan-300 transition">
                                        Inspector de Páginas Web
                                    </h4>
                                    <p className="text-xs text-slate-400 leading-relaxed">
                                        Explora un navegador simulado y haz clic en las 3 trampas de una web clonada.
                                    </p>
                                </div>

                                <div className="w-12 h-12 rounded-2xl bg-cyan-500 text-slate-950 flex items-center justify-center shrink-0 group-hover:scale-105 transition shadow-lg shadow-cyan-500/20">
                                    <Globe className="w-5 h-5" />
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Vitrina de Medallas Coleccionables */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between px-1">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                            <Trophy className="w-3.5 h-3.5 text-amber-400" />
                            <span>Tus Medallas de Agente</span>
                        </h3>
                        <span className="text-xs font-mono text-slate-400">
                            {badges.filter((b) => b.unlocked).length} / {badges.length} desbloqueadas
                        </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {badges.map((b) => (
                            <div
                                key={b.id}
                                className={`p-3.5 rounded-2xl border text-center space-y-1.5 transition ${b.unlocked
                                        ? 'bg-slate-900/95 border-amber-500/40 shadow-md'
                                        : 'bg-slate-950/80 border-slate-800/80 opacity-60'
                                    }`}
                            >
                                <div className="text-3xl flex justify-center">
                                    {b.unlocked ? b.icon : <Lock className="w-7 h-7 text-slate-600 my-1" />}
                                </div>
                                <p className="text-xs font-bold text-white">{b.name}</p>
                                <p className="text-[11px] text-slate-400 leading-tight">{b.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Laboratorio, Tienda y Emergencia */}
                <div className="space-y-3">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 px-1">
                        Laboratorio, Tienda y Emergencia
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        <Link
                            href="/shop"
                            className="flex items-center justify-between bg-slate-900/95 hover:bg-slate-800/90 border border-amber-500/30 hover:border-amber-400 rounded-2xl p-4 transition"
                        >
                            <div className="flex items-center gap-3.5">
                                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                                    <Store className="w-5 h-5 text-amber-400" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-white">Tienda de Agente</h4>
                                    <p className="text-xs text-slate-400">
                                        Canjea tus XP por avatares, temas y recarga tus escudos.
                                    </p>
                                </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-400" />
                        </Link>

                        <Link
                            href="/tools/checklist"
                            className="flex items-center justify-between bg-slate-900/95 hover:bg-slate-800/90 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-4 transition"
                        >
                            <div className="flex items-center gap-3.5">
                                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                                    <ListChecks className="w-5 h-5 text-emerald-400" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h4 className="text-sm font-bold text-white">Checklist de Blindaje</h4>
                                        <span className="text-[10px] font-mono bg-emerald-500/15 text-emerald-300 px-1.5 py-0.5 rounded">
                                            {checklistDone}/5
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-400">
                                        Asegura tu WhatsApp, Instagram y correo paso a paso.
                                    </p>
                                </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-400" />
                        </Link>

                        <Link
                            href="/tools/password-check"
                            className="flex items-center justify-between bg-slate-900/95 hover:bg-slate-800/90 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-4 transition"
                        >
                            <div className="flex items-center gap-3.5">
                                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center shrink-0">
                                    <KeyRound className="w-5 h-5 text-cyan-400" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-white">Probador de Contraseñas</h4>
                                    <p className="text-xs text-slate-400">
                                        Descubre cuánto tardaría un hacker en descifrar tu clave.
                                    </p>
                                </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-400" />
                        </Link>

                        <Link
                            href="/emergency"
                            className="flex items-center justify-between bg-rose-950/50 hover:bg-rose-950/70 border border-rose-500/40 rounded-2xl p-4 transition"
                        >
                            <div className="flex items-center gap-3.5">
                                <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center shrink-0">
                                    <Siren className="w-5 h-5 text-rose-400" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-rose-200">¿Ya caíste en un engaño?</h4>
                                    <p className="text-xs text-rose-300/80">
                                        Protocolo de emergencia y líneas de ayuda inmediata.
                                    </p>
                                </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-rose-400" />
                        </Link>
                    </div>
                </div>

                {/* Historial de Casos */}
                <div className="space-y-3 pb-16">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 px-1">
                        Historial de Casos
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {SCENARIOS.map((sc, idx) => {
                            const isDone = profile.completedScenarios.includes(sc.id);
                            return (
                                <div
                                    key={sc.id}
                                    className="flex items-center justify-between bg-slate-900/90 border border-slate-800 rounded-xl px-4 py-3"
                                >
                                    <div className="flex items-center gap-2.5">
                                        {isDone ? (
                                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                        ) : (
                                            <MessageSquareWarning className="w-4 h-4 text-slate-500 shrink-0" />
                                        )}
                                        <span className="text-xs font-medium text-slate-200">
                                            Caso #{idx + 1}: {sc.platform} ({sc.sender})
                                        </span>
                                    </div>
                                    <span className="text-[11px] font-mono text-emerald-400">
                                        +{sc.xpReward} XP
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}