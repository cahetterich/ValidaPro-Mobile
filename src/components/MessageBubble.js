import { View, Text, StyleSheet } from "react-native";
import { colors, radius, spacing, shadow } from "../theme/tokens";

export function MessageBubble({ from, author, time, text }) {
  const isMe = from === "candidate";
  const isSystem = from === "system";

  const containerStyle = [
    styles.row,
    isMe && styles.rowMe,
    isSystem && styles.rowSystem,
  ];

  const bubbleStyle = [
    styles.bubble,
    isMe && styles.bubbleMe,
    isSystem && styles.bubbleSystem,
  ];

  const timeStyle = [
    styles.time,
    isMe && styles.timeOnDark,
  ];

  return (
    <View style={containerStyle}>
      {!isSystem && (
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {isMe ? "VC" : author?.[0] || "M"}
          </Text>
        </View>
      )}
      <View style={bubbleStyle}>
        <View style={styles.header}>
          <Text style={styles.author}>{author}</Text>
          <Text style={timeStyle}>{time}</Text>
        </View>
        <Text style={styles.text}>{text}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
  },
  rowMe: {
    flexDirection: "row-reverse",
  },
  rowSystem: {
    justifyContent: "center",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
  bubble: {
    maxWidth: 520,
    padding: spacing.sm,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    backgroundColor: "#fff",
    ...shadow.soft,
  },
  bubbleMe: {
    backgroundColor: colors.primary,
    borderColor: "transparent",
  },
  bubbleSystem: {
    backgroundColor: "#F3F4F6",
    borderStyle: "dashed",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 2,
    gap: spacing.sm,
  },
  author: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.textStrong,
  },
  time: {
    fontSize: 10,
    color: colors.textSubtle,
  },
  timeOnDark: {
    color: "rgba(255,255,255,0.8)",
  },
  text: {
    marginTop: 2,
    fontSize: 13,
    lineHeight: 18,
    color: colors.text,
  },
});
