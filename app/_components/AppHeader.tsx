// components/AppHeader.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter, usePathname } from "expo-router";

const links = [
  { label: "Minha jornada", path: "/jornada" },
  { label: "Trilhas", path: "/trilhas" },
  { label: "Mensagens", path: "/mensagens" },
  { label: "Alertas", path: "/alertas" },
  { label: "Vagas", path: "/vagas" },
  { label: "Configurações", path: "/configuracoes" },
];

export default function AppHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function go(path: string) {
    setOpen(false);
    router.push(path as any);
  }

  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <Text style={styles.brand}>ValidaPro</Text>

        {/* Navegação desktop / tablet */}
        <View style={styles.navDesktop}>
          {links.map((link) => {
            const active = pathname === link.path;
            return (
              <TouchableOpacity
                key={link.path}
                onPress={() => go(link.path)}
                style={[styles.navItem, active && styles.navItemActive]}
              >
                <Text style={[styles.navText, active && styles.navTextActive]}>
                  {link.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Botão hambúrguer (mobile) */}
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setOpen((v) => !v)}
        >
          <View style={styles.menuBar} />
          <View style={styles.menuBar} />
        </TouchableOpacity>
      </View>

      {/* Menu mobile aberto */}
      {open && (
        <View style={styles.navMobile}>
          {links.map((link) => {
            const active = pathname === link.path;
            return (
              <TouchableOpacity
                key={link.path}
                onPress={() => go(link.path)}
                style={[styles.mobileItem, active && styles.mobileItemActive]}
              >
                <Text
                  style={[styles.mobileText, active && styles.mobileTextActive]}
                >
                  {link.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
    backgroundColor: "#ffffff",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E7EB",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: {
    fontWeight: "700",
    fontSize: 16,
  },
  navDesktop: {
    flexDirection: "row",
    gap: 8,
  },
  navItem: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  navItemActive: {
    backgroundColor: "#E5F1FA",
  },
  navText: {
    fontSize: 13,
    color: "#4B5563",
  },
  navTextActive: {
    color: "#1D4F82",
    fontWeight: "600",
  },
  menuButton: {
    marginLeft: 8,
    padding: 6,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#D1D5DB",
  },
  menuBar: {
    width: 16,
    height: 2,
    backgroundColor: "#4B5563",
    marginVertical: 1,
    borderRadius: 999,
  },
  navMobile: {
    marginTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E5E7EB",
  },
  mobileItem: {
    paddingVertical: 8,
  },
  mobileItemActive: {
    backgroundColor: "#EEF2FF",
  },
  mobileText: {
    fontSize: 14,
    color: "#4B5563",
  },
  mobileTextActive: {
    color: "#1D4F82",
    fontWeight: "600",
  },
});
