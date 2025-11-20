import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ScreenLayout } from "../../_components/Layout";
import { Card } from "../../../src/components/Card";
import { Section } from "../../../src/components/Section";
import { mockMessages } from "../../../src/data/mockMessages";
import { colors, spacing } from "../../../src/theme/tokens";

export default function MensagensScreen() {
  return (
    <ScreenLayout>
      <Section
        kicker="Mensagens"
        title="Conversas com mentores e sistema"
        subtitle="Acompanhe feedbacks, avisos e orientações trocadas ao longo da sua jornada."
      >
        <View style={styles.list}>
          {mockMessages.map((msg) => (
            <Card
              key={msg.id}
              style={[styles.item, msg.isUnread && styles.itemUnread]}
            >
              <View style={styles.left}>
                <View style={[styles.avatar, styles.avatarMentor]}>
                  <Text style={styles.avatarText}>{msg.avatarInitials}</Text>
                </View>
                <View style={styles.content}>
                  <View style={styles.titleRow}>
                    <Text style={styles.title}>{msg.title}</Text>
                    {msg.isUnread && (
                      <View style={styles.pill}>
                        <Text style={styles.pillText}>Novo</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.snippet}>{msg.snippet}</Text>
                  <Text style={styles.meta}>
                    {msg.authorName}
                    {msg.authorRole ? ` · ${msg.authorRole}` : ""} ·{" "}
                    {msg.isUnread ? "não lida" : "lida"}
                  </Text>
                </View>
              </View>
              <View style={styles.right}>
                <Text style={styles.time}>{msg.timeAgo}</Text>
                <Link href={`/mensagens/${msg.id}`} asChild>
                  <Pressable>
                    <Text style={styles.link}>Abrir conversa</Text>
                  </Pressable>
                </Link>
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
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: spacing.md,
  },
  itemUnread: {
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
    backgroundColor: "#F3FAFF",
  },
  left: {
    flexDirection: "row",
    gap: spacing.sm,
    flex: 1,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarMentor: {
    backgroundColor: colors.primary,
  },
  avatarText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  content: {
    flex: 1,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    flexWrap: "wrap",
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textStrong,
  },
  pill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    backgroundColor: colors.primarySoft,
  },
  pillText: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: "600",
  },
  snippet: {
    marginTop: 2,
    fontSize: 13,
    color: colors.textSoft,
  },
  meta: {
    marginTop: 2,
    fontSize: 11,
    color: colors.textSubtle,
  },
  right: {
    alignItems: "flex-end",
    minWidth: 90,
    gap: 4,
  },
  time: {
    fontSize: 11,
    color: colors.textSoft,
  },
  link: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: "600",
  },
});
