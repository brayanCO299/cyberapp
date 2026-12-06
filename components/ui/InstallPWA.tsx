'use client';

import { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function InstallPWA() {
    const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    const [isIOS, setIsIOS] = useState(false);
    const [isStandalone, setIsStandalone] = useState(false);
    const [dismissed, setDismissed] = useState(false);

    useEffect(() => {
        // 1. Registrar el Service Worker
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker
                .register('/sw.js')
                .catch((err) => console.error('Error registrando SW:', err));
        }

        // 2. Detectar si ya está instalada como app
        const standalone =
            window.matchMedia('(display-mode: standalone)').matches ||
            (window.navigator as unknown as { standalone?: boolean }).standalone === true;
        setIsStandalone(standalone);

        // 3. Detectar iOS (Safari)
        const userAgent = window.navigator.userAgent.toLowerCase();
        const iosDevice = /iphone|ipad|ipod/.test(userAgent);
        setIsIOS(iosDevice);

        // 4. Capturar evento de instalación en Android / Chrome / Edge
        const handleBeforeInstall = (e: Event) => {
            e.preventDefault();
            setDeferredPrompt(e as BeforeInstallPromptEvent);
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstall);
        return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;
        await deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
            setDeferredPrompt(null);
        }
    };

    if (isStandalone || dismissed) return null;
    if (!deferredPrompt && !isIOS) return null;

    return (
        <div className="mx-4 my-3 bg-slate-900 border border-emerald-500/40 rounded-2xl p-3.5 shadow-xl flex items-center justify-between gap-3">
            <div className="space-y-0.5">
                <p className="text-xs font-bold text-white">Instalar CYBERAPP en tu celular</p>
                {deferredPrompt ? (
                    <p className="text-[11px] text-slate-400">
                        Úsala como app nativa y juega sin gastar megas.
                    </p>
                ) : (
                    <p className="text-[11px] text-slate-300 flex items-center gap-1 flex-wrap">
                        Toca <Share className="w-3.5 h-3.5 text-cyan-400 inline" /> y luego{' '}
                        <strong className="text-white">&quot;Agregar a inicio&quot;</strong>.
                    </p>
                )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
                {deferredPrompt && (
                    <button
                        onClick={handleInstallClick}
                        className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-3 py-2 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
                    >
                        <Download className="w-3.5 h-3.5" />
                        <span>Instalar</span>
                    </button>
                )}
                <button
                    onClick={() => setDismissed(true)}
                    className="p-1.5 text-slate-500 hover:text-slate-300 rounded-lg cursor-pointer"
                    aria-label="Cerrar"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}