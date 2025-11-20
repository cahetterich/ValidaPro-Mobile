import { View, Text, StyleSheet, Pressable } from "react-native";
import { ScreenLayout } from "../../_components/Layout";
import { Section } from "../../../src/components/Section";
import { Card } from "../../../src/components/Card";
import { Pill } from "../../../src/components/Badge";
import { colors, spacing } from "../../../src/theme/tokens";
import { mockJobs } from "../../../src/data/mockJobs";

export default function VagasScreen() {
  return (
    <ScreenLayout>
      <Section
        kicker="Vagas e oportunidades"
        title="Oportunidades alinhadas à sua jornada"
        subtitle="Vagas simuladas para mostrar como o ValidaPro pode aproximar as suas trilhas de oportunidades reais."
      >
        <View style={styles.list}>
          {mockJobs.map((job) => (
            <Card key={job.id}>
              <View style={styles.header}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>{job.title}</Text>
                  <Text style={styles.company}>{job.company}</Text>
                  <Text style={styles.type}>{job.type}</Text>
                </View>
                <Pill label="Recomendada" tone="primary" />
              </View>
              <Text style={styles.reason}>{job.reason}</Text>
              <View style={styles.actions}>
                <Pressable style={styles.btnGhost}>
                  <Text style={styles.btnGhostText}>Ver detalhes</Text>
                </Pressable>
                <Pressable style={styles.btnPrimary}>
                  <Text style={styles.btnPrimaryText}>Salvar vaga</Text>
                </Pressable>
              </View>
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
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.textStrong,
  },
  company: {
    fontSize: 13,
    color: colors.textSoft,
    marginTop: 2,
  },
  type: {
    fontSize: 11,
    color: colors.textSubtle,
    marginTop: 2,
  },
  reason: {
    fontSize: 12,
    color: colors.text,
  },
  actions: {
    marginTop: spacing.sm,
    flexDirection: "row",
    gap: spacing.sm,
  },
  btnGhost: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
  },
  btnGhostText: {
    fontSize: 12,
    color: colors.textSoft,
  },
  btnPrimary: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },
  btnPrimaryText: {
    fontSize: 12,
    color: "#fff",
    fontWeight: "600",
  },
});
