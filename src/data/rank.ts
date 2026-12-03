import type { Localized } from '../i18n';

/**
 * Education read as a ranked ladder. Ten stages, one per rank. Each game
 * maps its own tier names onto the same ten stages, so the switch only
 * changes names and colours, never the ladder itself.
 *
 * Badges are drawn by RankBadge.astro (own artwork, not the games' icons).
 */
export interface RankStage {
    id: string;
    title: Localized;
    /** Optional detail shown under the title. */
    detail?: Localized;
    /**
     * Links the stage to an entry in education.ts: achieved once that entry
     * has ended, in progress while it runs. Stages without a link are
     * either always achieved (`done: true`) or still ahead.
     */
    educationId?: string;
    done?: boolean;
}

export const rankStages: RankStage[] = [
    { id: 'pre', title: { de: 'Vor Schulzeit', en: 'Before school' }, done: true },
    {
        id: 'school',
        title: { de: 'Obligatorische Schulzeit', en: 'Compulsory school' },
        detail: { de: '1. Kindergarten bis 3. OS', en: 'Kindergarten to lower secondary' },
        done: true,
    },
    { id: 'efz', title: { de: 'EFZ', en: 'EFZ' }, detail: { de: 'Informatiker EFZ', en: 'Federal VET Diploma in ICT' }, educationId: 'bfo' },
    { id: 'bm', title: { de: 'BM', en: 'BM' }, detail: { de: 'Berufsmaturität', en: 'Vocational baccalaureate' }, educationId: 'akad' },
    { id: 'bachelor', title: { de: 'Bachelor', en: 'Bachelor' } },
    { id: 'master', title: { de: 'Master', en: 'Master' } },
    { id: 'ra', title: { de: 'Research Assistant', en: 'Research Assistant' } },
    { id: 'asst', title: { de: 'Assistant Professor', en: 'Assistant Professor' } },
    { id: 'assoc', title: { de: 'Associate Professor', en: 'Associate Professor' } },
    { id: 'prof', title: { de: 'Professor', en: 'Professor' } },
];

export type BadgeShape = 'blade' | 'hex' | 'crest';

export interface RankTier {
    name: string;
    /** Light and dark stop of the badge gradient. */
    color: [string, string];
}

export interface RankGame {
    id: string;
    name: string;
    short: string;
    shape: BadgeShape;
    /** Account level needed before ranked unlocks. */
    unlockLevel: number;
    /** Exactly one tier per stage, lowest first. */
    tiers: RankTier[];
}

const c = {
    unranked: ['#c9ccd6', '#8d92a6'],
    iron: ['#9a9ea6', '#4f535c'],
    copper: ['#e09a6a', '#8a4422'],
    bronze: ['#d9a066', '#7c4d22'],
    silver: ['#eef1f5', '#8d97a6'],
    gold: ['#f8dc7a', '#b7861d'],
    platinum: ['#8fe3df', '#2c8f9a'],
    emerald: ['#7fe6a6', '#178a4f'],
    diamondViolet: ['#e2b8ff', '#8a4fd1'],
    diamondBlue: ['#b9ccff', '#4b62d6'],
    ascendant: ['#9cf0b8', '#1f8f55'],
    immortal: ['#ff9aa8', '#a3203c'],
    radiant: ['#fff6c9', '#e4b64a'],
    champion: ['#ff9ed8', '#a5237a'],
    championTop: ['#ffe3a1', '#c2306f'],
    master: ['#e0a8ff', '#7b2fbf'],
    challenger: ['#c6f1ff', '#d1a23b'],
} satisfies Record<string, [string, string]>;

export const rankGames: RankGame[] = [
    {
        id: 'valorant',
        name: 'Valorant',
        short: 'Valorant',
        shape: 'blade',
        unlockLevel: 20,
        tiers: [
            { name: 'Unranked', color: c.unranked },
            { name: 'Iron', color: c.iron },
            { name: 'Bronze', color: c.bronze },
            { name: 'Silver', color: c.silver },
            { name: 'Gold', color: c.gold },
            { name: 'Platinum', color: c.platinum },
            { name: 'Diamond', color: c.diamondViolet },
            { name: 'Ascendant', color: c.ascendant },
            { name: 'Immortal', color: c.immortal },
            { name: 'Radiant', color: c.radiant },
        ],
    },
    {
        id: 'r6',
        name: 'Rainbow Six Siege',
        short: 'R6 Siege',
        shape: 'hex',
        unlockLevel: 50,
        tiers: [
            { name: 'Unranked', color: c.unranked },
            { name: 'Copper', color: c.copper },
            { name: 'Bronze', color: c.bronze },
            { name: 'Silver', color: c.silver },
            { name: 'Gold', color: c.gold },
            { name: 'Platinum', color: c.platinum },
            { name: 'Emerald', color: c.emerald },
            { name: 'Diamond', color: c.diamondViolet },
            { name: 'Champion', color: c.champion },
            { name: 'Champion #1', color: c.championTop },
        ],
    },
    {
        id: 'lol',
        name: 'League of Legends',
        short: 'LoL',
        shape: 'crest',
        unlockLevel: 30,
        tiers: [
            { name: 'Unranked', color: c.unranked },
            { name: 'Iron', color: c.iron },
            { name: 'Bronze', color: c.bronze },
            { name: 'Silver', color: c.silver },
            { name: 'Gold', color: c.gold },
            { name: 'Platinum', color: c.platinum },
            { name: 'Emerald', color: c.emerald },
            { name: 'Diamond', color: c.diamondBlue },
            { name: 'Master', color: c.master },
            { name: 'Challenger', color: c.challenger },
        ],
    },
];

export const defaultGame = rankGames[0].id;
