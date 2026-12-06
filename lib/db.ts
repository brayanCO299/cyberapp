import Dexie, { type EntityTable } from 'dexie';

export interface StudentProfile {
    id?: number;
    alias: string;
    classroomCode: string;
    xp: number;
    streak: number;
    shields: number;
    equippedAvatar: string;
    equippedTheme: 'emerald' | 'cyan' | 'purple' | 'amber';
    unlockedItems: string[];
    completedTheory: string[]; // Nuevo: Temas teóricos completados
    completedScenarios: string[];
    completedChecklist: string[];
    completedWebInspects: string[];
    createdAt: Date;
}

export interface AttemptLog {
    id?: number;
    scenarioId: string;
    isCorrect: boolean;
    category: 'phishing' | 'passwords' | 'privacy' | 'grooming';
    timestamp: Date;
    synced: boolean;
}

const db = new Dexie('CyberAppDB') as Dexie & {
    profile: EntityTable<StudentProfile, 'id'>;
    attempts: EntityTable<AttemptLog, 'id'>;
};

db.version(4).stores({
    profile: '++id, alias, classroomCode',
    attempts: '++id, scenarioId, category, synced'
}).upgrade(tx => {
    return tx.table('profile').toCollection().modify(profile => {
        if (!profile.completedTheory) profile.completedTheory = [];
    });
});

export { db };