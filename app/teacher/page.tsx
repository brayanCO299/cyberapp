'use client';

import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { sound } from '@/lib/sound';
import Navbar from '@/components/ui/Navbar';
import {
    GraduationCap,
    Copy,
    Check,
    BarChart3,
    AlertTriangle,
    Users,
    PlusCircle,
    Trash2,
    Upload,
    Trophy,
    FileSpreadsheet
} from 'lucide-react';

interface ImportedStudent {
    alias: string;
    classroomCode: string;
    xp: number;
    completed: number;
    totalAttempts: number;
    correctAttempts: number;
    date: string;
}

export default function TeacherDashboardPage() {
    const profile = useLiveQuery(() => db.profile.toCollection().first());
    const attempts = useLiveQuery(() => db.attempts.toArray()) || [];

    const [newCode, setNewCode] = useState('SEC-4A');
    const [copied, setCopied] = useState(false);
    const [rawCodeInput, setRawCodeInput] = useState('');
    const [importError, setImportError] = useState('');
    const [classroomStudents, setClassroomStudents] = useState<ImportedStudent[]>([]);

    const handleCopyCode = () => {
        navigator.clipboard.writeText(newCode);
        sound.playClick();
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const generateRandomCode = () => {
        sound.playClick();
        const grades = ['3A', '3B', '4A', '4B', '5A', '5B'];
        const pick = grades[Math.floor(Math.random() * grades.length)];
        const rand = Math.floor(10 + Math.random() * 89);
        setNewCode(`SEC-${pick}-${rand}`);
    };

    const handleImportStudentCode = () => {
        setImportError('');
        const trimmed = rawCodeInput.trim();
        if (!trimmed.startsWith('CYBER_')) {
            setImportError('Código inválido. Debe empezar con CYBER_');
            sound.playError();
            return;
        }

        try {
            const base64 = trimmed.replace('CYBER_', '');
            const decoded = JSON.parse(decodeURIComponent(atob(base64))) as ImportedStudent;

            setClassroomStudents((prev) => {
                const filtered = prev.filter((s) => s.alias !== decoded.alias);
                return [...filtered, decoded].sort((a, b) => b.xp - a.xp);
            });
            setRawCodeInput('');
            sound.playSuccess();
        } catch {
            setImportError('No se pudo leer el código. Asegúrate de copiarlo completo.');
            sound.playError();
        }
    };

    const handleExportCSV = () => {
        if (classroomStudents.length === 0) return;
        sound.playClick();
        const headers = ['Estudiante,Aula,XP,CasosCompletados,Aciertos,Intentos,Precision%'];
        const rows = classroomStudents.map((s) => {
            const pct = s.totalAttempts > 0 ? Math.round((s.correctAttempts / s.totalAttempts) * 100) : 0;
            return `"${s.alias}","${s.classroomCode}",${s.xp},${s.completed},${s.correctAttempts},${s.totalAttempts},${pct}%`;
        });
        const blob = new Blob([headers.concat(rows).join('\n')], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Reporte-CYBERAPP-${newCode}.csv`;
        a.click();
    };

    const totalAttempts = attempts.length;
    const correctAttempts = attempts.filter((a) => a.isCorrect).length;
    const accuracy = totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 0;

    const categories: Array<{ key: 'phishing' | 'passwords' | 'privacy'; label: string }> = [
        { key: 'phishing', label: 'Phishing y Estafas' },
        { key: 'passwords', label: 'Seguridad de Cuentas / 2FA' },
        { key: 'privacy', label: 'Privacidad y Grooming' },
    ];

    const handleResetDemo = async () => {
        if (confirm('¿Reiniciar los datos locales de prueba en este dispositivo?')) {
            await db.attempts.clear();
            await db.profile.clear();
            window.location.href = '/';
        }
    };

    return (
        <div className="flex-1 flex flex-col">
            <Navbar showBack backHref="/play" title="Panel Docente" />

            <div className="p-5 md:p-8 space-y-6 flex-1">
                {/* Cabecera */}
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0">
                        <GraduationCap className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                        <h2 className="text-base font-bold text-white">Gestión de Aula y Ranking</h2>
                        <p className="text-xs text-slate-400">
                            Genera códigos de clase y consolida el avance de tus estudiantes sin internet.
                        </p>
                    </div>
                </div>

                {/* Generador de Código de Aula */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Código para Estudiantes
                        </span>
                        <button
                            onClick={generateRandomCode}
                            className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                        >
                            <PlusCircle className="w-3.5 h-3.5" />
                            <span>Generar otro</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            value={newCode}
                            onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 font-mono text-sm font-bold text-emerald-400 tracking-widest outline-none"
                        />
                        <button
                            onClick={handleCopyCode}
                            className="bg-slate-800 hover:bg-slate-700 text-white px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 text-xs font-semibold transition cursor-pointer"
                        >
                            {copied ? (
                                <>
                                    <Check className="w-4 h-4 text-emerald-400" />
                                    <span>Copiado</span>
                                </>
                            ) : (
                                <>
                                    <Copy className="w-4 h-4" />
                                    <span>Copiar</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* Consolidador de Reportes de Alumnos (Offline) */}
                <div className="bg-slate-900 border border-cyan-500/30 rounded-2xl p-4 space-y-3.5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Trophy className="w-4 h-4 text-amber-400" />
                            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                                Consolidado del Salón ({classroomStudents.length} alumnos)
                            </h3>
                        </div>

                        {classroomStudents.length > 0 && (
                            <button
                                onClick={handleExportCSV}
                                className="text-xs bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-lg flex items-center gap-1.5 font-semibold cursor-pointer"
                            >
                                <FileSpreadsheet className="w-3.5 h-3.5" />
                                <span>Exportar Excel (CSV)</span>
                            </button>
                        )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                        <input
                            type="text"
                            value={rawCodeInput}
                            onChange={(e) => setRawCodeInput(e.target.value)}
                            placeholder="Pega aquí el código CYBER_... enviado por el alumno"
                            className="flex-1 bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-200 outline-none"
                        />
                        <button
                            onClick={handleImportStudentCode}
                            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shrink-0"
                        >
                            <Upload className="w-3.5 h-3.5" />
                            <span>Registrar Alumno</span>
                        </button>
                    </div>

                    {importError && <p className="text-xs text-rose-400">{importError}</p>}

                    {classroomStudents.length > 0 && (
                        <div className="space-y-2 pt-2">
                            {classroomStudents.map((st, idx) => {
                                const stPct =
                                    st.totalAttempts > 0
                                        ? Math.round((st.correctAttempts / st.totalAttempts) * 100)
                                        : 0;
                                return (
                                    <div
                                        key={st.alias}
                                        className="flex items-center justify-between bg-slate-950/80 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs"
                                    >
                                        <div className="flex items-center gap-2.5">
                                            <span className="w-5 h-5 rounded-full bg-slate-800 text-amber-400 font-bold flex items-center justify-center text-[11px]">
                                                {idx + 1}
                                            </span>
                                            <div>
                                                <p className="font-bold text-white">{st.alias}</p>
                                                <p className="text-[10px] text-slate-400 font-mono">
                                                    Aula: {st.classroomCode} • Precisión: {stPct}%
                                                </p>
                                            </div>
                                        </div>
                                        <span className="font-mono font-bold text-cyan-400">{st.xp} XP</span>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Resumen Local del Dispositivo */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                        <div className="flex items-center gap-2 text-slate-400 mb-1">
                            <Users className="w-4 h-4 text-cyan-400" />
                            <span className="text-xs">Perfil Local</span>
                        </div>
                        <p className="text-lg font-extrabold text-white truncate">
                            {profile ? profile.alias : 'Sin registros'}
                        </p>
                        <p className="text-[11px] text-emerald-400 font-mono">
                            {profile ? profile.classroomCode : '---'}
                        </p>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                        <div className="flex items-center gap-2 text-slate-400 mb-1">
                            <BarChart3 className="w-4 h-4 text-emerald-400" />
                            <span className="text-xs">Precisión Local</span>
                        </div>
                        <p className="text-2xl font-extrabold text-white">{accuracy}%</p>
                        <p className="text-[11px] text-slate-400">
                            {correctAttempts} de {totalAttempts} aciertos
                        </p>
                    </div>
                </div>

                {/* Diagnóstico por Tema */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3.5">
                    <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-400" />
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                            Rendimiento por Categoría (Local)
                        </h3>
                    </div>

                    <div className="space-y-3">
                        {categories.map((cat) => {
                            const catAttempts = attempts.filter((a) => a.category === cat.key);
                            const catCorrect = catAttempts.filter((a) => a.isCorrect).length;
                            const pct =
                                catAttempts.length > 0
                                    ? Math.round((catCorrect / catAttempts.length) * 100)
                                    : 0;

                            return (
                                <div key={cat.key} className="space-y-1">
                                    <div className="flex justify-between text-xs">
                                        <span className="text-slate-300">{cat.label}</span>
                                        <span className="font-mono text-slate-400">
                                            {catAttempts.length > 0 ? `${pct}% (${catCorrect}/${catAttempts.length})` : 'Sin datos'}
                                        </span>
                                    </div>
                                    <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                                        <div
                                            className={`h-full transition-all duration-500 ${pct >= 70
                                                    ? 'bg-emerald-500'
                                                    : pct >= 40
                                                        ? 'bg-amber-400'
                                                        : 'bg-rose-500'
                                                }`}
                                            style={{ width: `${pct}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Botón para reiniciar datos */}
                <div className="pt-2">
                    <button
                        onClick={handleResetDemo}
                        className="w-full bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Reiniciar Datos Locales de Demo</span>
                    </button>
                </div>
            </div>
        </div>
    );
}