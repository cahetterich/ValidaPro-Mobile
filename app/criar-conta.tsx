// app/criar-conta.tsx
import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { router } from "expo-router";

export default function CriarContaScreen() {
  const [nome, setNome] = React.useState("");
  const [email, setEmail] = React.useState("voce@provedor.com");
  const [password, setPassword] = React.useState("******");

  function handleCreate() {
    
    router.replace("./jornada");
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F6F6F6" }}
      contentContainerStyle={styles.root}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.card}>
        <Text style={styles.kicker}>CADASTRO · VALIDAPRO</Text>
        <Text style={styles.title}>Criar minha conta</Text>
        <Text style={styles.subtitle}>
          Defina seus dados básicos para começar a resolver desafios ou avaliar
          evidências de skill.
        </Text>

        {/* Tipo de acesso (simplificado) */}
        <View style={styles.pillNav}>
          <View style={[styles.pillItem, styles.pillItemActive]}>
            <Text style={[styles.pillLabel, styles.pillLabelActive]}>
              Candidato
            </Text>
          </View>
          <View style={styles.pillItem}>
            <Text style={styles.pillLabel}>Empresa / mentor</Text>
          </View>
        </View>

        {/* Nome completo */}
        <View style={styles.field}>
          <Text style={styles.label}>Nome completo</Text>
          <TextInput
            style={styles.input}
            value={nome}
            onChangeText={setNome}
            placeholder="Seu nome"
          />
        </View>

        {/* E-mail */}
        <View style={styles.field}>
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Senha */}
        <View style={styles.field}>
          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        {/* Ações */}
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.primaryButton} onPress={handleCreate}>
            <Text style={styles.primaryButtonText}>Criar conta</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.replace("./login")}
          >
            <Text style={styles.secondaryButtonText}>Já tenho conta</Text>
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
  pillNav: {
    flexDirection: "row",
    borderRadius: 999,
    backgroundColor: "#F3F4F6",
    padding: 4,
    marginBottom: 16,
  },
  pillItem: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 999,
    alignItems: "center",
  },
  pillItemActive: {
    backgroundColor: "#1E6F9F",
  },
  pillLabel: {
    fontSize: 12,
    color: "#6B7280",
    fontWeight: "500",
  },
  pillLabelActive: {
    color: "#FFFFFF",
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
