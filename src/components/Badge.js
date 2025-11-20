import { Text, View, StyleSheet } from "react-native";
import { colors, radius, spacing } from "../theme/tokens";

export function Pill({ label, tone = "default" }) {
  const styleMap = {
    default: styles.default,
    primary: styles.primary,
    warning: styles.warning,
  };
  const textMap = {
    default: styles.textDefault,
    primary: styles.textPrimary,
    warning: styles.textWarning,
  };
  const base = styleMap[tone] || styleMap.default;
  const textStyle = textMap[tone] || textMap.default;

  return (
    <View style={[styles.base, base]}>
      <Text style={[styles.text, textStyle]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderWidth: 1,
  },
  text: {
    fontSize: 11,
  },
  default: {
    backgroundColor: "#F9FAFB",
    borderColor: colors.borderSubtle,
  },
  primary: {
    backgroundColor: colors.primarySoft,
    borderColor: "rgba(30,111,159,0.3)",
  },
  warning: {
    backgroundColor: colors.warningSoft,
    borderColor: "rgba(255,183,3,0.4)",
  },
  textDefault: {
    color: colors.textSoft,
  },
  textPrimary: {
    color: colors.primary,
    fontWeight: "600",
  },
  textWarning: {
    color: "#7a5200",
    fontWeight: "600",
  },
});
