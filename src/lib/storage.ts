const STORAGE_KEY = "varanam_veliyaedu_progress";

export interface UserProgress {
    colorMatchHighScore: number;
    colorsLearned: string[]; // IDs of colors learned (future)
    unlockedTemplates: string[]; // IDs of unlocked templates (future)
}

const defaultProgress: UserProgress = {
    colorMatchHighScore: 0,
    colorsLearned: [],
    unlockedTemplates: ["elephant"],
};

export const getProgress = (): UserProgress => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            return { ...defaultProgress, ...JSON.parse(stored) };
        }
    } catch (e) {
        console.error("Failed to load progress", e);
    }
    return defaultProgress;
};

export const saveProgress = (progress: Partial<UserProgress>) => {
    try {
        const current = getProgress();
        const updated = { ...current, ...progress };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
        console.error("Failed to save progress", e);
    }
};

export const updateHighScore = (score: number) => {
    const current = getProgress();
    if (score > current.colorMatchHighScore) {
        saveProgress({ colorMatchHighScore: score });
        return true; // New high score!
    }
    return false;
};
