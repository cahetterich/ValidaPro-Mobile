// app/_layout.tsx
import React from "react";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* fluxo público */}
      <Stack.Screen name="login" />
      <Stack.Screen name="criar-conta" />
      <Stack.Screen name="recuperar-senha" />

      {/* área logada com abas */}
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
