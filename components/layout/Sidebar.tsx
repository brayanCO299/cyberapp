'use client';

import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Shield,
    MessageSquareWarning,
    Globe,
    Store,
    ListChecks,
    KeyRound,
    Siren,
    Award,
    GraduationCap,
    Heart,
    Zap,
    BookOpen,
    Flame
} from 'lucide-react';

export default function Sidebar() {
    const pathname = usePathname();
    const profile = useLiveQuery(() => db.profile.toCollection().first());

    // No mostrar barra lateral en la pantalla de login inicial ni en panel docente si no hay perfil
    if (pathname === '/' || !profile) return null;

    const navItems = [
        { href: '/play', label: 'Centro de Mando', icon: Shield },
        { href: '/theory', label: 'Módulo de Teoría', icon: BookOpen },
        { href: '/play/simulator', label: 'Detector de Chats', icon: MessageSquareWarning },
        { href: '/play/web-inspector', label: 'Inspector Web (PC)', icon: Globe },
        { href: '/shop', label: 'Tienda de Agente', icon: Store },
        { href: '/tools/checklist', label: 'Checklist Blindaje', icon: ListChecks },
        { href: '/tools/password-check', label: 'Probador Claves', icon: KeyRound },
        { href: '/certificate', label: 'Mi Certificado', icon: Award },
        { href: '/emergency', label: 'Emergencia SOS', icon: Siren, danger: true },
    ];

    const level = Math.floor(profile.xp / 100) + 1;

    return (
        <aside className="hidden md:flex md:w-72 md:flex-col md:fixed md:inset-y-0 bg-slate-950 border-r border-slate-800 p-5 justify-between z-40">
            <div className="space-y-6">
                {/* Marca */}
                <div className="flex items-center gap-3 px-2">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                        <Shield className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                        <h1 className="font-extrabold text-lg tracking-tight text-white">
                            CYBER<span className="text-emerald-400">APP</span>
                        </h1>
                        <p className="text-[11px] text-slate-500 font-mono">EDICIÓN ESCRITORIO & MÓVIL</p>
                    </div>
                </div>

                {/* Tarjeta de Agente */}
                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-emerald-500/30 flex items-center justify-center text-2xl shadow-inner">
                            {profile.equippedAvatar || '🛡️'}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold text-white truncate">{profile.alias}</p>
                            <p className="text-xs text-emerald-400 font-mono">
                                Nivel {level} • {profile.classroomCode}
                            </p>
                        </div>
                    </div>

                    {/* Escudos (Vidas), XP y Racha */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                        <div className="flex items-center gap-1" title="Escudos de Seguridad">
                            {[1, 2, 3].map((n) => (
                                <Heart
                                    key={n}
                                    className={`w-4 h-4 ${n <= (profile.shields ?? 3)
                                        ? 'text-rose-500 fill-rose-500'
                                        : 'text-slate-700'
                                        }`}
                                />
                            ))}
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="flex items-center gap-1 font-bold text-orange-400">
                                <Flame className="w-3.5 h-3.5 fill-orange-400" /> {profile.streak}
                            </span>
                            <span className="flex items-center gap-1 font-bold text-cyan-400">
                                <Zap className="w-3.5 h-3.5 fill-cyan-400" /> {profile.xp}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Navegación */}
                <nav className="space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${isActive
                                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                    : item.danger
                                        ? 'text-rose-400 hover:bg-rose-950/40'
                                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                                    }`}
                            >
                                <Icon className="w-4 h-4 shrink-0" />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>
            </div>
            <p className="text-[11px] font-mono tracking-wider text-slate-500">
                Desarrollado por <span className="text-emerald-400 font-bold">COBYTE</span>
            </p>

            {/* Acceso Docente */}
            <Link
                href="/teacher"
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-400 hover:text-cyan-400 hover:bg-slate-900 border border-slate-800/80 transition"
            >
                <GraduationCap className="w-4 h-4" />
                <span>Panel Docente</span>
            </Link>
        </aside>
    );
}
