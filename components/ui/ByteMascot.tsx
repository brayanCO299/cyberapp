'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { sound } from '@/lib/sound';
import { Sparkles, X, MessageCircle } from 'lucide-react';

type Mood = 'happy' | 'alert' | 'thinking' | 'shield';

export default function ByteMascot() {
    const pathname = usePathname();
    const profile = useLiveQuery(() => db.profile.toCollection().first());
    const [minimized, setMinimized] = useState(false);
    const [tipIndex, setTipIndex] = useState(0);

    // Reiniciar visibilidad al cambiar de pantalla
    useEffect(() => {
        setMinimized(false);
        setTipIndex(0);
    }, [pathname]);

    // No mostrar en modo proyección docente ni si no hay contexto útil
    if (pathname === '/teacher') return null;

    const getContextData = (): { mood: Mood; title: string; messages: string[] } => {
        const shields = profile?.shields ?? 3;

        if (pathname === '/') {
            return {
                mood: 'happy',
                title: 'BYTE • Asistente COBYTE',
                messages: [
                    '¡Hola! Soy BYTE, tu copiloto de ciberseguridad creado por COBYTE. ¡Ingresa tu código de aula y empecemos!',
                ],
            };
        }

        if (pathname === '/emergency') {
            return {
                mood: 'shield',
                title: 'BYTE • Protocolo Activo',
                messages: [
                    'Respira tranquilo. No estás solo y nada es tu culpa. Sigue estos pasos en orden para protegerte.',
                ],
            };
        }

        if (pathname === '/play/simulator') {
            if (shields <= 1) {
                return {
                    mood: 'alert',
                    title: 'BYTE • ¡Alerta de Escudos!',
                    messages: [
                        '¡Cuidado! Solo te queda 1 escudo. Revisa bien el remitente y desconfía de premios urgentes.',
                    ],
                };
            }
            return {
                mood: 'thinking',
                title: 'BYTE • Radar Analítico',
                messages: [
                    'Pista: Fíjate si te piden códigos SMS o te apuran con "últimos minutos".',
                    'Si aciertas 2 seguidas activas el Combo x2 de puntos XP.',
                ],
            };
        }

        if (pathname === '/play/web-inspector') {
            return {
                mood: 'thinking',
                title: 'BYTE • Escáner Web',
                messages: [
                    'Inspecciona la barra de direcciones arriba, el formulario y los botones de descarga.',
                ],
            };
        }

        if (pathname === '/theory') {
            return {
                mood: 'happy',
                title: 'BYTE • Modo Academia',
                messages: [
                    'Lee cada tarjeta con atención. Al final hay una pregunta rápida para ganar +30 XP.',
                ],
            };
        }

        if (pathname === '/shop') {
            return {
                mood: 'happy',
                title: 'BYTE • Tienda COBYTE',
                messages: [
                    '¡Usa tus XP ganados para desbloquear nuevos avatares y cambiar el color de tu interfaz!',
                ],
            };
        }

        if (pathname === '/certificate') {
            return {
                mood: 'shield',
                title: 'BYTE • Certificación',
                messages: [
                    '¡Gran trabajo! Descarga tu diploma oficial respaldado por COBYTE y copia tu código para el docente.',
                ],
            };
        }

        // Pantalla principal /play y herramientas
        return {
            mood: 'happy',
            title: 'BYTE • COBYTE Tech',
            messages: [
                `¡Bienvenido de vuelta${profile ? `, ${profile.alias}` : ''}! Empieza por la Teoría o entra directo a las misiones.`,
                'Tip COBYTE: Activa la verificación en dos pasos en tu WhatsApp desde el Checklist.',
                '¿Sabías que puedes instalar esta app en tu celular y usarla sin internet?',
            ],
        };
    };

    const { mood, title, messages } = getContextData();
    const currentMessage = messages[tipIndex % messages.length];

    const handleCycleTip = () => {
        sound.playClick();
        setTipIndex((prev) => prev + 1);
    };

    // Colores según estado de ánimo de BYTE
    const eyeColor =
        mood === 'alert' ? '#fb7185' : mood === 'shield' ? '#38bdf8' : '#34d399';

    return (
        <div className="fixed bottom-4 right-4 z-40 max-w-xs sm:max-w-sm flex items-end justify-end gap-2.5 pointer-events-none">
            {/* Globo de diálogo */}
            {!minimized && (
                <div
                    onClick={handleCycleTip}
                    title={messages.length > 1 ? 'Toca para ver otro consejo' : undefined}
                    className="pointer-events-auto bg-slate-950/95 backdrop-blur-md border border-emerald-500/40 rounded-2xl rounded-br-sm p-3.5 shadow-2xl text-left space-y-1 cursor-pointer hover:border-emerald-400 transition animate-in fade-in slide-in-from-bottom-2 duration-200"
                >
                    <div className="flex items-center justify-between gap-3">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            {title}
                        </span>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                sound.playClick();
                                setMinimized(true);
                            }}
                            className="text-slate-500 hover:text-white p-0.5 rounded cursor-pointer"
                            aria-label="Minimizar asistente"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed">{currentMessage}</p>
                    {messages.length > 1 && (
                        <p className="text-[10px] text-slate-500 pt-0.5">Toca para otro tip →</p>
                    )}
                </div>
            )}

            {/* Personaje SVG BYTE (COBYTE) */}
            <button
                type="button"
                onClick={() => {
                    sound.playClick();
                    setMinimized(!minimized);
                }}
                title="BYTE - Mascota oficial de COBYTE"
                className="pointer-events-auto relative w-14 h-14 rounded-2xl bg-slate-950 border-2 border-emerald-500/60 shadow-lg shadow-emerald-500/20 flex items-center justify-center hover:scale-105 active:scale-95 transition cursor-pointer shrink-0 group"
            >
                {/* SVG Vectorial del Bot BYTE */}
                <svg viewBox="0 0 64 64" className="w-11 h-11">
                    {/* Antena */}
                    <line x1="32" y1="6" x2="32" y2="14" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="32" cy="5" r="3" fill={eyeColor} className="animate-pulse" />

                    {/* Orejas / Sensores */}
                    <rect x="6" y="24" width="5" height="14" rx="2.5" fill="#0ea5e9" />
                    <rect x="53" y="24" width="5" height="14" rx="2.5" fill="#0ea5e9" />

                    {/* Cabeza / Escudo */}
                    <rect
                        x="12"
                        y="14"
                        width="40"
                        height="34"
                        rx="10"
                        fill="#0f172a"
                        stroke="#10b981"
                        strokeWidth="2.5"
                    />

                    {/* Visor oscuro */}
                    <rect x="17" y="21" width="30" height="16" rx="6" fill="#020617" />

                    {/* Ojos expresivos */}
                    {mood === 'happy' ? (
                        <>
                            <path d="M 22 30 Q 25 25 28 30" stroke={eyeColor} strokeWidth="2.8" fill="none" strokeLinecap="round" />
                            <path d="M 36 30 Q 39 25 42 30" stroke={eyeColor} strokeWidth="2.8" fill="none" strokeLinecap="round" />
                        </>
                    ) : mood === 'alert' ? (
                        <>
                            <circle cx="25" cy="29" r="3.2" fill={eyeColor} />
                            <circle cx="39" cy="29" r="3.2" fill={eyeColor} />
                        </>
                    ) : (
                        <>
                            <rect x="21" y="27" width="7" height="4" rx="2" fill={eyeColor} />
                            <rect x="36" y="27" width="7" height="4" rx="2" fill={eyeColor} />
                        </>
                    )}

                    {/* Boca / Sello COBYTE */}
                    <path
                        d={mood === 'alert' ? 'M 27 42 Q 32 39 37 42' : 'M 26 41 Q 32 45 38 41'}
                        stroke="#38bdf8"
                        strokeWidth="2.2"
                        fill="none"
                        strokeLinecap="round"
                    />

                    {/* Cuello / Base */}
                    <rect x="24" y="50" width="16" height="5" rx="2.5" fill="#1e293b" />
                </svg>

                {/* Indicador cuando está minimizado */}
                {minimized && (
                    <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow">
                        <MessageCircle className="w-3 h-3" />
                    </span>
                )}
            </button>
        </div>
    );
}