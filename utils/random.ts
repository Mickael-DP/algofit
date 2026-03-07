// utils/random.ts
// Utilitaires de randomisation pour la génération de programmes

/**
 * Mélange un tableau (algorithme Fisher-Yates) et retourne une copie mélangée.
 */
export function shuffle<T>(array: T[]): T[] {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

/**
 * Pioche `n` éléments distincts et aléatoires dans un tableau.
 * Si le tableau a moins de `n` éléments, retourne tout le tableau mélangé.
 */
export function pickRandom<T>(array: T[], n: number): T[] {
    return shuffle(array).slice(0, n);
}

/**
 * Pioche exactement 1 élément aléatoire dans un tableau.
 */
export function pickOne<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
}
