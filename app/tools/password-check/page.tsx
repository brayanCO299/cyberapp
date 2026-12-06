'use client';

import { useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import {
    KeyRound,
    Eye,
    EyeOff,
    ShieldCheck,
    ShieldAlert,
    Lock,
    Check,
    X,
    Info
} from 'lucide-react';

export default function PasswordCheckPage() {
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    // Criterios de seguridad
    const hasMinLength = password.length >= 10;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSymbol = /[^A-Za-z0-9]/.test(password);

    // Cálculo de entropía y tiempo estimado de descifrado
    const analyzePassword = () => {
        if (!password) {
            return {
                label: 'Escribe una contraseña de prueba',
                time: '---',
                color: 'text-slate-400',
                barColor: 'bg-slate-700',
                percent: 0,
            };
        }

        let poolSize = 0;
        if (hasLower) poolSize += 26;
        if (hasUpper) poolSize += 26;
        if (hasNumber) poolSize += 10;
        if (hasSymbol) poolSize += 32;

        const combinations = Math.pow(poolSize || 1, password.length);
        // Suponiendo 10 mil millones de intentos por segundo (GPU moderna)
        const seconds = combinations / 1e10;

        if (seconds < 1) {
            return {
                label: 'Muy Débil (Vulnerable)',
                time: 'Menos de 1 segundo',
                color: 'text-rose-400',
                barColor: 'bg-rose-500',
                percent: 20,
            };
        }
        if (seconds < 3600) {
            return {
                label: 'Débil',
                time: `${Math.max(1, Math.round(seconds / 60))} minutos`,
                color: 'text-orange-400',
                barColor: 'bg-orange-500',
                percent: 40,
            };
        }
        if (seconds < 86400 * 30) {
            return {
                label: 'Aceptable (Mejorable)',
                time: `${Math.max(1, Math.round(seconds / 86400))} días`,
                color: 'text-amber-400',
                barColor: 'bg-amber-400',
                percent: 65,
            };
        }
        if (seconds < 86400 * 365 * 50) {
            return {
                label: 'Fuerte',
                time: `${Math.max(1, Math.round(seconds / (86400 * 365)))} años`,
                color: 'text-emerald-400',
                barColor: 'bg-emerald-500',
                percent: 85,
            };
        }
        return {
            label: 'Blindada (Nivel Experto)',
            time: 'Siglos (Casi indescifrable)',
            color: 'text-cyan-400',
            barColor: 'bg-cyan-400',
            percent: 100,
        };
    };

    const result = analyzePassword();

    const criteria = [
        { label: 'Al menos 10 caracteres', met: hasMinLength },
        { label: 'Letras mayúsculas (A-Z)', met: hasUpper },
        { label: 'Letras minúsculas (a-z)', met: hasLower },
        { label: 'Números (0-9)', met: hasNumber },
        { label: 'Símbolos especiales (@, #, $, !)', met: hasSymbol },
    ];

    return (
        <div className="flex-1 flex flex-col">
            <Navbar showBack backHref="/play" title="Probador de Claves" />

            <div className="p-5 space-y-5 flex-1">
                {/* Aviso de privacidad */}
                <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-3.5 flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-300 leading-relaxed">
                        <strong className="text-cyan-300">100% Privado:</strong> Esta herramienta funciona localmente en tu celular. Nunca envíes ni escribas tu contraseña real en páginas desconocidas.
                    </p>
                </div>

                {/* Campo de prueba */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                        Inventa una contraseña para testear
                    </label>

                    <div className="relative">
                        <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Ej: TigreAzul#2026!"
                            className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl pl-10 pr-11 py-2.5 text-sm font-mono text-white placeholder:text-slate-600 outline-none transition"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-2.5 p-1 text-slate-400 hover:text-white cursor-pointer"
                        >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>

                    {/* Barra de fortaleza */}
                    <div className="space-y-2 pt-1">
                        <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-400">Nivel:</span>
                            <span className={`font-bold ${result.color}`}>{result.label}</span>
                        </div>

                        <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                            <div
                                className={`h-full transition-all duration-300 ${result.barColor}`}
                                style={{ width: `${result.percent}%` }}
                            />
                        </div>

                        <div className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-3 flex items-center justify-between mt-3">
                            <div className="flex items-center gap-2">
                                {result.percent >= 80 ? (
                                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                                ) : (
                                    <ShieldAlert className="w-5 h-5 text-amber-400" />
                                )}
                                <span className="text-xs text-slate-400">Tiempo de descifrado:</span>
                            </div>
                            <span className={`text-xs font-bold font-mono ${result.color}`}>
                                {result.time}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Checklist de reglas */}
                <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center gap-2">
                        <Lock className="w-4 h-4 text-emerald-400" />
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                            Requisitos de una clave segura
                        </h3>
                    </div>

                    <ul className="space-y-2">
                        {criteria.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2.5 text-xs">
                                {item.met ? (
                                    <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                                        <Check className="w-3 h-3" />
                                    </div>
                                ) : (
                                    <div className="w-4 h-4 rounded-full bg-slate-800 text-slate-500 flex items-center justify-center shrink-0">
                                        <X className="w-3 h-3" />
                                    </div>
                                )}
                                <span className={item.met ? 'text-slate-200' : 'text-slate-500'}>
                                    {item.label}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}