import React, { useEffect, useState, useRef } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { API_BASE_URL } from "../config";
import { useThemeColors } from "../theme/colors";

type Skill = {
    id: string;
    skill: { name: string };
    level: string;
};

export function ProfileScreen() {
    const [skills, setSkills] = useState<Skill[]>([]);
    const [progress, setProgress] = useState(0);

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const colors = useThemeColors();

    // Fetch inicial
    useEffect(() => {
        (async () => {
            try {
                const skillsRes = await fetch(`${API_BASE_URL}/api/skills`);
                if (skillsRes.ok) {
                    setSkills(await skillsRes.json());
                }

                const pathsRes = await fetch(`${API_BASE_URL}/api/learning-paths`);
                if (pathsRes.ok) {
                    const data = await pathsRes.json();
                    const all = data.flatMap((p: any) => p.tasks);
                    const done = all.filter((t: any) => t.status === "done").length;
                    const total = all.length || 1;
                    setProgress(Math.round((done / total) * 100));
                }
            } catch (err) {
                console.log("Erro:", err);
            }

            // Fade in
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 400,
                useNativeDriver: true,
            }).start();
        })();
    }, [fadeAnim]);

    return (
        <Animated.View
            style={[
                styles.container,
                {
                    backgroundColor: colors.background,
                    opacity: fadeAnim,
                    transform: [
                        {
                            translateY: fadeAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [12, 0],
                            }),
                        },
                    ],
                },
            ]}
        >
            {/* Avatar */}
            <View
                style={[
                    styles.avatar,
                    { backgroundColor: colors.accentSoft },
                ]}
            >
                <Ionicons name="person-outline" size={50} color={colors.accent} />
            </View>

            {/* Nome / subtítulo */}
            <Text style={[styles.name, { color: colors.text }]}>Ana</Text>
            <Text style={[styles.role, { color: colors.muted }]}>
                Transição para área de dados
            </Text>

            {/* Card de Progresso */}
            <View
                style={[
                    styles.card,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                ]}
            >
                <Text style={[styles.cardLabel, { color: colors.muted }]}>
                    Progresso geral
                </Text>

                <Text style={[styles.progressValue, { color: colors.accent }]}>
                    {progress}%
                </Text>

                <View
                    style={[styles.progressBar, { backgroundColor: colors.border }]}
                >
                    <View
                        style={[
                            styles.progressFill,
                            { backgroundColor: colors.accent, width: `${progress}%` },
                        ]}
                    />
                </View>
            </View>

            {/* Lista de Skills */}
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Skills
            </Text>

            <FlatList
                style={{ marginTop: 12 }}
                data={skills}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View
                        style={[
                            styles.skillCard,
                            { backgroundColor: colors.surface, borderColor: colors.border },
                        ]}
                    >
                        <Text style={[styles.skillName, { color: colors.text }]}>
                            {item.skill.name}
                        </Text>
                        <Text style={[styles.skillLevel, { color: colors.muted }]}>
                            {item.level}
                        </Text>
                    </View>
                )}
            />
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 22,
    },
    avatar: {
        alignSelf: "center",
        padding: 20,
        borderRadius: 999,
        marginBottom: 14,
    },
    name: {
        fontSize: 22,
        fontWeight: "700",
        textAlign: "center",
    },
    role: {
        fontSize: 13,
        textAlign: "center",
    },
    card: {
        marginTop: 24,
        padding: 14,
        borderRadius: 16,
        borderWidth: 1,
    },
    cardLabel: {
        fontSize: 12,
        textTransform: "uppercase",
        letterSpacing: 1,
    },
    progressValue: {
        marginTop: 4,
        fontSize: 26,
        fontWeight: "700",
    },
    progressBar: {
        marginTop: 10,
        height: 8,
        borderRadius: 999,
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
    },
    sectionTitle: {
        marginTop: 32,
        fontSize: 18,
        fontWeight: "600",
    },
    skillCard: {
        padding: 12,
        borderRadius: 14,
        borderWidth: 1,
        marginBottom: 10,
    },
    skillName: {
        fontSize: 14,
        fontWeight: "600",
    },
    skillLevel: {
        marginTop: 4,
        fontSize: 12,
    },
});

