// app/(tabs)/index.tsx
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  useColorScheme,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { fetchLearningPaths } from "../../src/services/api";

// Tipos simples (pode ajustar se seu backend tiver mais campos)
type Task = {
  id: string;
  title: string;
  status: string;
};

type LearningPath = {
  id: string;
  title: string;
  description: string;
  level: "beginner" | "intermediate" | "advanced" | string;
  tasks: Task[];
};

// Paletas de cor para dark / light mode
const darkPalette = {
  background: "#020617",
  surface: "#030712",
  border: "#1f2937",
  text: "#f9fafb",
  textMuted: "#9ca3af",
  accent: "#22c55e",
};

const lightPalette = {
  background: "#f9fafb",
  surface: "#ffffff",
  border: "#e5e7eb",
  text: "#020617",
  textMuted: "#4b5563",
  accent: "#16a34a",
};

// Ícone por nível de trilha (bem simples)
type IoniconName = keyof typeof Ionicons.glyphMap;

function getIconForPath(path: LearningPath): IoniconName {
  const title = path.title.toLowerCase();
  if (title.includes("dados")) return "bar-chart-outline";
  if (title.includes("front") || title.includes("web")) return "code-slash-outline";
  if (title.includes("habilidade") || title.includes("soft")) return "chatbubbles-outline";

  // fallback por nível
  switch (path.level) {
    case "beginner":
      return "trending-up-outline";
    case "intermediate":
      return "pulse-outline";
    case "advanced":
      return "rocket-outline";
    default:
      return "briefcase-outline";
  }
}

export default function JourneyScreen() {
  const [paths, setPaths] = useState<LearningPath[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const scheme = useColorScheme();
  const colors = scheme === "light" ? lightPalette : darkPalette;

  async function load() {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchLearningPaths();
      setPaths(data);
    } catch {
      setError("Não foi possível carregar suas trilhas.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  // Animação de fade + slide quando terminar de carregar
  useEffect(() => {
    if (!loading) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  }, [loading, fadeAnim]);

  const allTasks = paths.flatMap((p) => p.tasks);
  const done = allTasks.filter((t) => t.status === "done").length;
  const total = allTasks.length || 1;
  const overallProgress = Math.round((done / total) * 100);

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={[styles.loadingText, { color: colors.textMuted }]}>
          Carregando suas trilhas...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.title, { color: colors.text }]}>Ops...</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>{error}</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted, marginTop: 8 }]}>
          Verifique sua conexão e tente novamente.
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Cabeçalho */}
      <Text style={[styles.sectionLabel, { color: colors.accent }]}>
        Jornada
      </Text>
      <Text style={[styles.title, { color: colors.text }]}>Suas trilhas</Text>
      <Text style={[styles.subtitle, { color: colors.textMuted }]}>
        Foque em habilidades digitais e comportamentais essenciais para o futuro do trabalho.
      </Text>

      {/* Resumo de progresso */}
      <View
        style={[
          styles.summaryCard,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
        accessible
        accessibilityRole="summary"
        accessibilityLabel={`Você concluiu ${overallProgress}% das suas tarefas`}
      >
        <Text style={[styles.summaryLabel, { color: colors.textMuted }]}>
          Progresso geral
        </Text>
        <Text style={[styles.summaryValue, { color: colors.accent }]}>
          {overallProgress}%
        </Text>
        <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
          <View
            style={[
              styles.progressFill,
              { backgroundColor: colors.accent, width: `${overallProgress}%` },
            ]}
          />
        </View>
        <Text style={[styles.summaryInfo, { color: colors.textMuted }]}>
          {done} de {total} tarefas concluídas
        </Text>
      </View>

      {/* Lista de trilhas com animação */}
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
          data={paths}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingTop: 16, paddingBottom: 24 }}
          renderItem={({ item }) => {
            const totalTasks = item.tasks.length || 1;
            const doneTasks = item.tasks.filter((t) => t.status === "done").length;
            const progress = Math.round((doneTasks / totalTasks) * 100);
            const iconName = getIconForPath(item);

            return (
              <View
                style={[
                  styles.card,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                ]}
                accessible
                accessibilityRole="summary"
                accessibilityLabel={`Trilha ${item.title} com ${progress}% de progresso`}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.iconWrapper}>
                    <Ionicons name={iconName} size={20} color={colors.accent} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>
                      {item.title}
                    </Text>
                    <Text style={[styles.cardDesc, { color: colors.textMuted }]}>
                      {item.description}
                    </Text>
                  </View>
                  <Text style={[styles.cardProgressText, { color: colors.textMuted }]}>
                    {progress}%
                  </Text>
                </View>

                <View style={[styles.progressBarSmall, { backgroundColor: colors.border }]}>
                  <View
                    style={[
                      styles.progressFillSmall,
                      { backgroundColor: colors.accent, width: `${progress}%` },
                    ]}
                  />
                </View>

                <Text style={[styles.cardTasks, { color: colors.textMuted }]}>
                  {doneTasks} de {totalTasks} tarefas concluídas
                </Text>
              </View>
            );
          }}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
  },
  sectionLabel: {
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 2,
    marginBottom: 4,
    fontWeight: "600",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
  },
  summaryCard: {
    marginTop: 16,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  summaryLabel: {
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: "700",
  },
  summaryInfo: {
    marginTop: 4,
    fontSize: 12,
  },
  progressBar: {
    marginTop: 8,
    height: 8,
    borderRadius: 999,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
  },
  card: {
    marginBottom: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(34,197,94,0.1)",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  cardDesc: {
    marginTop: 4,
    fontSize: 13,
  },
  cardProgressText: {
    fontSize: 12,
    fontWeight: "500",
  },
  progressBarSmall: {
    marginTop: 10,
    height: 6,
    borderRadius: 999,
    overflow: "hidden",
  },
  progressFillSmall: {
    height: "100%",
    borderRadius: 999,
  },
  cardTasks: {
    marginTop: 6,
    fontSize: 12,
  },
});

