// app/(tabs)/_layout.tsx
import { Tabs } from "expo-router";
import React from "react";

// 👉 importa o header correto
import AppHeader from "../../components/AppHeader";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        header: () => <AppHeader />, // usa o mesmo topo em todas as abas
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Minha jornada" }}
      />
      <Tabs.Screen
        name="trilhas"
        options={{ title: "Trilhas" }}
      />
      <Tabs.Screen
        name="mensagens"
        options={{ title: "Mensagens" }}
      />
      <Tabs.Screen
        name="alertas"
        options={{ title: "Alertas" }}
      />
      <Tabs.Screen
        name="vagas"
        options={{ title: "Vagas" }}
      />
      <Tabs.Screen
        name="configuracoes"
        options={{ title: "Configurações" }}
      />
    </Tabs>
  );
}
