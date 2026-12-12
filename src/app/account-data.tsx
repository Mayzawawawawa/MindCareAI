
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  Switch,
  Modal,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTheme } from "../context/theme-context";


const LANGUAGE_STORAGE_KEY = "mindcare_language";

export default function AccountDataScreen() {
  const router = useRouter();
  const { theme, colors, toggleTheme } = useTheme();

  const [language, setLanguage] = useState("Bahasa Indonesia");
  const [languageVisible, setLanguageVisible] = useState(false);

  useEffect(() => {
  async function loadLanguage() {
    try {
      const savedLanguage = await AsyncStorage.getItem(
        LANGUAGE_STORAGE_KEY
      );

      if (savedLanguage) {
        setLanguage(savedLanguage);
      }
    } catch (error) {
      console.log("Gagal memuat bahasa:", error);
    }
  }

  loadLanguage();
}, []);

  const isDark = theme === "dark";

  async function chooseLanguage(selected: string) {
    try {
      await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, selected);
      setLanguage(selected);
      setLanguageVisible(false);
    } catch (error) {
      Alert.alert("Gagal", "Pengaturan bahasa belum berhasil disimpan.");
    }
  }

  function showAudioNotice() {
    Alert.alert(
      "Suara & Audio",
      "Pengaturan kualitas suara, pilihan suara AI, dan audio sedang dalam pengembangan. 💙"
    );
  }

  function showDeleteWarning() {
    Alert.alert(
      "Hapus Data Akun",
      "Fitur penghapusan akun dan data akan tersedia setelah sistem backend selesai dibangun.\n\nBelum ada data yang akan dihapus dalam prototype ini.",
      [{ text: "Mengerti", style: "default" }]
    );
  }

  const styles = createStyles(colors);

  return (
    <View style={styles.screen}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={colors.background}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Kembali"
          >
            <Text style={styles.backIcon}>‹</Text>
          </Pressable>

          <Text style={styles.headerTitle}>Data Akun</Text>

          <View style={styles.headerSpacer} />
        </View>

        <Text style={styles.subtitle}>
          Atur pengalaman dan preferensi penggunaan MindCare AI.
        </Text>

        {/* Language */}
        <Text style={styles.sectionTitle}>Tampilan & Preferensi</Text>

        <View style={styles.card}>
          <Pressable
            style={styles.settingRow}
            onPress={() => setLanguageVisible(true)}
          >
            <View style={styles.iconCircle}>
              <Text style={styles.iconText}>文</Text>
            </View>

            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Bahasa</Text>
              <Text style={styles.settingDescription}>{language}</Text>
            </View>

            <Text style={styles.chevron}>›</Text>
          </Pressable>

          <View style={styles.divider} />

          {/* Dark mode */}
          <View style={styles.settingRow}>
            <View style={styles.iconCircle}>
              <Text style={styles.iconText}>{isDark ? "☾" : "☀"}</Text>
            </View>

            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Mode Gelap</Text>
              <Text style={styles.settingDescription}>
                {isDark ? "Mode gelap aktif" : "Mode terang aktif"}
              </Text>
            </View>

            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{
                false: "#CBD8E0",
                true: "#78B9E4",
              }}
              thumbColor={isDark ? "#FFFFFF" : "#F5F5F5"}
              accessibilityLabel="Aktifkan mode gelap"
            />
          </View>

          <View style={styles.divider} />

          {/* Audio */}
          <Pressable
            style={styles.settingRow}
            onPress={showAudioNotice}
          >
            <View style={styles.iconCircle}>
              <Text style={styles.iconText}>♫</Text>
            </View>

            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Suara & Audio</Text>
              <Text style={styles.settingDescription}>
                Pengaturan kualitas suara
              </Text>
            </View>

            <Text style={styles.chevron}>›</Text>
          </Pressable>
        </View>

        {/* Account settings */}
        <Text style={styles.sectionTitle}>Pengaturan Akun</Text>

        <View style={styles.card}>
          <Pressable
            style={styles.settingRow}
            onPress={() => router.push("/notification-preferences")}
          >
            <View style={styles.iconCircle}>
              <Text style={styles.iconText}>♧</Text>
            </View>

            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Notifikasi</Text>
              <Text style={styles.settingDescription}>
                Kelola notifikasi yang kamu terima
              </Text>
            </View>

            <Text style={styles.chevron}>›</Text>
          </Pressable>

          <View style={styles.divider} />

          <Pressable
            style={styles.settingRow}
            onPress={() => router.push("/privacy-security")}
          >
            <View style={styles.iconCircle}>
              <Text style={styles.iconText}>♙</Text>
            </View>

            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Keamanan</Text>
              <Text style={styles.settingDescription}>
                PIN dan autentikasi biometrik
              </Text>
            </View>

            <Text style={styles.chevron}>›</Text>
          </Pressable>
        </View>

        {/* Delete account */}
        <Text style={styles.sectionTitle}>Zona Berisiko</Text>

        <Pressable
          style={styles.deleteCard}
          onPress={showDeleteWarning}
        >
          <View style={styles.deleteIconCircle}>
            <Text style={styles.deleteIcon}>⌫</Text>
          </View>

          <View style={styles.settingInfo}>
            <Text style={styles.deleteTitle}>Hapus Data Akun</Text>
            <Text style={styles.deleteDescription}>
              Hapus akun dan data yang terkait dengannya
            </Text>
          </View>

          <Text style={styles.deleteChevron}>›</Text>
        </Pressable>

        <Text style={styles.footerNote}>
          Beberapa pengaturan masih dalam tahap pengembangan.
        </Text>
      </ScrollView>

      {/* Language selection modal */}
      <Modal
        visible={languageVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setLanguageVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Pilih Bahasa</Text>
            <Text style={styles.modalDescription}>
              Pilih bahasa yang ingin digunakan.
            </Text>

            {["Bahasa Indonesia", "English"].map((item) => (
              <Pressable
                key={item}
                style={styles.languageOption}
                onPress={() => chooseLanguage(item)}
              >
                <Text style={styles.languageText}>{item}</Text>

                <Text style={styles.languageCheck}>
                  {language === item ? "✓" : ""}
                </Text>
              </Pressable>
            ))}

            <Pressable
              style={styles.closeButton}
              onPress={() => setLanguageVisible(false)}
            >
              <Text style={styles.closeButtonText}>Tutup</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function createStyles(colors: any) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      paddingHorizontal: 22,
      paddingTop: 20,
      paddingBottom: 35,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 15,
    },
    backButton: {
      width: 38,
      height: 38,
      borderRadius: 19,
      backgroundColor: colors.surface,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: colors.border,
    },
    backIcon: {
      fontSize: 31,
      color: colors.primary,
      marginTop: -5,
    },
    headerTitle: {
      fontSize: 19,
      fontWeight: "900",
      color: colors.darkPrimary,
    },
    headerSpacer: {
      width: 38,
    },
    subtitle: {
      fontSize: 12,
      lineHeight: 19,
      color: colors.muted,
      marginBottom: 25,
    },
    sectionTitle: {
      fontSize: 15,
      fontWeight: "800",
      color: colors.darkPrimary,
      marginBottom: 12,
      marginTop: 7,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: 14,
      marginBottom: 25,
    },
    settingRow: {
      minHeight: 75,
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 12,
    },
    iconCircle: {
      width: 42,
      height: 42,
      borderRadius: 15,
      backgroundColor: colors.softBlue,
      alignItems: "center",
      justifyContent: "center",
      marginRight: 13,
    },
    iconText: {
      color: colors.primary,
      fontSize: 21,
      fontWeight: "700",
    },
    settingInfo: {
      flex: 1,
    },
    settingTitle: {
      fontSize: 13,
      fontWeight: "800",
      color: colors.text,
    },
    settingDescription: {
      fontSize: 10,
      color: colors.muted,
      marginTop: 4,
    },
    chevron: {
      fontSize: 25,
      color: colors.muted,
      marginLeft: 8,
    },
    divider: {
      height: 1,
      backgroundColor: colors.border,
    },
    deleteCard: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: "#E8B9BD",
      borderRadius: 19,
      padding: 15,
      marginBottom: 15,
    },
    deleteIconCircle: {
      width: 42,
      height: 42,
      borderRadius: 14,
      backgroundColor: "#FCEBED",
      alignItems: "center",
      justifyContent: "center",
      marginRight: 13,
    },
    deleteIcon: {
      color: "#C65D69",
      fontSize: 22,
    },
    deleteTitle: {
      color: colors.danger,
      fontWeight: "800",
      fontSize: 13,
    },
    deleteDescription: {
      color: colors.muted,
      fontSize: 10,
      marginTop: 4,
    },
    deleteChevron: {
      color: colors.danger,
      fontSize: 25,
    },
    footerNote: {
      color: colors.muted,
      textAlign: "center",
      fontSize: 10,
      marginTop: 12,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(10, 30, 50, 0.5)",
      alignItems: "center",
      justifyContent: "center",
      padding: 22,
    },
    modalCard: {
      width: "100%",
      backgroundColor: colors.surface,
      borderRadius: 22,
      padding: 22,
    },
    modalTitle: {
      color: colors.darkPrimary,
      fontSize: 19,
      fontWeight: "900",
    },
    modalDescription: {
      color: colors.muted,
      fontSize: 12,
      marginTop: 7,
      marginBottom: 17,
    },
    languageOption: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: 15,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    languageText: {
      color: colors.text,
      fontSize: 14,
      fontWeight: "600",
    },
    languageCheck: {
      color: colors.primary,
      fontSize: 18,
      fontWeight: "900",
    },
    closeButton: {
      backgroundColor: colors.primary,
      paddingVertical: 13,
      borderRadius: 15,
      alignItems: "center",
      marginTop: 20,
    },
    closeButtonText: {
      color: "#FFFFFF",
      fontSize: 13,
      fontWeight: "800",
    },
  });
}
