import { useColorScheme } from "react-native";

export function useThemeColors() {
    const scheme = useColorScheme();
    const dark = scheme === "dark";

    return {
        background: dark ? "#020617" : "#f9fafb",
        surface: dark ? "#030712" : "#ffffff",
        border: dark ? "#1f2937" : "#e5e7eb",
        text: dark ? "#f9fafb" : "#020617",
        muted: dark ? "#94a3b8" : "#475569",
        accent: "#22c55e",
        accentSoft: dark ? "rgba(34,197,94,0.15)" : "rgba(22,163,74,0.08)",
    };
}
