// app/recuperar-senha.tsx
import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { router } from "expo-router";

export default function RecuperarSenhaScreen() {
  const [email, setEmail] = React.useState("voce@provedor.com");

  function handleSend() {
    // Futuro: chamada real de recuperação de senha
    Alert.alert(
      "Instruções enviadas",
      "Em uma versão de produção, enviaremos um link seguro para redefinir sua senha.",
      [
        {
          text: "OK",
          onPress: () => router.replace("./login"),
        },
      ]
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F6F6F6" }}
      contentContainerStyle={styles.root}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.card}>
        <Text style={styles.kicker}>ACESSO · RECUPERAR SENHA</Text>
        <Text style={styles.title}>Recuperar acesso</Text>
        <Text style={styles.subtitle}>
          Informe o e-mail que você usa no ValidaPro. Em uma versão de produção,
          enviaremos um link seguro para redefinir sua senha.
        </Text>

        {/* E-mail */}
        <View style={styles.field}>
          <Text style={styles.label}>E-mail cadastrado</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Ações */}
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.primaryButton} onPress={handleSend}>
            <Text style={styles.primaryButtonText}>Enviar instruções</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.replace("./login")}
          >
            <Text style={styles.secondaryButtonText}>Voltar ao login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 24,
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 2,
  },
  kicker: {
    fontSize: 12,
    fontWeight: "600",
    color: "#1E6F9F",
    marginBottom: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 16,
  },
  field: {
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    backgroundColor: "#FFFFFF",
  },
  actionsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 12,
  },
  primaryButton: {
    flexGrow: 1,
    backgroundColor: "#1E6F9F",
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },
  secondaryButton: {
    flexGrow: 1,
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    backgroundColor: "#FFFFFF",
  },
  secondaryButtonText: {
    color: "#1E6F9F",
    fontWeight: "600",
    fontSize: 14,
  },
});
