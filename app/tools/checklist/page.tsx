'use client';

import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import Navbar from '@/components/ui/Navbar';
import { CheckCircle2, Circle, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';

interface ChecklistItem {
    id: string;
    app: string;
    title: string;
    steps: string;
    xp: number;
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
    {
        id: 'chk-wa-2fa',
        app: 'WhatsApp',
        title: 'Activar verificación en dos pasos (PIN de 6 dígitos)',
        steps: 'Ajustes > Cuenta > Verificación en dos pasos > Activar. Esto evita que roben tu cuenta aunque consigan tu código SMS.',
        xp: 30,
    },
    {
        id: 'chk-wa-devices',
        app: 'WhatsApp',
        title: 'Revisar dispositivos vinculados (WhatsApp Web)',
        steps: 'Menú (3 puntos) > Dispositivos vinculados. Cierra cualquier sesión abierta en computadoras que no reconozcas.',
        xp: 25,
    },
    {
        id: 'chk-ig-private',
        app: 'Instagram / TikTok',
        title: 'Configurar cuenta como Privada',
        steps: 'Configuración y privacidad > Privacidad de la cuenta > Activar "Cuenta privada" para controlar quién ve tus fotos y videos.',
        xp: 25,
    },
    {
        id: 'chk-ig-2fa',
        app: 'Instagram / Juegos',
        title: 'Activar autenticación en dos pasos en tu correo principal',
        steps: 'Tu correo (Gmail) es la llave de todos tus juegos y redes. Activa la verificación en 2 pasos en myaccount.google.com.',
        xp: 35,
    },
    {
        id: 'chk-phone-lock',
        app: 'Celular',
        title: 'Bloquear vista previa de mensajes en pantalla bloqueada',
        steps: 'Ajustes > Notificaciones > En pantalla de bloqueo > Ocultar contenido sensible (así nadie lee tus códigos SMS sin desbloquear).',
        xp: 25,
    },
];

export default function SecurityChecklistPage() {
    const profile = useLiveQuery(() => db.profile.toCollection().first());

    if (!profile) return null;

    const completedList = profile.completedChecklist || [];

    const toggleItem = async (item: ChecklistItem) => {
        if (!profile.id) return;

        const isAlreadyDone = completedList.includes(item.id);
        let updatedList: string[];
        let updatedXp = profile.xp;

        if (isAlreadyDone) {
            updatedList = completedList.filter((id) => id !== item.id);
            updatedXp = Math.max(0, profile.xp - item.xp);
        } else {
            updatedList = [...completedList, item.id];
            updatedXp = profile.xp + item.xp;
        }

        await db.profile.update(profile.id, {
            completedChecklist: updatedList,
            xp: updatedXp,
        });
    };

    const progress = Math.round((completedList.length / CHECKLIST_ITEMS.length) * 100);

    return (
        <div className="flex-1 flex flex-col">
            <Navbar showBack backHref="/play" title="Checklist de Blindaje" />

            <div className="p-5 space-y-5 flex-1">
                {/* Cabecera de progreso */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                                <Smartphone className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div>
                                <h2 className="text-sm font-bold text-white">Protege tus cuentas hoy</h2>
                                <p className="text-xs text-slate-400">
                                    Aplica estos pasos reales en tu celular y gana XP.
                                </p>
                            </div>
                        </div>
                        <span className="text-sm font-extrabold text-emerald-400">{progress}%</span>
                    </div>

                    <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                        <div
                            className="h-full bg-emerald-500 transition-all duration-300"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                {/* Lista de tareas reales */}
                <div className="space-y-3 pb-4">
                    {CHECKLIST_ITEMS.map((item) => {
                        const isChecked = completedList.includes(item.id);
                        return (
                            <div
                                key={item.id}
                                onClick={() => toggleItem(item)}
                                className={`p-4 rounded-2xl border transition cursor-pointer select-none ${isChecked
                                        ? 'bg-emerald-950/30 border-emerald-500/40'
                                        : 'bg-slate-900 hover:bg-slate-800/80 border-slate-800'
                                    }`}
                            >
                                <div className="flex items-start gap-3">
                                    <button type="button" className="mt-0.5 shrink-0">
                                        {isChecked ? (
                                            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                                        ) : (
                                            <Circle className="w-5 h-5 text-slate-500" />
                                        )}
                                    </button>

                                    <div className="space-y-1.5 flex-1">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-cyan-400">
                                                {item.app}
                                            </span>
                                            <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1">
                                                <Sparkles className="w-3 h-3" /> +{item.xp} XP
                                            </span>
                                        </div>

                                        <h3
                                            className={`text-sm font-bold ${isChecked ? 'text-emerald-200 line-through opacity-80' : 'text-white'
                                                }`}
                                        >
                                            {item.title}
                                        </h3>

                                        <p className="text-xs text-slate-400 leading-relaxed">
                                            {item.steps}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {progress === 100 && (
                    <div className="bg-emerald-500/15 border border-emerald-500/30 rounded-2xl p-4 flex items-center gap-3">
                        <ShieldCheck className="w-7 h-7 text-emerald-400 shrink-0" />
                        <p className="text-xs text-emerald-200 font-medium">
                            ¡Felicitaciones! Has completado todas las medidas de blindaje básico en tus dispositivos.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}