// app/jornada.tsx
import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ScreenLayout } from "../components/Layout";
import { Card } from "../src/components/Card";
import { ProgressBar } from "../src/components/ProgressBar";
import { Section } from "../src/components/Section";
import { mockDashboard } from "../src/data/mockDashboard";
import { colors, spacing } from "../src/theme/tokens";

export default function HomeScreen() {
  const { user, summary, activeTrack } = mockDashboard;

  return (
    <ScreenLayout>
      {/* HEADER + RESUMO */}
      <Section
        kicker="Área do candidato"
        title="Minha jornada de validação"
        subtitle={
          user?.name
            ? `Bem-vindo(a), ${user.name}. Aqui você acompanha suas trilhas, desafios e feedbacks.`
            : "Acompanhe suas trilhas, desafios em andamento e feedbacks recebidos."
        }
      >
        <View style={styles.summaryRow}>
          <Card soft style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Trilhas ativas</Text>
            <Text style={styles.summaryValue}>{summary.activeTracks}</Text>
            <Text style={styles.summaryHelp}>
              Você tem {summary.activeTracks} trilha em andamento.
            </Text>
          </Card>
          <Card soft style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Desafios pendentes</Text>
            <Text style={styles.summaryValue}>{summary.pendingChallenges}</Text>
            <Text style={styles.summaryHelp}>
              Existem desafios aguardando a sua entrega.
            </Text>
          </Card>
          <Card soft style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Feedbacks recentes</Text>
            <Text style={styles.summaryValue}>{summary.recentFeedbacks}</Text>
            <Text style={styles.summaryHelp}>
              Veja o que mentores e empresas comentaram.
            </Text>
          </Card>
        </View>
      </Section>

      {/* TRILHA ATUAL */}
      <Section
        title="Sua trilha atual"
        subtitle="Continue sua jornada resolvendo o próximo micro-desafio."
      >
        <Card soft>
          <Text style={styles.trackTitle}>{activeTrack.name}</Text>
          <Text style={styles.trackSubtitle}>{activeTrack.levelLabel}</Text>

          <View style={{ marginTop: spacing.sm }}>
            <ProgressBar value={activeTrack.progress} />
          </View>

          <Text style={styles.nextLabel}>
            Próximo desafio:{" "}
            <Text style={styles.nextStrong}>
              {activeTrack.nextChallenge.title}
            </Text>
          </Text>

          <Link href={`/trilhas/${activeTrack.id}`} asChild>
            <Pressable style={styles.primaryBtn}>
              <Text style={styles.primaryBtnText}>Continuar trilha</Text>
            </Pressable>
          </Link>
        </Card>
      </Section>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  summaryRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  summaryCard: {
    flex: 1,
    minWidth: 120,
  },
  summaryLabel: {
    fontSize: 12,
    color: colors.textSubtle,
    marginBottom: 2,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.primary,
  },
  summaryHelp: {
    fontSize: 12,
    color: colors.textSoft,
    marginTop: 2,
  },
  trackTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.textStrong,
  },
  trackSubtitle: {
    fontSize: 12,
    color: colors.textSoft,
    marginTop: 2,
  },
  nextLabel: {
    marginTop: spacing.sm,
    fontSize: 13,
    color: colors.textSoft,
  },
  nextStrong: {
    color: colors.textStrong,
    fontWeight: "600",
  },
  primaryBtn: {
    marginTop: spacing.md,
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: colors.primary,
    alignItems: "center",
  },
  primaryBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
});
