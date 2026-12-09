'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { SCENARIOS } from '@/data/scenarios';
import { THEORY_TOPICS } from '@/data/theory';
import { sound } from '@/lib/sound';
import Navbar from '@/components/ui/Navbar';
import confetti from 'canvas-confetti';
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
    Lock,
    RotateCcw,
    PartyPopper
} from 'lucide-react';

export default function PlayHubPage() {
    const router = useRouter();
    const profile = useLiveQuery(() => db.profile.toCollection().first());
    const [showCompletedCases, setShowCompletedCases] = useState(false);

    useEffect(() => {
        if (profile === undefined) return;
        if (!profile) {
            router.push('/');
        }
    }, [profile, router]);

    // Cálculo de avance por cada uno de los 4 módulos principales
    const theoryDone = Math.min(profile?.completedTheory?.length || 0, THEORY_TOPICS.length);
    const scenariosDone = Math.min(profile?.completedScenarios?.length || 0, SCENARIOS.length);
    const webDone = Math.min(profile?.completedWebInspects?.length || 0, 1);
    const checklistDone = Math.min(profile?.completedChecklist?.length || 0, 5);

    const totalTasks = THEORY_TOPICS.length + SCENARIOS.length + 1 + 5; // 16 objetivos totales
    const totalCompletedTasks = theoryDone + scenariosDone + webDone + checklistDone;
    const globalPercent = Math.round((totalCompletedTasks / totalTasks) * 100);
    const isAllCompleted = totalCompletedTasks === totalTasks;

    // Celebración única al alcanzar el 100% del curso
    useEffect(() => {
        if (!profile || !isAllCompleted) return;
        const key = `cyberapp_graduated_${profile.alias}`;
        if (!localStorage.getItem(key)) {
            localStorage.setItem(key, 'true');
            sound.playVictory();
            confetti({ particleCount: 110, spread: 80, origin: { y: 0.55 } });
        }
    }, [profile, isAllCompleted]);

    if (!profile) return null;

    const level = Math.floor(profile.xp / 100) + 1;
    const xpInCurrentLevel = profile.xp % 100;

    // Definición de los 4 módulos principales para separarlos en Pendientes vs Completados
    const coreModules = [
        {
            id: 'mod-theory',
            step: 'MÓDULO 1 • TEORÍA',
            title: 'Academia Cyber (Clase Guiada)',
            description: 'Diapositivas visuales rápidas con los fundamentos antes de practicar.',
            href: '/theory',
            done: theoryDone,
            total: THEORY_TOPICS.length,
            isCompleted: theoryDone >= THEORY_TOPICS.length,
            reward: '+30 XP/tema',
            icon: BookOpen,
            accent: 'cyan',
        },
        {
            id: 'mod-chats',
            step: 'MÓDULO 2 • PRÁCTICA',
            title: 'Detector de Chats y Redes',
            description: 'Analiza mensajes reales de WhatsApp, Instagram y juegos en tiempo real.',
            href: '/play/simulator',
            done: scenariosDone,
            total: SCENARIOS.length,
            isCompleted: scenariosDone >= SCENARIOS.length,
            reward: 'Combo x2',
            icon: ShieldAlert,
            accent: 'emerald',
        },
        {
            id: 'mod-web',
            step: 'MÓDULO 3 • PRÁCTICA',
            title: 'Inspector de Páginas Web',
            description: 'Detecta las 3 trampas ocultas dentro de un sitio web clonado.',
            href: '/play/web-inspector',
            done: webDone,
            total: 1,
            isCompleted: webDone >= 1,
            reward: '+80 XP',
            icon: Globe,
            accent: 'cyan',
        },
        {
            id: 'mod-checklist',
            step: 'MÓDULO 4 • ACCIÓN REAL',
            title: 'Checklist de Blindaje',
            description: 'Asegura tu propio WhatsApp, Instagram y correo paso a paso.',
            href: '/tools/checklist',
            done: checklistDone,
            total: 5,
            isCompleted: checklistDone >= 5,
            reward: '+140 XP total',
            icon: ListChecks,
            accent: 'emerald',
        },
    ];

    const pendingModules = coreModules.filter((m) => !m.isCompleted);
    const completedModules = coreModules.filter((m) => m.isCompleted);

    const badges = [
        {
            id: 'b-theory',
            icon: '🎓',
            name: 'Mente Alerta',
            desc: 'Completa los 4 temas de teoría',
            unlocked: theoryDone >= THEORY_TOPICS.length,
        },
        {
            id: 'b-phishing',
            icon: '🕵️',
            name: 'Cazador Phishing',
            desc: 'Resuelve los 6 casos de chat',
            unlocked: scenariosDone >= SCENARIOS.length,
        },
        {
            id: 'b-web',
            icon: '🌐',
            name: 'Analista Web',
            desc: 'Neutraliza el sitio web falso',
            unlocked: webDone >= 1,
        },
        {
            id: 'b-shield',
            icon: '🔐',
            name: 'Cuenta Blindada',
            desc: 'Completa los 5 pasos del Checklist',
            unlocked: checklistDone >= 5,
        },
    ];

    const pendingScenarios = SCENARIOS.filter((s) => !profile.completedScenarios.includes(s.id));
    const doneScenarios = SCENARIOS.filter((s) => profile.completedScenarios.includes(s.id));

    return (
        <div className="flex-1 flex flex-col">
            <Navbar title="Centro de Mando" />

            <div className="p-5 md:p-8 max-w-6xl w-full mx-auto space-y-7 flex-1">
                {/* BANNER DE FELICITACIONES AL COMPLETAR EL 100% DE LA APP */}
                {isAllCompleted && (
                    <div className="bg-gradient-to-r from-emerald-950/90 via-cyan-950/80 to-slate-900 border-2 border-emerald-400/60 rounded-2xl p-5 md:p-6 shadow-2xl space-y-4">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-start gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center shrink-0">
                                    <PartyPopper className="w-8 h-8 text-emerald-300" />
                                </div>
                                <div className="space-y-1">
                                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-400 text-slate-950 text-[10px] font-black uppercase tracking-wider">
                                        ¡ENTRENAMIENTO COMPLETADO AL 100%!
                                    </span>
                                    <h2 className="text-lg md:text-2xl font-extrabold text-white">
                                        ¡Felicitaciones, Agente {profile.alias}!
                                    </h2>
                                    <p className="text-xs md:text-sm text-slate-200 leading-relaxed max-w-2xl">
                                        Has superado toda la teoría, los simuladores de fraude y blindado tus cuentas. Ya puedes descargar tu{' '}
                                        <strong className="text-emerald-300">Certificado Oficial</strong>, enviar tu código al docente o seguir jugando en modo libre para ganar más XP.
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
                                <Link
                                    href="/certificate"
                                    className="bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold px-5 py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-emerald-500/20"
                                >
                                    <Award className="w-4 h-4" />
                                    <span>Descargar Certificado</span>
                                </Link>
                                <Link
                                    href="/play/simulator"
                                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    <span>Modo Práctica Libre</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                )}

                {/* Fila Superior: Progreso Global del Curso + Nivel XP */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div
                        style={{ borderColor: 'var(--cyber-border)' }}
                        className="lg:col-span-2 bg-slate-900/95 border rounded-2xl p-5 md:p-6 shadow-xl flex flex-col justify-between"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-extrabold uppercase tracking-wider">
                                    <Sparkles className="w-3 h-3" />
                                    <span>Nivel {level} • {profile.xp} XP Totales</span>
                                </div>
                                <h2 className="text-xl md:text-2xl font-extrabold text-white mt-2">
                                    Progreso General del Curso
                                </h2>
                                <p className="text-xs text-slate-400 mt-0.5">
                                    {isAllCompleted
                                        ? '¡Completaste los 16 objetivos de ciberseguridad!'
                                        : `Llevas ${totalCompletedTasks} de ${totalTasks} objetivos completados (${100 - xpInCurrentLevel} XP para Nivel ${level + 1}).`}
                                </p>
                            </div>

                            <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-2xl shrink-0">
                                {profile.equippedAvatar || '🛡️'}
                            </div>
                        </div>

                        {/* Barra de Progreso Global */}
                        <div className="space-y-1.5 mt-4">
                            <div className="flex justify-between text-xs font-medium">
                                <span className="text-slate-400">Avance Total para Certificación</span>
                                <span className="font-mono font-bold text-emerald-400">
                                    {totalCompletedTasks} / {totalTasks} ({globalPercent}%)
                                </span>
                            </div>
                            <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800 p-0.5">
                                <div
                                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-blue-500 transition-all duration-500"
                                    style={{ width: `${globalPercent}%` }}
                                />
                            </div>
                        </div>

                        <Link
                            href="/certificate"
                            className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs group"
                        >
                            <span className="flex items-center gap-2 font-semibold text-amber-300">
                                <Award className="w-4 h-4 text-amber-400" />
                                <span>
                                    {isAllCompleted
                                        ? '¡Tu Certificado Oficial está desbloqueado!'
                                        : `Completa los ${totalTasks - totalCompletedTasks} objetivos restantes para tu Diploma`}
                                </span>
                            </span>
                            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition" />
                        </Link>
                    </div>

                    {/* Tarjeta de Siguiente Paso Recomendado */}
                    <div className="bg-gradient-to-br from-amber-500/15 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
                        {pendingModules.length > 0 ? (
                            <>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                                            <Flame className="w-3.5 h-3.5 fill-amber-400" />
                                            <span>Siguiente Objetivo</span>
                                        </span>
                                        <span className="text-xs font-mono font-bold bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-md">
                                            {pendingModules[0].done}/{pendingModules[0].total}
                                        </span>
                                    </div>
                                    <h3 className="text-base font-bold text-white leading-snug pt-1">
                                        {pendingModules[0].title}
                                    </h3>
                                    <p className="text-xs text-slate-400">
                                        {pendingModules[0].description}
                                    </p>
                                </div>

                                <Link
                                    href={pendingModules[0].href}
                                    className="mt-4 w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                                >
                                    <span>Continuar Misión</span>
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                            </>
                        ) : (
                            <>
                                <div className="space-y-2">
                                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                        <span>Todo Completado</span>
                                    </span>
                                    <h3 className="text-base font-bold text-white leading-snug pt-1">
                                        ¡Eres un Agente Certificado!
                                    </h3>
                                    <p className="text-xs text-slate-400">
                                        Canjea tus XP en la Tienda de Agente o repasa los simuladores para mejorar tu récord.
                                    </p>
                                </div>

                                <Link
                                    href="/shop"
                                    className="mt-4 w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                                >
                                    <span>Ir a Tienda de Agente</span>
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                            </>
                        )}
                    </div>
                </div>

                {/* SECCIÓN A: MISIONES PENDIENTES (Solo muestra lo que falta por terminar) */}
                {pendingModules.length > 0 && (
                    <div className="space-y-3">
                        <div className="flex items-center justify-between px-1">
                            <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                                🎯 Misiones Pendientes ({pendingModules.length})
                            </h3>
                            <span className="text-[11px] text-slate-400">Completa estas actividades para graduarte</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {pendingModules.map((mod) => {
                                const Icon = mod.icon;
                                const pct = Math.round((mod.done / mod.total) * 100);
                                return (
                                    <Link
                                        key={mod.id}
                                        href={mod.href}
                                        className="block group bg-slate-900/95 hover:bg-slate-800/90 border border-slate-700 hover:border-cyan-400 rounded-2xl p-5 transition shadow-lg"
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="space-y-2 flex-1">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 text-[10px] font-bold">
                                                        {mod.step}
                                                    </span>
                                                    <span className="text-xs font-mono font-bold text-amber-300">
                                                        {mod.done}/{mod.total} ({pct}%)
                                                    </span>
                                                </div>
                                                <h4 className="text-base md:text-lg font-bold text-white group-hover:text-cyan-300 transition">
                                                    {mod.title}
                                                </h4>
                                                <p className="text-xs text-slate-400 leading-relaxed">
                                                    {mod.description}
                                                </p>
                                            </div>

                                            <div className="w-11 h-11 rounded-2xl bg-cyan-500 text-slate-950 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                                                <Icon className="w-5 h-5" />
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* SECCIÓN B: MISIONES COMPLETADAS (Separadas claramente con sello verde) */}
                {completedModules.length > 0 && (
                    <div className="space-y-3">
                        <div className="flex items-center justify-between px-1">
                            <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Misiones Completadas ({completedModules.length}/{coreModules.length})</span>
                            </h3>
                            <span className="text-[11px] text-slate-500">Puedes entrar si deseas repasar</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {completedModules.map((mod) => (
                                <Link
                                    key={mod.id}
                                    href={mod.href}
                                    className="flex items-center justify-between bg-emerald-950/20 hover:bg-emerald-950/35 border border-emerald-500/30 rounded-2xl p-4 transition group"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h4 className="text-sm font-bold text-emerald-100">{mod.title}</h4>
                                                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                                                    COMPLETADO
                                                </span>
                                            </div>
                                            <p className="text-[11px] text-emerald-400/80 font-mono mt-0.5">
                                                {mod.done}/{mod.total} objetivos superados
                                            </p>
                                        </div>
                                    </div>

                                    <span className="text-xs text-slate-400 group-hover:text-white flex items-center gap-1 shrink-0">
                                        <span className="hidden sm:inline">Repasar</span>
                                        <ChevronRight className="w-4 h-4" />
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {/* Vitrina de Medallas Coleccionables */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between px-1">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                            <Trophy className="w-3.5 h-3.5 text-amber-400" />
                            <span>Medallas de Agente</span>
                        </h3>
                        <span className="text-xs font-mono text-slate-400">
                            {badges.filter((b) => b.unlocked).length} / {badges.length}
                        </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {badges.map((b) => (
                            <div
                                key={b.id}
                                className={`p-3.5 rounded-2xl border text-center space-y-1.5 transition ${b.unlocked
                                        ? 'bg-slate-900/95 border-amber-500/40 shadow-md'
                                        : 'bg-slate-950/80 border-slate-800/80 opacity-55'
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

                {/* Herramientas Extra y Emergencia */}
                <div className="space-y-3">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300 px-1">
                        Herramientas y Soporte
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <Link
                            href="/shop"
                            className="flex items-center justify-between bg-slate-900/95 hover:bg-slate-800/90 border border-amber-500/30 rounded-2xl p-4 transition"
                        >
                            <div className="flex items-center gap-3">
                                <Store className="w-5 h-5 text-amber-400 shrink-0" />
                                <div>
                                    <h4 className="text-sm font-bold text-white">Tienda de Agente</h4>
                                    <p className="text-[11px] text-slate-400">Avatares y temas</p>
                                </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                        </Link>

                        <Link
                            href="/tools/password-check"
                            className="flex items-center justify-between bg-slate-900/95 hover:bg-slate-800/90 border border-slate-800 rounded-2xl p-4 transition"
                        >
                            <div className="flex items-center gap-3">
                                <KeyRound className="w-5 h-5 text-cyan-400 shrink-0" />
                                <div>
                                    <h4 className="text-sm font-bold text-white">Probador Claves</h4>
                                    <p className="text-[11px] text-slate-400">Testea contraseñas</p>
                                </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                        </Link>

                        <Link
                            href="/emergency"
                            className="flex items-center justify-between bg-rose-950/50 hover:bg-rose-950/70 border border-rose-500/40 rounded-2xl p-4 transition"
                        >
                            <div className="flex items-center gap-3">
                                <Siren className="w-5 h-5 text-rose-400 shrink-0" />
                                <div>
                                    <h4 className="text-sm font-bold text-rose-200">Emergencia SOS</h4>
                                    <p className="text-[11px] text-rose-300/80">¿Ya caíste en un fraude?</p>
                                </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-rose-400" />
                        </Link>
                    </div>
                </div>

                {/* Detalle de Casos de Chat (Pendientes visibles, Resueltos colapsables) */}
                <div className="space-y-3 pb-16">
                    <div className="flex items-center justify-between px-1">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                            Casos del Detector ({doneScenarios.length}/{SCENARIOS.length} resueltos)
                        </h3>
                        {doneScenarios.length > 0 && (
                            <button
                                type="button"
                                onClick={() => setShowCompletedCases(!showCompletedCases)}
                                className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer"
                            >
                                {showCompletedCases
                                    ? 'Ocultar ya resueltos'
                                    : `Ver ${doneScenarios.length} ya resueltos`}
                            </button>
                        )}
                    </div>

                    {pendingScenarios.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            {pendingScenarios.map((sc) => (
                                <Link
                                    key={sc.id}
                                    href="/play/simulator"
                                    className="flex items-center justify-between bg-slate-900/90 hover:bg-slate-800 border border-slate-800 rounded-xl px-4 py-3 transition"
                                >
                                    <div className="flex items-center gap-2.5">
                                        <MessageSquareWarning className="w-4 h-4 text-amber-400 shrink-0" />
                                        <span className="text-xs font-medium text-slate-200">
                                            Pendiente: {sc.platform} ({sc.sender})
                                        </span>
                                    </div>
                                    <span className="text-[11px] font-mono text-amber-300">+{sc.xpReward} XP</span>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <p className="text-xs text-emerald-400 bg-emerald-950/20 border border-emerald-500/20 rounded-xl px-4 py-3">
                            ✓ Todos los casos de simulación de chat han sido completados.
                        </p>
                    )}

                    {showCompletedCases && doneScenarios.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                            {doneScenarios.map((sc) => (
                                <div
                                    key={sc.id}
                                    className="flex items-center justify-between bg-slate-950/70 border border-emerald-500/20 rounded-xl px-4 py-2.5 opacity-80"
                                >
                                    <div className="flex items-center gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                        <span className="text-xs text-slate-400 line-through">
                                            {sc.platform} ({sc.sender})
                                        </span>
                                    </div>
                                    <span className="text-[10px] font-bold text-emerald-400">RESUELTO</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}