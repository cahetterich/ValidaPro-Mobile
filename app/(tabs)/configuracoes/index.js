import { View, Text, StyleSheet, Switch } from "react-native";
import { ScreenLayout } from "../../_components/Layout";
import { Section } from "../../../src/components/Section";
import { colors, spacing } from "../../../src/theme/tokens";

export default function ConfiguracoesScreen() {
  return (
    <ScreenLayout>
      <Section
        kicker="Configurações"
        title="Preferências do João"
        subtitle="Ajustes básicos pensados para o dia a dia: notificações, acessibilidade e dados de perfil."
      >
        <View style={styles.group}>
          <Text style={styles.groupTitle}>Perfil</Text>
          <Text style={styles.itemLabel}>Nome exibido</Text>
          <Text style={styles.itemValue}>João Ribeiro</Text>
          <Text style={styles.itemHelp}>
            No futuro, estes dados vêm direto do cadastro.
          </Text>
        </View>

        <View style={styles.group}>
          <Text style={styles.groupTitle}>Notificações</Text>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemLabel}>Alertas de prazo</Text>
              <Text style={styles.itemHelp}>
                Avisos quando um desafio estiver perto do vencimento.
              </Text>
            </View>
            <Switch value />
          </View>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemLabel}>Novos feedbacks</Text>
              <Text style={styles.itemHelp}>
                Avisar sempre que um mentor publicar feedback.
              </Text>
            </View>
            <Switch value />
          </View>
        </View>

        <View style={styles.group}>
          <Text style={styles.groupTitle}>Acessibilidade</Text>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemLabel}>Texto maior</Text>
              <Text style={styles.itemHelp}>
                Em uma versão futura, o app respeitará o tamanho de fonte do sistema.
              </Text>
            </View>
            <Switch />
          </View>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemLabel}>Reduzir animações</Text>
              <Text style={styles.itemHelp}>
                Ideal para pessoas que preferem transições mais suaves.
              </Text>
            </View>
            <Switch />
          </View>
        </View>
      </Section>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  group: {
    marginBottom: spacing.lg,
  },
  groupTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textStrong,
    marginBottom: spacing.sm,
  },
  itemLabel: {
    fontSize: 13,
    fontWeight: "500",
    color: colors.textStrong,
  },
  itemValue: {
    fontSize: 13,
    color: colors.text,
    marginTop: 2,
  },
  itemHelp: {
    fontSize: 11,
    color: colors.textSubtle,
    marginTop: 2,
  },
  row: {
    marginTop: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
});
