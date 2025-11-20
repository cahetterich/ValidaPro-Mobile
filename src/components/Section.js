import { View, Text, StyleSheet } from "react-native";
import { Card } from "./Card";
import { colors, radius, spacing } from "../theme/tokens";

export function Section({ kicker, title, subtitle, children, muted }) {
  return (
    <Card muted={muted}>
      <View style={styles.header}>
        {kicker ? <Text style={styles.kicker}>{kicker}</Text> : null}
        {title ? <Text style={styles.title}>{title}</Text> : null}
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {children}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.md,
  },
  kicker: {
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    fontWeight: "600",
    color: colors.primary,
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.textStrong,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSoft,
  },
});
