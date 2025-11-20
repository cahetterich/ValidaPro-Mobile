import { View, Text, StyleSheet } from "react-native";
import { ScreenLayout } from "../../_components/Layout";
import { Section } from "../../../src/components/Section";
import { Card } from "../../../src/components/Card";
import { Pill } from "../../../src/components/Badge";
import { colors, spacing } from "../../../src/theme/tokens";
import { mockAlerts } from "../../../src/data/mockAlerts";

export default function AlertasScreen() {
  return (
    <ScreenLayout>
      <Section
        kicker="Alertas"
        title="O que precisa da sua atenção"
        subtitle="Aqui aparecem prazos importantes, novos feedbacks e novidades nas suas trilhas."
      >
        <View style={styles.list}>
          {mockAlerts.map((alert) => (
            <Card key={alert.id} soft>
              <View style={styles.header}>
                <Text style={styles.title}>{alert.title}</Text>
                <Pill
                  label={
                    alert.tone === "warning"
                      ? "Prazo"
                      : alert.tone === "success"
                      ? "Feedback"
                      : "Alerta"
                  }
                  tone={alert.tone === "warning" ? "warning" : "primary"}
                />
              </View>
              <Text style={styles.text}>{alert.text}</Text>
              <Text style={styles.time}>{alert.timeAgo}</Text>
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
    alignItems: "flex-start",
    marginBottom: spacing.sm,
  },
  title: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
    color: colors.textStrong,
    marginRight: spacing.sm,
  },
  text: {
    fontSize: 13,
    color: colors.text,
    marginBottom: 4,
  },
  time: {
    fontSize: 11,
    color: colors.textSubtle,
  },
});
