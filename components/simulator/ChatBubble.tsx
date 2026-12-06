import { Scenario } from '@/data/scenarios';
import { ExternalLink, UserCircle2, ShieldQuestion } from 'lucide-react';

interface ChatBubbleProps {
    scenario: Scenario;
}

export default function ChatBubble({ scenario }: ChatBubbleProps) {
    const platformColors: Record<Scenario['platform'], string> = {
        WhatsApp: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
        Instagram: 'bg-pink-500/15 text-pink-400 border-pink-500/30',
        SMS: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
        'Juego Online': 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    };

    return (
        <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            {/* Cabecera estilo app de mensajería */}
            <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                        <UserCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-white">{scenario.sender}</p>
                        <p className="text-[11px] text-slate-400">{scenario.senderDetail}</p>
                    </div>
                </div>
                <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${platformColors[scenario.platform]
                        }`}
                >
                    {scenario.platform}
                </span>
            </div>

            {/* Cuerpo del mensaje */}
            <div className="p-4 space-y-3 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]">
                <div className="bg-slate-800/95 border border-slate-700/80 rounded-2xl rounded-tl-sm p-3.5 text-sm text-slate-100 leading-relaxed shadow">
                    <p>{scenario.message}</p>

                    {scenario.linkPreview && (
                        <div className="mt-3 p-2.5 rounded-xl bg-slate-950/90 border border-slate-700 flex items-center justify-between gap-2">
                            <div className="truncate">
                                <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                                    Vista previa del enlace
                                </p>
                                <p className="text-xs font-mono text-cyan-400 truncate">
                                    {scenario.linkPreview}
                                </p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-slate-500 shrink-0" />
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-end gap-1 text-[10px] text-slate-500">
                    <ShieldQuestion className="w-3.5 h-3.5" />
                    <span>Analiza el remitente, el tono y los enlaces</span>
                </div>
            </div>
        </div>
    );
}