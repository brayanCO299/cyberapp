'use client';

import { useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import {
    Siren,
    ChevronDown,
    PhoneCall,
    ShieldAlert,
    Camera,
    LockKeyhole,
    UserCheck
} from 'lucide-react';

interface EmergencyGuide {
    id: string;
    title: string;
    urgency: string;
    steps: string[];
}

const EMERGENCY_GUIDES: EmergencyGuide[] = [
    {
        id: 'em-wa',
        title: 'Me hackearon o robaron mi WhatsApp',
        urgency: 'Actúa en los primeros 10 minutos',
        steps: [
            'Avisa de inmediato a tus padres y amigos cercanos (por llamada o mensaje normal) que NO transfieran dinero si les escriben desde tu número.',
            'Desinstala y vuelve a instalar WhatsApp, ingresa tu número y pide el código SMS de 6 dígitos (esto expulsará al atacante).',
            'Si el atacante activó un PIN de verificación en dos pasos, deberás esperar 7 días para restablecerlo, pero el atacante ya no podrá usar tu cuenta.',
            'Apenas recuperes el acceso, activa tu propio PIN de verificación en dos pasos.',
        ],
    },
    {
        id: 'em-sextortion',
        title: 'Me amenazan con difundir fotos o videos íntimos (Sextorsión)',
        urgency: 'No estás solo/a y NO es tu culpa',
        steps: [
            'NO pagues dinero ni envíes más fotos o videos: ceder al chantaje nunca detiene al extorsionador.',
            'Toma capturas de pantalla de los mensajes, el perfil, el enlace o número del agresor antes de bloquearlo.',
            'Habla inmediatamente con tus padres, tutor o psicólogo del colegio. Este es un delito grave y necesitas respaldo adulto.',
            'Reporta el perfil en la red social y solicita apoyo gratuito llamando a la Línea 100 (MIMP) o denunciando en la comisaría / División de Delitos de Alta Tecnología (DIVINDAT).',
        ],
    },
    {
        id: 'em-bullying',
        title: 'Sufro ciberbullying o difunden burlas en grupos',
        urgency: 'Guarda evidencia y corta el contacto',
        steps: [
            'No respondas con insultos ni entres en discusiones públicas (eso alimenta al agresor).',
            'Guarda capturas de pantalla donde se vea claramente la fecha, hora y usuarios involucrados.',
            'Bloquea y reporta las cuentas agresoras dentro de la plataforma.',
            'Reporta el caso en la plataforma SíseVe del Ministerio de Educación (siseve.pe) o con el tutor de tu aula.',
        ],
    },
    {
        id: 'em-account',
        title: 'Me robaron mi cuenta de Google, Instagram o juego',
        urgency: 'Recuperación de acceso',
        steps: [
            'Ve rápido a la opción "¿Olvidaste tu contraseña?" e intenta recuperar el acceso mediante tu correo de respaldo o número celular.',
            'Si aún tienes sesión abierta en otro dispositivo, entra a "Seguridad > Tus dispositivos" y cierra todas las sesiones desconocidas.',
            'Cambia la contraseña por una clave nueva de al menos 12 caracteres que no hayas usado antes.',
        ],
    },
];

export default function EmergencyProtocolPage() {
    const [openId, setOpenId] = useState<string | null>('em-wa');

    return (
        <div className="flex-1 flex flex-col">
            <Navbar showBack backHref="/play" title="Protocolo de Emergencia" />

            <div className="p-5 space-y-5 flex-1">
                {/* Banner de alerta */}
                <div className="bg-rose-500/15 border border-rose-500/30 rounded-2xl p-4 flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center shrink-0">
                        <Siren className="w-5 h-5 text-rose-400" />
                    </div>
                    <div>
                        <h2 className="text-sm font-bold text-rose-200">
                            ¿Tuviste un incidente digital?
                        </h2>
                        <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                            Mantén la calma. Selecciona tu situación para ver los pasos exactos que debes seguir ahora mismo.
                        </p>
                    </div>
                </div>

                {/* Acordeón de situaciones */}
                <div className="space-y-3">
                    {EMERGENCY_GUIDES.map((guide) => {
                        const isOpen = openId === guide.id;
                        return (
                            <div
                                key={guide.id}
                                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden"
                            >
                                <button
                                    type="button"
                                    onClick={() => setOpenId(isOpen ? null : guide.id)}
                                    className="w-full p-4 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-800/50 transition"
                                >
                                    <div>
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400">
                                            {guide.urgency}
                                        </span>
                                        <h3 className="text-sm font-bold text-white mt-0.5">
                                            {guide.title}
                                        </h3>
                                    </div>
                                    <ChevronDown
                                        className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-rose-400' : ''
                                            }`}
                                    />
                                </button>

                                {isOpen && (
                                    <div className="px-4 pb-4 pt-1 border-t border-slate-800/80 space-y-2.5 bg-slate-950/40">
                                        {guide.steps.map((step, index) => (
                                            <div key={index} className="flex items-start gap-2.5 text-xs text-slate-300">
                                                <span className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-300 font-bold flex items-center justify-center shrink-0 text-[11px] mt-0.5">
                                                    {index + 1}
                                                </span>
                                                <p className="leading-relaxed">{step}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Regla de oro + Líneas de ayuda */}
                <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Canales de Apoyo Gratuitos (Perú)
                    </h3>

                    <div className="grid grid-cols-2 gap-2.5">
                        <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                            <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-xs mb-1">
                                <PhoneCall className="w-3.5 h-3.5" />
                                <span>Línea 100</span>
                            </div>
                            <p className="text-[11px] text-slate-400">
                                Orientación gratuita 24/7 ante acoso, violencia o extorsión.
                            </p>
                        </div>

                        <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                            <div className="flex items-center gap-1.5 text-cyan-400 font-bold text-xs mb-1">
                                <ShieldAlert className="w-3.5 h-3.5" />
                                <span>Portal SíseVe</span>
                            </div>
                            <p className="text-[11px] text-slate-400">
                                Reporte confidencial de ciberbullying escolar (siseve.pe).
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center justify-around pt-2 border-t border-slate-800/80 text-[11px] text-slate-400">
                        <span className="flex items-center gap-1"><Camera className="w-3.5 h-3.5 text-amber-400" /> Captura evidencia</span>
                        <span className="flex items-center gap-1"><LockKeyhole className="w-3.5 h-3.5 text-emerald-400" /> Bloquea</span>
                        <span className="flex items-center gap-1"><UserCheck className="w-3.5 h-3.5 text-cyan-400" /> Pide ayuda</span>
                    </div>
                </div>
            </div>
        </div>
    );
}