// app/_layout.tsx
import React from "react";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="criar-conta" />
      <Stack.Screen name="recuperar-senha" />
      <Stack.Screen name="jornada" />
      <Stack.Screen name="trilhas" />
      <Stack.Screen name="mensagens" />
      <Stack.Screen name="alertas" />
      <Stack.Screen name="vagas" />
      <Stack.Screen name="configuracoes" />
    </Stack>
  );
}
