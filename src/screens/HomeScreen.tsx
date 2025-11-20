import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    ActivityIndicator,
    StyleSheet,
} from "react-native";
import { fetchLearningPaths, toggleTask } from "../services/api";

export function HomeScreen() {
    const [paths, setPaths] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    async function load() {
        try {
            setLoading(true);
            const data = await fetchLearningPaths();
            setPaths(data);
        } catch (e) {
            console.warn(e);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        load();
    }, []);

    async function handleToggle(taskId: string) {
        try {
            setUpdatingId(taskId);
            const updated = await toggleTask(taskId);
            setPaths((prev) =>
                prev.map((p) => ({
                    ...p,
                    tasks: p.tasks.map((t: any) => (t.id === taskId ? updated : t)),
                }))
            );
        } finally {
            setUpdatingId(null);
        }
    }

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator />
                <Text style={styles.loadingText}>Carregando trilhas...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text
                accessibilityRole="header"
                style={styles.title}
            >
                Suas trilhas
            </Text>
            <Text style={styles.subtitle}>
                Foque em habilidades digitais e comportamentais essenciais para o futuro do trabalho.
            </Text>

            <FlatList
                data={paths}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingBottom: 32 }}
                renderItem={({ item }) => {
                    const total = item.tasks.length || 1;
                    const done = item.tasks.filter((t: any) => t.status === "done").length;
                    const progress = Math.round((done / total) * 100);

                    return (
                        <View
                            style={styles.card}
                            accessibilityLabel={`Trilha ${item.title} com ${progress}% de progresso`}
                        >
                            <View style={styles.cardHeader}>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.cardTitle}>{item.title}</Text>
                                    <Text style={styles.cardDesc}>{item.description}</Text>
                                </View>
                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>{progress}%</Text>
                                </View>
                            </View>

                            <View style={styles.progressBar}>
                                <View style={[styles.progressFill, { width: `${progress}%` }]} />
                            </View>

                            {item.tasks.map((task: any) => (
                                <View key={task.id} style={styles.taskRow}>
                                    <Text style={styles.taskText}>{task.title}</Text>
                                    <TouchableOpacity
                                        accessible
                                        accessibilityLabel={
                                            task.status === "done"
                                                ? "Marcar como pendente"
                                                : "Marcar como concluída"
                                        }
                                        onPress={() => handleToggle(task.id)}
                                        disabled={updatingId === task.id}
                                        style={[
                                            styles.taskButton,
                                            task.status === "done" && styles.taskButtonDone,
                                        ]}
                                    >
                                        <Text style={styles.taskButtonText}>
                                            {updatingId === task.id
                                                ? "..."
                                                : task.status === "done"
                                                    ? "Concluída"
                                                    : "Pendente"}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            ))}
                        </View>
                    );
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    centered: {
        flex: 1,
        backgroundColor: "#020617",
        alignItems: "center",
        justifyContent: "center",
    },
    loadingText: {
        marginTop: 8,
        color: "#e5e7eb",
    },
    container: {
        flex: 1,
        backgroundColor: "#020617",
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    title: {
        fontSize: 22,
        fontWeight: "600",
        color: "#f9fafb",
    },
    subtitle: {
        marginTop: 4,
        fontSize: 13,
        color: "#9ca3af",
    },
    card: {
        marginTop: 16,
        borderRadius: 16,
        backgroundColor: "#020617",
        borderWidth: 1,
        borderColor: "#1f2937",
        padding: 12,
    },
    cardHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: "600",
        color: "#f9fafb",
    },
    cardDesc: {
        marginTop: 2,
        fontSize: 12,
        color: "#9ca3af",
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 999,
        backgroundColor: "#22c55e33",
    },
    badgeText: {
        fontSize: 11,
        color: "#22c55e",
        fontWeight: "600",
    },
    progressBar: {
        marginTop: 6,
        height: 6,
        borderRadius: 999,
        backgroundColor: "#111827",
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        backgroundColor: "#22c55e",
    },
    taskRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 8,
    },
    taskText: {
        flex: 1,
        fontSize: 13,
        color: "#e5e7eb",
    },
    taskButton: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: "#374151",
    },
    taskButtonDone: {
        backgroundColor: "#16a34a",
        borderColor: "#16a34a",
    },
    taskButtonText: {
        fontSize: 11,
        color: "#f9fafb",
        fontWeight: "500",
    },
});
