// app/(tabs)/_layout.tsx
import React from "react";
import { Tabs } from "expo-router";
import AppHeader from "../_components/AppHeader";

export default function TabsLayout() {
  return (
    <>
      {/* topo fixo igual web */}
      <AppHeader />

      <Tabs screenOptions={{ headerShown: false }}>
        <Tabs.Screen
          name="index"
          options={{ title: "Minha jornada" }}
        />
        <Tabs.Screen
          name="trilhas/index"
          options={{ title: "Trilhas" }}
        />
        <Tabs.Screen
          name="mensagens/index"
          options={{ title: "Mensagens" }}
        />
        <Tabs.Screen
          name="alertas/index"
          options={{ title: "Alertas" }}
        />
        <Tabs.Screen
          name="vagas/index"
          options={{ title: "Vagas" }}
        />
        <Tabs.Screen
          name="configuracoes/index"
          options={{ title: "Configurações" }}
        />
      </Tabs>
    </>
  );
}
