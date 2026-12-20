export type HighScoreEntry = { name: string; score: number; level: number; created: string };

let locale: string;
let translations = new Map<string, string>();
const memoryStorage = new Map<string, string>();

function readStorage(scope: "sessionStorage" | "localStorage", key: string): string | null {
    try {
        return window[scope].getItem(key);
    } catch (error) {
        console.error(`Cannot read ${scope}:`, error);
        return memoryStorage.get(`${scope}:${key}`) ?? null;
    }
}

function writeStorage(scope: "sessionStorage" | "localStorage", key: string, value: string): void {
    try {
        window[scope].setItem(key, value);
    } catch (error) {
        console.error(`Cannot update ${scope}:`, error);
        memoryStorage.set(`${scope}:${key}`, value);
    }
}

function record(value: unknown): Record<string, unknown> {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
        throw new Error("Invalid API response: expected an object.");
    }
    return value as Record<string, unknown>;
}

function text(value: unknown): string {
    if (typeof value !== "string") throw new Error("Invalid API response: expected a string.");
    return value;
}

function number(value: unknown): number {
    if (typeof value !== "number" || !Number.isFinite(value)) {
        throw new Error("Invalid API response: expected a number.");
    }
    return value;
}

async function fetchJson(url: string, init?: RequestInit): Promise<unknown> {
    const response = await fetch(url, init);
    if (!response.ok) throw new Error(`${url}: ${response.status} ${response.statusText}`);
    return response.json();
}

export const utils = {
    fetchJson,

    get_locale(): string {
        if (!locale) {
            locale = readStorage("sessionStorage", "portal-display-locale") || readStorage("localStorage", "locale") ||
                readStorage("sessionStorage", "locale") || navigator.language;
        }
        return locale;
    },

    async set_locale(): Promise<void> {
        const language = this.get_locale();
        const url = text(await fetchJson(`/api/pwdman/locale/url/${encodeURIComponent(language)}`));
        const entries = record(await fetchJson(new URL(url, window.location.origin).href));
        translations = new Map(Object.entries(entries).map(([key, value]) => [key, text(value)]));
        writeStorage("sessionStorage", "locale", language);
        writeStorage("localStorage", "locale", language);
        document.documentElement.lang = language;
    },

    async fetchHighScores(): Promise<HighScoreEntry[]> {
        const result = await fetchJson("/api/arkanoid/highscore");
        if (!Array.isArray(result)) throw new Error("Invalid high-score response: expected a list.");
        return result.map(value => {
            const entry = record(value);
            return { name: text(entry.name), score: number(entry.score), level: number(entry.level), created: text(entry.created) };
        });
    },

    async fetchHelp(url: string): Promise<string> {
        return text(await fetchJson(url));
    },

    is_mobile(): boolean {
        return window.matchMedia("(max-width: 480px)").matches;
    },

    is_debug(): boolean {
        return new URLSearchParams(window.location.search).has("debug");
    },

    shuffle_array<T>(array: T[]): void {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    },

    format_date_string(date: string): string {
        return new Date(date).toLocaleString(this.get_locale());
    },
};

export function _T(key: string, ...args: (string | number)[]): string {
    const parts = key.split(":");
    const values = parts.length > 1 ? parts.slice(1).map(value => value.replaceAll("\\\\", "\\").replaceAll("\\;", ":")) : args;
    const template = translations.get(parts[0]) ?? parts[0];
    return template.replace(/\{(\d+)\}/g, (placeholder: string, index: string) => {
        const value = values[Number(index)];
        return value === undefined ? placeholder : String(value);
    });
}
