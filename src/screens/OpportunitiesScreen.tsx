// src/screens/OpportunitiesScreen.tsx
import React from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    SafeAreaView,
    StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useThemeColors } from "../theme/colors";

type Opportunity = {
    id: string;
    title: string;
    mode: string;
    match: number;
    skills: string[];
};

const DATA: Opportunity[] = [
    {
        id: "1",
        title: "Analista de Dados Júnior",
        mode: "Remoto",
        match: 0,
        skills: ["SQL", "Excel", "Lógica", "Comunicação"],
    },
    {
        id: "2",
        title: "Desenvolvedor(a) Front-end Júnior",
        mode: "Híbrido",
        match: 0,
        skills: ["HTML", "CSS", "JavaScript", "Git"],
    },
    {
        id: "3",
        title: "Product Operations / Suporte a Ferramentas Digitais",
        mode: "Remoto",
        match: 0,
        skills: ["Comunicação", "Ferramentas SaaS", "Atendimento", "Organização"],
    },
];

export function OpportunitiesScreen() {
    const colors = useThemeColors();

    return (
        <SafeAreaView
            style={{ flex: 1, backgroundColor: colors.background }} // MESMO FUNDO DO PROFILE
        >
            <StatusBar barStyle="dark-content" />

            <View
                style={[
                    styles.container,
                    { backgroundColor: colors.background }, // igual ProfileScreen
                ]}
            >
                <Text style={[styles.sectionLabel, { color: colors.accent }]}>
                    SUGESTÕES
                </Text>

                <Text style={[styles.title, { color: colors.text }]}>
                    Oportunidades alinhadas às suas skills
                </Text>

                <Text style={[styles.subtitle, { color: colors.muted }]}>
                    Usamos as habilidades cadastradas na versão web para aproximar
                    você de vagas no futuro do trabalho.
                </Text>

                <FlatList
                    data={DATA}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingBottom: 24 }}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <View
                            style={[
                                styles.card,
                                {
                                    backgroundColor: colors.surface,
                                    borderColor: colors.border,
                                },
                            ]}
                        >
                            {/* Header do card */}
                            <View style={styles.cardHeader}>
                                <View
                                    style={[
                                        styles.iconContainer,
                                        { backgroundColor: colors.accentSoft },
                                    ]}
                                >
                                    <Ionicons
                                        name="briefcase-outline"
                                        size={20}
                                        color={colors.accent}
                                    />
                                </View>

                                <View style={{ flex: 1 }}>
                                    <Text style={[styles.cardTitle, { color: colors.text }]}>
                                        {item.title}
                                    </Text>
                                    <Text style={[styles.cardMode, { color: colors.muted }]}>
                                        {item.mode}
                                    </Text>
                                </View>

                                <Text
                                    style={[styles.matchText, { color: colors.accent }]}
                                >
                                    {item.match}%
                                </Text>
                            </View>

                            {/* Barra de progresso */}
                            <View
                                style={[
                                    styles.progressBar,
                                    { backgroundColor: colors.border },
                                ]}
                            >
                                <View
                                    style={[
                                        styles.progressFill,
                                        {
                                            backgroundColor: colors.accent,
                                            width: `${item.match}%`,
                                        },
                                    ]}
                                />
                            </View>

                            {/* Skills */}
                            <Text
                                style={[styles.skillsLabel, { color: colors.muted }]}
                            >
                                Skills desejadas:
                            </Text>

                            <View style={styles.skillsContainer}>
                                {item.skills.map((skill) => (
                                    <View
                                        key={skill}
                                        style={[
                                            styles.skillChip,
                                            { backgroundColor: colors.accentSoft },
                                        ]}
                                    >
                                        <Text
                                            style={[
                                                styles.skillChipText,
                                                { color: colors.accent },
                                            ]}
                                        >
                                            {skill}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    )}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 22,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: "600",
        textTransform: "uppercase",
        letterSpacing: 1,
    },
    title: {
        marginTop: 4,
        fontSize: 22,
        fontWeight: "700",
    },
    subtitle: {
        marginTop: 6,
        fontSize: 13,
    },
    card: {
        marginTop: 16,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
    },
    cardHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: 999,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 10,
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: "600",
    },
    cardMode: {
        marginTop: 2,
        fontSize: 12,
    },
    matchText: {
        fontSize: 14,
        fontWeight: "700",
    },
    progressBar: {
        height: 8,
        borderRadius: 999,
        overflow: "hidden",
        marginBottom: 10,
    },
    progressFill: {
        height: "100%",
    },
    skillsLabel: {
        fontSize: 12,
        marginBottom: 8,
    },
    skillsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
    },
    skillChip: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        marginRight: 8,
        marginBottom: 8,
    },
    skillChipText: {
        fontSize: 12,
        fontWeight: "500",
    },
});


