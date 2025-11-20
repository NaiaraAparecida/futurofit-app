// src/theme.ts
export type AppTheme = {
    colors: {
        bg: string;
        surface: string;
        border: string;
        text: string;
        textMuted: string;
        accent: string;
        accentSoft: string;
    };
    radius: {
        lg: number;
        md: number;
    };
};

export const lightTheme: AppTheme = {
    colors: {
        bg: "#f9fafb",
        surface: "#ffffff",
        border: "#e5e7eb",
        text: "#020617",
        textMuted: "#4b5563",
        accent: "#16a34a",
        accentSoft: "rgba(22,163,74,0.08)",
    },
    radius: {
        lg: 16,
        md: 12,
    },
};

export const darkTheme: AppTheme = {
    colors: {
        bg: "#020617",
        surface: "#030712",
        border: "#1f2937",
        text: "#f9fafb",
        textMuted: "#9ca3af",
        accent: "#22c55e",
        accentSoft: "rgba(34,197,94,0.12)",
    },
    radius: {
        lg: 16,
        md: 12,
    },
};
