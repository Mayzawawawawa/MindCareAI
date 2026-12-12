
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  Switch,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTheme } from "../context/theme-context";

const PRIVACY_STORAGE_KEY = "mindcare_privacy_settings";

type PrivacySettings = {
  anonymousProfile: boolean;
  showActivity: boolean;
  allowMessages: boolean;
  shareReflection: boolean;
};

const defaultSettings: PrivacySettings = {
  anonymousProfile: true,
  showActivity: false,
  allowMessages: true,
  shareReflection: false,
};

export default function PrivacySecurityScreen() {
  const router = useRouter();
  const { theme, colors } = useTheme();

  const [settings, setSettings] =
    useState<PrivacySettings>(defaultSettings);

  const [loaded, setLoaded] = useState(false);

  const isDark = theme === "dark";
  const styles = createStyles(colors);

  useEffect(() => {
    async function loadSettings() {
      try {
        const saved = await AsyncStorage.getItem(PRIVACY_STORAGE_KEY);

        if (saved) {
          setSettings({
            ...defaultSettings,
            ...JSON.parse(saved),
          });
        }
      } catch (error) {
        console.log("Gagal memuat pengaturan privasi:", error);
      } finally {
        setLoaded(true);
      }
    }

    loadSettings();
  }, []);

  async function updateSetting(
    key: keyof PrivacySettings,
    value: boolean
  ) {
    const updatedSettings = {
      ...settings,
      [key]: value,
    };

    setSettings(updatedSettings);

    try {
      await AsyncStorage.setItem(
        PRIVACY_STORAGE_KEY,
        JSON.stringify(updatedSettings)
      );
    } catch (error) {
      Alert.alert(
        "Gagal menyimpan",
        "Pengaturan belum berhasil disimpan. Silakan coba lagi."
      );
    }
  }

  function showBlockedUsers() {
    Alert.alert(
      "Pengguna Diblokir",
      "Daftar pengguna yang kamu blokir akan tersedia setelah fitur komunitas dan backend selesai dikembangkan."
    );
  }

  function showPrivacyInformation() {
    Alert.alert(
      "Tentang Privasi",
      "MindCare AI menghargai privasi dan keamanan penggunanya. Catatan refleksi pribadi tidak ditampilkan kepada anggota komunitas dalam prototype ini."
    );
  }

  function showDataInformation() {
    Alert.alert(
      "Pengelolaan Data",
      "Fitur untuk mengunduh, mengelola, dan menghapus data pribadi akan tersedia setelah backend dikembangkan."
    );
  }

  function showSecurityInformation() {
    Alert.alert(
      "Keamanan Akun",
      "Pengaturan PIN dan autentikasi biometrik dapat kamu temukan melalui menu Data Akun."
    );
  }

  function SettingSwitch({
    title,
    description,
    value,
    onValueChange,
  }: {
    title: string;
    description: string;
    value: boolean;
    onValueChange: (value: boolean) => void;
  }) {
    return (
      <View style={styles.settingRow}>
        <View style={styles.settingInfo}>
          <Text style={styles.settingTitle}>{title}</Text>
          <Text style={styles.settingDescription}>
            {description}
          </Text>
        </View>

        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{
            false: "#CBD8E0",
            true: "#78B9E4",
          }}
          thumbColor="#FFFFFF"
          accessibilityLabel={title}
        />
      </View>
    );
  }

  function MenuRow({
    title,
    description,
    icon,
    onPress,
  }: {
    title: string;
    description: string;
    icon: string;
    onPress: () => void;
  }) {
    return (
      <Pressable
        style={styles.menuRow}
        onPress={onPress}
        accessibilityRole="button"
      >
        <View style={styles.iconCircle}>
          <Text style={styles.iconText}>{icon}</Text>
        </View>

        <View style={styles.settingInfo}>
          <Text style={styles.settingTitle}>{title}</Text>
          <Text style={styles.settingDescription}>
            {description}
          </Text>
        </View>

        <Text style={styles.chevron}>›</Text>
      </Pressable>
    );
  }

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

          <Text style={styles.headerTitle}>
            Privasi & Keamanan
          </Text>

          <View style={styles.headerSpacer} />
        </View>

        <Text style={styles.subtitle}>
          Kendalikan informasi pribadi dan kenyamananmu
          saat menggunakan MindCare AI.
        </Text>

        {/* Privacy profile */}
        <Text style={styles.sectionTitle}>Privasi Profil</Text>

        <View style={styles.card}>
          <SettingSwitch
            title="Gunakan Profil Anonim"
            description="Sembunyikan identitas asli dan gunakan nama pengguna anonim."
            value={settings.anonymousProfile}
            onValueChange={(value) =>
              updateSetting("anonymousProfile", value)
            }
          />

          <View style={styles.divider} />

          <SettingSwitch
            title="Tampilkan Status Aktivitas"
            description="Izinkan anggota lain melihat apakah kamu sedang aktif."
            value={settings.showActivity}
            onValueChange={(value) =>
              updateSetting("showActivity", value)
            }
          />
        </View>

        {/* Community interaction */}
        <Text style={styles.sectionTitle}>
          Interaksi Komunitas
        </Text>

        <View style={styles.card}>
          <SettingSwitch
            title="Izinkan Pesan dari Anggota"
            description="Izinkan pengguna lain mengirim pesan kepadamu."
            value={settings.allowMessages}
            onValueChange={(value) =>
              updateSetting("allowMessages", value)
            }
          />

          <View style={styles.divider} />

          <MenuRow
            icon="⊘"
            title="Pengguna Diblokir"
            description="Kelola pengguna yang tidak ingin kamu hubungi."
            onPress={showBlockedUsers}
          />
        </View>

        {/* Personal data */}
        <Text style={styles.sectionTitle}>
          Perlindungan Data Pribadi
        </Text>

        <View style={styles.card}>
          <SettingSwitch
            title="Bagikan Catatan Refleksi"
            description="Izinkan catatan refleksi dibagikan ke komunitas."
            value={settings.shareReflection}
            onValueChange={(value) =>
              updateSetting("shareReflection", value)
            }
          />

          <View style={styles.divider} />

          <MenuRow
            icon="▤"
            title="Pengelolaan Data"
            description="Informasi tentang akses dan penghapusan data."
            onPress={showDataInformation}
          />

          <View style={styles.divider} />

          <MenuRow
            icon="ⓘ"
            title="Tentang Privasi"
            description="Pelajari bagaimana privasimu dijaga."
            onPress={showPrivacyInformation}
          />
        </View>

        {/* Account security */}
        <Text style={styles.sectionTitle}>
          Keamanan Akun
        </Text>

        <View style={styles.card}>
          <MenuRow
            icon="♙"
            title="PIN & Biometrik"
            description="Kelola perlindungan akses akun."
            onPress={showSecurityInformation}
          />
        </View>

        {/* Note */}
        <View style={styles.noteCard}>
          <Text style={styles.noteIcon}>♡</Text>

          <View style={styles.noteContent}>
            <Text style={styles.noteTitle}>
              Privasimu adalah prioritas.
            </Text>

            <Text style={styles.noteDescription}>
              Kamu berhak menentukan informasi apa yang
              ingin dibagikan. Catatan refleksi pribadimu
              tidak ditampilkan kepada pengguna lain secara
              otomatis.
            </Text>
          </View>
        </View>

        <Text style={styles.footerNote}>
          Beberapa kontrol privasi masih berupa prototype
          dan belum diterapkan pada sistem komunitas.
        </Text>
      </ScrollView>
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
      fontSize: 18,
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
      marginBottom: 24,
    },
    settingRow: {
      minHeight: 78,
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 13,
    },
    settingInfo: {
      flex: 1,
      paddingRight: 10,
    },
    settingTitle: {
      fontSize: 13,
      fontWeight: "800",
      color: colors.text,
    },
    settingDescription: {
      fontSize: 10,
      lineHeight: 16,
      color: colors.muted,
      marginTop: 5,
    },
    divider: {
      height: 1,
      backgroundColor: colors.border,
    },
    menuRow: {
      minHeight: 76,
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
    chevron: {
      fontSize: 25,
      color: colors.muted,
      marginLeft: 8,
    },
    noteCard: {
      flexDirection: "row",
      backgroundColor: colors.softBlue,
      borderRadius: 18,
      padding: 16,
      marginBottom: 16,
    },
    noteIcon: {
      fontSize: 25,
      color: colors.primary,
      marginRight: 12,
    },
    noteContent: {
      flex: 1,
    },
    noteTitle: {
      fontSize: 13,
      fontWeight: "800",
      color: colors.darkPrimary,
      marginBottom: 5,
    },
    noteDescription: {
      fontSize: 11,
      lineHeight: 18,
      color: colors.muted,
    },
    footerNote: {
      fontSize: 10,
      lineHeight: 16,
      textAlign: "center",
      color: colors.muted,
      marginTop: 8,
    },
  });
}
