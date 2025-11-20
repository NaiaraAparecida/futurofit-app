import React, { useEffect, useState, useRef } from "react";
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    ActivityIndicator,
    Animated,
    useColorScheme,
} from "react-native";
import { fetchLearningPaths } from "../services/api";
import { Ionicons } from "@expo/vector-icons";

type Task = {
    id: string;
    title: string;
    status: string;
    pathTitle: string;
};

export function TodayScreen() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);

    const fadeAnim = useRef(new Animated.Value(0)).current;

    // Tema automático
    const scheme = useColorScheme();
    const dark = scheme === "dark";

    const colors = {
        background: dark ? "#020617" : "#f8fafc",
        surface: dark ? "#030712" : "#ffffff",
        border: dark ? "#1f2937" : "#e2e8f0",
        text: dark ? "#f9fafb" : "#1e293b",
        muted: dark ? "#94a3b8" : "#475569",
        accent: "#22c55e",
    };

    useEffect(() => {
        (async () => {
            const data = await fetchLearningPaths();

            const allTasks: Task[] = data.flatMap((p: any) =>
                p.tasks.map((t: any) => ({
                    id: t.id,
                    title: t.title,
                    status: t.status,
                    pathTitle: p.title,
                }))
            );

            const pending = allTasks.filter((t) => t.status !== "done");
            setTasks(pending);
            setLoading(false);
        })();
    }, []);

    // animação
    useEffect(() => {
        if (!loading) {
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 400,
                useNativeDriver: true,
            }).start();
        }
    }, [fadeAnim, loading]);

    if (loading) {
        return (
            <View style={[styles.center, { backgroundColor: colors.background }]}>
                <ActivityIndicator size="large" color={colors.accent} />
                <Text style={[styles.loadingText, { color: colors.muted }]}>
                    Carregando suas tarefas...
                </Text>
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <Text style={[styles.title, { color: colors.text }]}>Foco do dia</Text>
            <Text style={[styles.subtitle, { color: colors.muted }]}>
                Conclua ao menos 3 tarefas para continuar sua jornada.
            </Text>

            <Animated.View
                style={{
                    flex: 1,
                    opacity: fadeAnim,
                    transform: [
                        {
                            translateY: fadeAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [12, 0],
                            }),
                        },
                    ],
                }}
            >
                <FlatList
                    data={tasks}
                    contentContainerStyle={{ paddingTop: 16 }}
                    keyExtractor={(item) => item.id}
                    ListEmptyComponent={
                        <Text style={[styles.empty, { color: colors.muted }]}>
                            Você está em dia! 🎉
                        </Text>
                    }
                    renderItem={({ item }) => (
                        <View
                            style={[
                                styles.card,
                                {
                                    backgroundColor: colors.surface,
                                    borderColor: colors.border,
                                },
                            ]}
                            accessibilityRole="button"
                            accessibilityLabel={`Tarefa: ${item.title}, da trilha ${item.pathTitle}`}
                        >
                            <View style={styles.row}>
                                <Ionicons
                                    name="ellipse-outline"
                                    size={18}
                                    color={colors.accent}
                                    style={{ marginRight: 8 }}
                                />
                                <View style={{ flex: 1 }}>
                                    <Text style={[styles.taskTitle, { color: colors.text }]}>
                                        {item.title}
                                    </Text>
                                    <Text style={[styles.taskPath, { color: colors.muted }]}>
                                        {item.pathTitle}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    )}
                />
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    loadingText: {
        marginTop: 12,
        fontSize: 14,
    },
    container: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: "700",
    },
    subtitle: {
        marginTop: 6,
        fontSize: 14,
    },
    empty: {
        marginTop: 20,
        fontSize: 14,
        textAlign: "center",
    },
    card: {
        padding: 14,
        borderRadius: 14,
        borderWidth: 1,
        marginBottom: 12,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
    },
    taskTitle: {
        fontSize: 15,
        fontWeight: "600",
    },
    taskPath: {
        marginTop: 4,
        fontSize: 12,
    },
});

