'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { ShieldCheck, Terminal, ArrowRight, GraduationCap, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const router = useRouter();
  const [alias, setAlias] = useState('');
  const [classroomCode, setClassroomCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Consultar si ya existe un perfil guardado localmente
  const existingProfile = useLiveQuery(() => db.profile.toCollection().first());

  useEffect(() => {
    if (existingProfile) {
      setAlias(existingProfile.alias);
      setClassroomCode(existingProfile.classroomCode);
    }
  }, [existingProfile]);

  const handleStart = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanAlias = alias.trim();
    const cleanCode = classroomCode.trim().toUpperCase();

    if (cleanAlias.length < 3) {
      setError('Elige un alias de al menos 3 letras.');
      return;
    }
    if (cleanCode.length < 3) {
      setError('Ingresa el código de tu salón (ej. SEC-4A).');
      return;
    }

    setIsLoading(true);
    try {
      if (existingProfile?.id) {
        await db.profile.update(existingProfile.id, {
          alias: cleanAlias,
          classroomCode: cleanCode,
        });
      } else {
        await db.profile.add({
          alias: cleanAlias,
          classroomCode: cleanCode,
          xp: 0,
          streak: 1,
          shields: 3,
          equippedAvatar: '🛡️',
          equippedTheme: 'emerald',
          unlockedItems: ['avatar-shield', 'theme-emerald'],
          completedTheory: [],
          completedScenarios: [],
          completedChecklist: [],
          completedWebInspects: [],
          createdAt: new Date(),
        });
      }
      router.push('/play');
    } catch (err) {
      console.error(err);
      setError('Hubo un problema al guardar tu perfil local.');
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6">
      {/* Cabecera / Logo */}
      <div className="pt-6 text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Modo Offline Activo</span>
        </div>

        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 p-0.5 shadow-lg shadow-emerald-500/20">
          <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
            <ShieldCheck className="w-9 h-9 text-emerald-400" />
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            CYBER<span className="text-emerald-400">APP</span>
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-xs mx-auto">
            Entrena tu radar contra estafas, phishing y robo de cuentas en redes y juegos.
          </p>
        </div>
      </div>

      {/* Formulario de ingreso rápido */}
      <form onSubmit={handleStart} className="space-y-4 my-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Tu Alias de Agente
            </label>
            <div className="relative">
              <Terminal className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Ej: CyberNinja_15"
                value={alias}
                onChange={(e) => setAlias(e.target.value)}
                maxLength={20}
                className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-600 outline-none transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Código de Aula
            </label>
            <input
              type="text"
              placeholder="Ej: SEC-4A"
              value={classroomCode}
              onChange={(e) => setClassroomCode(e.target.value.toUpperCase())}
              maxLength={12}
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-sm font-mono uppercase tracking-widest text-emerald-400 placeholder:text-slate-600 outline-none transition"
            />
            <p className="text-[11px] text-slate-500 mt-1.5">
              Si estás probando por tu cuenta, usa <span className="text-slate-300 font-mono">DEMO-1</span>.
            </p>
          </div>

          {error && (
            <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-slate-950 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-lg shadow-emerald-500/20 cursor-pointer"
          >
            <span>{existingProfile ? 'Continuar Entrenamiento' : 'Comenzar Misión'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
      <p className="text-[11px] font-mono tracking-wider text-slate-500">
        Desarrollado por <span className="text-emerald-400 font-bold">COBYTE</span>
      </p>

      {/* Enlace discreto para el docente */}
      <div className="pb-2 text-center">
        <Link
          href="/teacher"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 transition py-2 px-3 rounded-lg hover:bg-slate-800/50"
        >
          <GraduationCap className="w-4 h-4" />
          <span>Acceso Panel Docente</span>
        </Link>
      </div>
    </div>
  );
}