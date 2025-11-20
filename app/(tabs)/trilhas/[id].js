import { View, Text, StyleSheet, Pressable } from "react-native";
import { useLocalSearchParams, Link } from "expo-router";
import { ScreenLayout } from "../../_components/Layout";
import { Section } from "../../../src/components/Section";
import { Card } from "../../../src/components/Card";
import { ProgressBar } from "../../../src/components/ProgressBar";
import { colors, spacing } from "../../../src/theme/tokens";
import { mockTracks } from "../../../src/data/mockTracks";

export default function TrilhaDetalheScreen() {
  const { id } = useLocalSearchParams();
  const track = mockTracks.find((t) => t.id === id);

  if (!track) {
    return (
      <ScreenLayout>
        <Section title="Trilha não encontrada">
          <Text>Não encontramos essa trilha.</Text>
          <Link href="/trilhas" asChild>
            <Pressable style={styles.btn}>
              <Text style={styles.btnText}>Voltar para trilhas</Text>
            </Pressable>
          </Link>
        </Section>
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout>
      <Section
        kicker="Trilha"
        title={track.name}
        subtitle={track.levelLabel}
      >
        <Card soft>
          <Text style={styles.label}>Progresso da trilha</Text>
          <View style={{ marginTop: spacing.sm }}>
            <ProgressBar value={track.progress} />
          </View>
          <Text style={styles.progressText}>
            {Math.round(track.progress * 100)}% concluído ·{" "}
            {track.pendingChallenges} desafios pendentes
          </Text>

          <View style={styles.nextBlock}>
            <Text style={styles.nextTitle}>Próximo desafio</Text>
            <Text style={styles.nextName}>{track.nextChallenge.title}</Text>
            <Text style={styles.nextEta}>
              Tempo estimado: {track.nextChallenge.eta}
            </Text>
          </View>

          <Pressable style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>Começar desafio</Text>
          </Pressable>
        </Card>
      </Section>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  btn: {
    marginTop: spacing.md,
    borderRadius: 999,
    paddingVertical: 9,
    alignItems: "center",
    backgroundColor: colors.primary,
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
  },
  label: {
    fontSize: 12,
    color: colors.textSubtle,
  },
  progressText: {
    marginTop: spacing.sm,
    fontSize: 12,
    color: colors.textSoft,
  },
  nextBlock: {
    marginTop: spacing.md,
  },
  nextTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textStrong,
  },
  nextName: {
    marginTop: 2,
    fontSize: 13,
    color: colors.text,
  },
  nextEta: {
    marginTop: 2,
    fontSize: 11,
    color: colors.textSubtle,
  },
  primaryBtn: {
    marginTop: spacing.lg,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: "center",
  },
  primaryBtnText: {
    color: "#fff",
    fontWeight: "600",
  },
});
