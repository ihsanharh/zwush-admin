const THEME_STORAGE_KEY = "zwush_admin_theme";

const THEME_META_COLORS = {
    dark: "#050D1E",
    light: "#F4F7FC",
};

/**
 * Resolves the persisted theme or defaults to dark mode for Zwush Vault.
 */
export function getTheme() {
    if (typeof window === "undefined") return "dark";
    try {
        const stored = window.localStorage?.getItem(THEME_STORAGE_KEY);
        if (stored === "light" || stored === "dark") {
            return stored;
        }
    } catch {
        // Ignore storage restrictions
    }
    return "dark";
}

/**
 * Applies the selected theme to the root document element and updates PWA theme-color.
 */
export function applyTheme(theme) {
    const resolved = theme === "light" ? "light" : "dark";
    if (typeof document !== "undefined") {
        const root = document.documentElement;
        root.setAttribute("data-theme", resolved);
        root.style.colorScheme = resolved;
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
            meta.setAttribute("content", THEME_META_COLORS[resolved]);
        }
    }
    return resolved;
}

/**
 * Persists and applies a theme ("dark" | "light").
 */
export function setTheme(theme) {
    const resolved = applyTheme(theme);
    if (typeof window !== "undefined") {
        try {
            window.localStorage?.setItem(THEME_STORAGE_KEY, resolved);
        } catch {
            // Ignore storage restrictions
        }
    }
    return resolved;
}

/**
 * Initializes the theme on boot before rendering the shell.
 */
export function initTheme() {
    return applyTheme(getTheme());
}

/**
 * Toggles between dark and light Zwush Vault themes.
 */
export function toggleTheme() {
    const next = getTheme() === "light" ? "dark" : "light";
    return setTheme(next);
}
