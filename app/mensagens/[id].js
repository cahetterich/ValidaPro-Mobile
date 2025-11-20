import { View, Text, StyleSheet, TextInput, Pressable } from "react-native";
import { useLocalSearchParams, Link } from "expo-router";
import { ScreenLayout } from "../../components/Layout";
import { Section } from "../../src/components/Section";
import { MessageBubble } from "../../src/components/MessageBubble";
import { colors, spacing } from "../../src/theme/tokens";
import { mockMessages } from "../../src/data/mockMessages";

export default function MensagemDetalheScreen() {
  const { id } = useLocalSearchParams();
  const mensagem = mockMessages.find((m) => m.id === id);

  if (!mensagem) {
    return (
      <ScreenLayout>
        <Section title="Mensagem não encontrada">
          <Link href="/mensagens" asChild>
            <Pressable style={styles.btn}>
              <Text style={styles.btnText}>Voltar para mensagens</Text>
            </Pressable>
          </Link>
        </Section>
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout>
      <Section
        kicker="Mensagens"
        title={mensagem.title}
        subtitle={`Conversa com ${mensagem.authorName}${
          mensagem.authorRole ? " · " + mensagem.authorRole : ""
        }`}
      >
        <Link href="/mensagens" asChild>
          <Pressable>
            <Text style={styles.backLink}>← Voltar para mensagens</Text>
          </Pressable>
        </Link>
      </Section>

      <Section>
        <View style={styles.thread}>
          {mensagem.thread.map((item) => (
            <MessageBubble
              key={item.id}
              from={item.from}
              author={item.author}
              time={item.time}
              text={item.text}
            />
          ))}
        </View>

        <View style={styles.reply}>
          <Text style={styles.replyLabel}>
            Escreva uma resposta para {mensagem.authorName}
          </Text>
          <TextInput
            placeholder="Agradeça pelo feedback, explique ajustes que pretende fazer ou envie dúvidas específicas."
            multiline
            numberOfLines={4}
            style={styles.replyInput}
          />
          <View style={styles.replyRow}>
            <Pressable style={styles.primaryBtn}>
              <Text style={styles.primaryBtnText}>Enviar mensagem</Text>
            </Pressable>
            <Text style={styles.replyNote}>
              As respostas podem levar algum tempo. Você será avisado quando um
              mentor responder.
            </Text>
          </View>
        </View>
      </Section>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  backLink: {
    fontSize: 12,
    color: colors.primary,
    marginTop: spacing.sm,
  },
  thread: {
    gap: spacing.sm,
  },
  reply: {
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  replyLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textStrong,
  },
  replyInput: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    padding: spacing.sm,
    minHeight: 96,
    fontSize: 13,
    textAlignVertical: "top",
    backgroundColor: "#FFFFFF",
  },
  replyRow: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  primaryBtn: {
    borderRadius: 999,
    backgroundColor: colors.primary,
    paddingVertical: 9,
    alignItems: "center",
  },
  primaryBtnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  replyNote: {
    fontSize: 11,
    color: colors.textSubtle,
  },
  btn: {
    marginTop: spacing.md,
    borderRadius: 999,
    backgroundColor: colors.primary,
    paddingVertical: 9,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "600",
  },
});
