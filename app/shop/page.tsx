'use client';

import { useLiveQuery } from 'dexie-react-hooks';
import { db, StudentProfile } from '@/lib/db';
import { sound } from '@/lib/sound';
import Navbar from '@/components/ui/Navbar';
import { Store, Zap, Check, Heart, Sparkles, Palette } from 'lucide-react';

interface ShopAvatar {
    id: string;
    emoji: string;
    name: string;
    cost: number;
}

interface ShopTheme {
    id: string;
    key: StudentProfile['equippedTheme'];
    name: string;
    swatch: string;
    cost: number;
}

const AVATARS: ShopAvatar[] = [
    { id: 'avatar-shield', emoji: '🛡️', name: 'Escudo Base', cost: 0 },
    { id: 'avatar-ninja', emoji: '🥷', name: 'Ciber Ninja', cost: 80 },
    { id: 'avatar-robot', emoji: '🤖', name: 'Bot Centinela', cost: 120 },
    { id: 'avatar-alien', emoji: '👾', name: 'Cazador de Bugs', cost: 180 },
    { id: 'avatar-fox', emoji: '🦊', name: 'Zorro Ártico', cost: 250 },
    { id: 'avatar-crown', emoji: '👑', name: 'Leyenda Cyber', cost: 400 },
];

const THEMES: ShopTheme[] = [
    { id: 'theme-emerald', key: 'emerald', name: 'Verde Matrix', swatch: 'bg-emerald-500', cost: 0 },
    { id: 'theme-cyan', key: 'cyan', name: 'Cian Cyberpunk', swatch: 'bg-cyan-500', cost: 100 },
    { id: 'theme-purple', key: 'purple', name: 'Púrpura Synthwave', swatch: 'bg-purple-500', cost: 150 },
    { id: 'theme-amber', key: 'amber', name: 'Ámbar Alerta', swatch: 'bg-amber-500', cost: 200 },
];

