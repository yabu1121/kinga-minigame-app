// 遊べるバージョン。年で呼び、ランキングもこの単位で分ける
export const GAME_VERSIONS = [2026] as const;

export type GameVersion = (typeof GAME_VERSIONS)[number];

export const CURRENT_VERSION: GameVersion = 2026;
