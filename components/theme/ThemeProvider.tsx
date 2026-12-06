'use client';

import { useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';

const THEME_PALETTES = {
    emerald: {
        primary: '#10b981',     // emerald-500
        light: '#34d399',       // emerald-400
        soft: 'rgba(16, 185, 129, 0.15)',
        border: 'rgba(16, 185, 129, 0.35)',
    },
    cyan: {
        primary: '#06b6d4',     // cyan-500
        light: '#22d3ee',       // cyan-400
        soft: 'rgba(6, 182, 212, 0.15)',
        border: 'rgba(6, 182, 212, 0.35)',
    },
    purple: {
        primary: '#a855f7',     // purple-500
        light: '#c084fc',       // purple-400
        soft: 'rgba(168, 85, 247, 0.15)',
        border: 'rgba(168, 85, 247, 0.35)',
    },
    amber: {
        primary: '#f59e0b',     // amber-500
        light: '#fbbf24',       // amber-400
        soft: 'rgba(245, 158, 11, 0.15)',
        border: 'rgba(245, 158, 11, 0.35)',
    },
};

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
    const profile = useLiveQuery(() => db.profile.toCollection().first());
    const themeKey = profile?.equippedTheme || 'emerald';

    useEffect(() => {
        const palette = THEME_PALETTES[themeKey] || THEME_PALETTES.emerald;
        const root = document.documentElement;
        root.style.setProperty('--cyber-primary', palette.primary);
        root.style.setProperty('--cyber-light', palette.light);
        root.style.setProperty('--cyber-soft', palette.soft);
        root.style.setProperty('--cyber-border', palette.border);
    }, [themeKey]);

    return <>{children}</>;
}