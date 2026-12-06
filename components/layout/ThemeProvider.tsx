'use client';

import { useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';

const THEME_CONFIG: Record<string, { primary: string; glow: string; border: string }> = {
    emerald: {
        primary: '#10b981',
        glow: 'rgba(16, 185, 129, 0.16)',
        border: 'rgba(16, 185, 129, 0.38)',
    },
    cyan: {
        primary: '#06b6d4',
        glow: 'rgba(6, 182, 212, 0.18)',
        border: 'rgba(6, 182, 212, 0.38)',
    },
    purple: {
        primary: '#a855f7',
        glow: 'rgba(168, 85, 247, 0.20)',
        border: 'rgba(168, 85, 247, 0.40)',
    },
    amber: {
        primary: '#f59e0b',
        glow: 'rgba(245, 158, 11, 0.18)',
        border: 'rgba(245, 158, 11, 0.38)',
    },
};

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
    const profile = useLiveQuery(() => db.profile.toCollection().first());
    const themeKey = profile?.equippedTheme || 'emerald';

    useEffect(() => {
        const cfg = THEME_CONFIG[themeKey] || THEME_CONFIG.emerald;
        const root = document.documentElement;
        root.style.setProperty('--cyber-primary', cfg.primary);
        root.style.setProperty('--cyber-glow', cfg.glow);
        root.style.setProperty('--cyber-border', cfg.border);
    }, [themeKey]);

    return (
        <div
            style={{
                backgroundColor: '#020617',
                backgroundImage: `
        radial-gradient(circle at top right, var(--cyber-glow, rgba(16,185,129,0.16)), transparent 50%),
        linear-gradient(to right, rgba(30, 41, 59, 0.25) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(30, 41, 59, 0.25) 1px, transparent 1px)
        `,
                backgroundSize: '100% 100%, 32px 32px, 32px 32px',
            }}
            className="min-h-screen flex flex-col flex-1 text-slate-100"
        >
            {children}
        </div>
    );
}