// app/(tabs)/index.tsx
import React from "react";
import { Text, View } from "react-native";
import ScreenLayout from "../_components/Layout";

export default function HomeScreen() {
  return (
    <ScreenLayout>
      {/* aqui entra toda a UI que você já tinha da jornada: cards, progresso etc */}
      <View>
        <Text>Minha jornada de validação</Text>
      </View>
    </ScreenLayout>
  );
}
