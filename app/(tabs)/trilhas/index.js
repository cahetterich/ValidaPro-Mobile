import { View, Text, StyleSheet, Pressable } from "react-native";
import { Link } from "expo-router";
import { ScreenLayout } from "../../_components/Layout";
import { Section } from "../../../src/components/Section";
import { Card } from "../../../src/components/Card";
import { ProgressBar } from "../../../src/components/ProgressBar";
import { colors, spacing } from "../../../src/theme/tokens";
import { mockTracks } from "../../../src/data/mockTracks";

export default function TrilhasScreen() {
  return (
    <ScreenLayout>
      <Section
        kicker="Trilhas de validação"
        title="Suas trilhas"
        subtitle="Acompanhe o progresso, entenda o próximo passo e veja o que já foi concluído."
      >
        <View style={styles.list}>
          {mockTracks.map((track) => (
            <Card key={track.id} soft>
              <View style={styles.header}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>{track.name}</Text>
                  <Text style={styles.level}>{track.levelLabel}</Text>
                  <View style={styles.metaRow}>
                    <Text style={styles.meta}>
                      {Math.round(track.progress * 100)}% concluído
                    </Text>
                    <Text style={styles.meta}>
                      {track.pendingChallenges} desafios pendentes
                    </Text>
                  </View>
                </View>
              </View>

              <View style={{ marginTop: spacing.sm }}>
                <ProgressBar value={track.progress} />
              </View>

              <Text style={styles.next}>
                Próximo desafio:{" "}
                <Text style={styles.nextStrong}>
                  {track.nextChallenge.title}
                </Text>
              </Text>
              <Text style={styles.nextEta}>
                Tempo estimado: {track.nextChallenge.eta}
              </Text>

              <Link href={`/trilhas/${track.id}`} asChild>
                <Pressable style={styles.btn}>
                  <Text style={styles.btnText}>Ver trilha</Text>
                </Pressable>
              </Link>
            </Card>
          ))}
        </View>
      </Section>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.textStrong,
  },
  level: {
    fontSize: 12,
    color: colors.textSoft,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginTop: 6,
  },
  meta: {
    fontSize: 11,
    color: colors.textSubtle,
  },
  next: {
    marginTop: spacing.sm,
    fontSize: 13,
    color: colors.textSoft,
  },
  nextStrong: {
    color: colors.textStrong,
    fontWeight: "600",
  },
  nextEta: {
    fontSize: 11,
    color: colors.textSubtle,
    marginTop: 2,
  },
  btn: {
    marginTop: spacing.md,
    borderRadius: 999,
    paddingVertical: 8,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
  },
  btnText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
  },
});