export default function AgentShopPage() {
    const profile = useLiveQuery(() => db.profile.toCollection().first());

    if (!profile) return null;

    const unlocked = profile.unlockedItems || ['avatar-shield', 'theme-emerald'];

    const handleAvatarAction = async (item: ShopAvatar) => {
        if (!profile.id) return;

        const isUnlocked = unlocked.includes(item.id);
        if (isUnlocked) {
            sound.playClick();
            await db.profile.update(profile.id, { equippedAvatar: item.emoji });
            return;
        }

        if (profile.xp >= item.cost) {
            sound.playBuy();
            await db.profile.update(profile.id, {
                xp: profile.xp - item.cost,
                unlockedItems: [...unlocked, item.id],
                equippedAvatar: item.emoji,
            });
        }
    };

    const handleThemeAction = async (theme: ShopTheme) => {
        if (!profile.id) return;

        const isUnlocked = unlocked.includes(theme.id);
        if (isUnlocked) {
            sound.playClick();
            await db.profile.update(profile.id, { equippedTheme: theme.key });
            return;
        }

        if (profile.xp >= theme.cost) {
            sound.playBuy();
            await db.profile.update(profile.id, {
                xp: profile.xp - theme.cost,
                unlockedItems: [...unlocked, theme.id],
                equippedTheme: theme.key,
            });
        }
    };

    const handleBuyShield = async () => {
        if (!profile.id || (profile.shields ?? 3) >= 3 || profile.xp < 50) return;
        sound.playBuy();
        await db.profile.update(profile.id, {
            xp: profile.xp - 50,
            shields: (profile.shields ?? 3) + 1,
        });
    };

    return (
        <div className="flex-1 flex flex-col">
            <Navbar showBack backHref="/play" title="Tienda de Agente" />

            <div className="p-5 md:p-8 space-y-6 flex-1">
                {/* Banner saldo */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
                            <Store className="w-5 h-5 text-cyan-400" />
                        </div>
                        <div>
                            <h2 className="text-sm font-bold text-white">Canjea tus Puntos XP</h2>
                            <p className="text-xs text-slate-400">
                                Personaliza tu interfaz y avatar sin dinero real.
                            </p>
                        </div>
                    </div>

                    <div className="bg-cyan-500/15 border border-cyan-500/30 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                        <Zap className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                        <span className="text-sm font-extrabold text-cyan-300">{profile.xp} XP</span>
                    </div>
                </div>

                {/* Recarga de Escudo */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center shrink-0">
                            <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-white">+1 Escudo de Seguridad</h3>
                            <p className="text-xs text-slate-400">
                                Tienes {profile.shields ?? 3} de 3 escudos disponibles.
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={handleBuyShield}
                        disabled={(profile.shields ?? 3) >= 3 || profile.xp < 50}
                        className="bg-rose-500 hover:bg-rose-400 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl transition cursor-pointer shrink-0"
                    >
                        {(profile.shields ?? 3) >= 3 ? 'Lleno' : '50 XP'}
                    </button>
                </div>

                {/* Temas de Interfaz */}
                <div className="space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <Palette className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Temas de Interfaz</span>
                    </h3>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {THEMES.map((th) => {
                            const isUnlocked = unlocked.includes(th.id);
                            const isEquipped = (profile.equippedTheme || 'emerald') === th.key;
                            const canAfford = profile.xp >= th.cost;

                            return (
                                <div
                                    key={th.id}
                                    className={`p-3.5 rounded-2xl border text-center space-y-2.5 transition ${isEquipped
                                            ? 'bg-slate-800/90 border-white/40'
                                            : 'bg-slate-900 border-slate-800'
                                        }`}
                                >
                                    <div className={`w-10 h-10 mx-auto rounded-full ${th.swatch} shadow-lg`} />
                                    <div>
                                        <p className="text-xs font-bold text-white">{th.name}</p>
                                        <p className="text-[11px] font-mono text-slate-400">
                                            {isUnlocked ? 'Desbloqueado' : `${th.cost} XP`}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => handleThemeAction(th)}
                                        disabled={!isUnlocked && !canAfford}
                                        className={`w-full py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1 ${isEquipped
                                                ? 'bg-white/15 text-white border border-white/30'
                                                : isUnlocked
                                                    ? 'bg-slate-800 hover:bg-slate-700 text-white'
                                                    : canAfford
                                                        ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                                                        : 'bg-slate-950 text-slate-600 cursor-not-allowed'
                                            }`}
                                    >
                                        {isEquipped ? (
                                            <>
                                                <Check className="w-3.5 h-3.5" />
                                                <span>Activo</span>
                                            </>
                                        ) : isUnlocked ? (
                                            <span>Aplicar</span>
                                        ) : (
                                            <span>Canjear</span>
                                        )}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Catálogo de Avatares */}
                <div className="space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span>Avatares Exclusivos</span>
                    </h3>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {AVATARS.map((av) => {
                            const isUnlocked = unlocked.includes(av.id);
                            const isEquipped = profile.equippedAvatar === av.emoji;
                            const canAfford = profile.xp >= av.cost;

                            return (
                                <div
                                    key={av.id}
                                    className={`p-4 rounded-2xl border text-center space-y-2.5 transition ${isEquipped
                                            ? 'bg-emerald-950/30 border-emerald-500/50'
                                            : 'bg-slate-900 border-slate-800'
                                        }`}
                                >
                                    <div className="text-4xl py-1">{av.emoji}</div>
                                    <div>
                                        <p className="text-xs font-bold text-white">{av.name}</p>
                                        <p className="text-[11px] font-mono text-slate-400">
                                            {isUnlocked ? 'Desbloqueado' : `${av.cost} XP`}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => handleAvatarAction(av)}
                                        disabled={!isUnlocked && !canAfford}
                                        className={`w-full py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1 ${isEquipped
                                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                                : isUnlocked
                                                    ? 'bg-slate-800 hover:bg-slate-700 text-white'
                                                    : canAfford
                                                        ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                                                        : 'bg-slate-950 text-slate-600 cursor-not-allowed'
                                            }`}
                                    >
                                        {isEquipped ? (
                                            <>
                                                <Check className="w-3.5 h-3.5" />
                                                <span>Equipado</span>
                                            </>
                                        ) : isUnlocked ? (
                                            <span>Equipar</span>
                                        ) : (
                                            <span>Canjear</span>
                                        )}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}