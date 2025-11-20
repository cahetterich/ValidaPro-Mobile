import { View, StyleSheet } from "react-native";
import { colors, radius, spacing, shadow } from "../theme/tokens";

export function Card({ children, muted, soft, style }) {
  const bg = muted ? "#F9FAFB" : soft ? colors.cardSoft : colors.card;
  return (
    <View style={[styles.card, { backgroundColor: bg }, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    ...shadow.soft,
  },
});
