'use client';

import { useState, useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { sound } from '@/lib/sound';
import { Shield, Flame, Zap, ArrowLeft, Heart, Volume2, VolumeX } from 'lucide-react';
import Link from 'next/link';

interface NavbarProps {
    showBack?: boolean;
    backHref?: string;
    title?: string;
}

export default function Navbar({ showBack = false, backHref = '/play', title }: NavbarProps) {
    const profile = useLiveQuery(() => db.profile.toCollection().first());
    const [muted, setMuted] = useState(false);

    useEffect(() => {
        setMuted(sound.isMuted());
    }, []);

    const handleToggleSound = () => {
        const newState = sound.toggleMute();
        setMuted(newState);
    };

    return (
        <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 px-4 md:px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
                {showBack ? (
                    <Link
                        href={backHref}
                        onClick={() => sound.playClick()}
                        className="p-2 -ml-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                ) : (
                    <div
                        style={{ borderColor: 'var(--cyber-border)' }}
                        className="w-9 h-9 rounded-xl bg-slate-900 border flex items-center justify-center text-lg md:hidden"
                    >
                        {profile?.equippedAvatar || <Shield className="w-5 h-5 text-emerald-400" />}
                    </div>
                )}
                <div>
                    <h1 className="font-bold text-sm md:text-base tracking-wide text-white">
                        {title || 'CYBERAPP'}
                    </h1>
                    {profile && (
                        <p className="text-[11px] text-slate-400 font-medium md:hidden">
                            {profile.alias} • <span style={{ color: 'var(--cyber-primary)' }}>{profile.classroomCode}</span>
                        </p>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-2">
                {/* Botón Silenciar / Activar Sonido */}
                <button
                    type="button"
                    onClick={handleToggleSound}
                    title={muted ? 'Activar sonidos' : 'Silenciar sonidos'}
                    className="p-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
                >
                    {muted ? <VolumeX className="w-4 h-4 text-slate-500" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                </button>

                {profile && (
                    <>
                        {/* Escudos / Vidas */}
                        <div className="flex items-center gap-0.5 bg-rose-500/10 border border-rose-500/20 px-2 py-1 rounded-full">
                            {[1, 2, 3].map((n) => (
                                <Heart
                                    key={n}
                                    className={`w-3.5 h-3.5 ${n <= (profile.shields ?? 3)
                                            ? 'text-rose-500 fill-rose-500'
                                            : 'text-slate-700'
                                        }`}
                                />
                            ))}
                        </div>

                        {/* Racha */}
                        <div className="hidden sm:flex items-center gap-1 bg-orange-500/10 border border-orange-500/20 px-2.5 py-1 rounded-full">
                            <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
                            <span className="text-xs font-bold text-orange-300">{profile.streak}</span>
                        </div>

                        {/* Puntos XP */}
                        <div className="flex items-center gap-1 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-full">
                            <Zap className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
                            <span className="text-xs font-bold text-cyan-300">{profile.xp} XP</span>
                        </div>
                    </>
                )}
            </div>
        </header>
    );
}