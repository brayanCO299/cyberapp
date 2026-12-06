'use client';

class SoundEngine {
    private ctx: AudioContext | null = null;
    private muted: boolean = false;

    constructor() {
        if (typeof window !== 'undefined') {
            this.muted = localStorage.getItem('cyberapp_muted') === 'true';
        }
    }

    private getContext(): AudioContext | null {
        if (typeof window === 'undefined') return null;
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        return this.ctx;
    }

    isMuted(): boolean {
        return this.muted;
    }

    toggleMute(): boolean {
        this.muted = !this.muted;
        if (typeof window !== 'undefined') {
            localStorage.setItem('cyberapp_muted', String(this.muted));
        }
        if (!this.muted) this.playClick();
        return this.muted;
    }

    private playTone(freq: number, type: OscillatorType, duration: number, startTimeOffset = 0, gainVal = 0.12) {
        if (this.muted) return;
        const ctx = this.getContext();
        if (!ctx) return;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const now = ctx.currentTime + startTimeOffset;

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(gainVal, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + duration);
    }

    playClick() {
        this.playTone(620, 'sine', 0.06, 0, 0.08);
    }

    playSuccess() {
        this.playTone(523.25, 'triangle', 0.12, 0, 0.14);    // Do5
        this.playTone(659.25, 'triangle', 0.12, 0.08, 0.14); // Mi5
        this.playTone(783.99, 'triangle', 0.22, 0.16, 0.16); // Sol5
    }

    playError() {
        this.playTone(220, 'sawtooth', 0.18, 0, 0.12);
        this.playTone(165, 'sawtooth', 0.28, 0.12, 0.12);
    }

    playBuy() {
        this.playTone(880, 'sine', 0.09, 0, 0.12);
        this.playTone(1174.66, 'sine', 0.2, 0.07, 0.14);
    }

    playVictory() {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((n, i) => this.playTone(n, 'triangle', 0.22, i * 0.1, 0.15));
    }
}

export const sound = new SoundEngine();