
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  TextInput,
  Modal,
  Alert,
  Image,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";

const BLUE = "#15558B";
const DARK_BLUE = "#103D70";
const CREAM = "#FFFCF5";
const MUTED = "#55728A";

const STORAGE_USERNAME = "mindcare_username";
const STORAGE_AVATAR = "mindcare_avatar";

const DEMO_USER_ID = "MC-DEMO-001";

export default function ProfileScreen() {
  const router = useRouter();

  const [username, setUsername] = useState("Pengguna MindCare");
  const [avatar, setAvatar] = useState<string | null>(null);
  const [editVisible, setEditVisible] = useState(false);
  const [usernameDraft, setUsernameDraft] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      const savedUsername = await AsyncStorage.getItem(STORAGE_USERNAME);
      const savedAvatar = await AsyncStorage.getItem(STORAGE_AVATAR);

      if (savedUsername) setUsername(savedUsername);
      if (savedAvatar) setAvatar(savedAvatar);
    } catch (error) {
      console.log("Gagal memuat profil:", error);
    } finally {
      setLoading(false);
    }
  }

  async function choosePhoto() {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Izin diperlukan",
        "Izinkan MindCare AI mengakses galeri untuk memilih foto profil."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets.length > 0) {
      const selectedPhoto = result.assets[0].uri;

      try {
        await AsyncStorage.setItem(STORAGE_AVATAR, selectedPhoto);
        setAvatar(selectedPhoto);
      } catch (error) {
        Alert.alert("Gagal", "Foto profil belum berhasil disimpan.");
      }
    }
  }

  function openEditUsername() {
    setUsernameDraft(username);
    setEditVisible(true);
  }

  async function saveUsername() {
    const cleanedUsername = usernameDraft.trim();

    if (!cleanedUsername) {
      Alert.alert("Nama belum diisi", "Masukkan username terlebih dahulu.");
      return;
    }

    try {
      await AsyncStorage.setItem(STORAGE_USERNAME, cleanedUsername);
      setUsername(cleanedUsername);
      setEditVisible(false);
    } catch (error) {
      Alert.alert("Gagal", "Username belum berhasil disimpan.");
    }
  }

  function confirmLogout() {
    Alert.alert(
      "Keluar dari akun?",
      "Kamu yakin ingin keluar dari MindCare AI?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Keluar",
          style: "destructive",
          onPress: () => router.replace("/login"),
        },
      ]
    );
  }

  function navigateTo(path: string) {
    router.push(path as any);
  }

  const settings = [
    {
      icon: "♙",
      title: "Data Akun",
      description: "Bahasa, tampilan, suara, dan pengaturan akun",
      path: "/account-data",
    },
    {
      icon: "♙",
      title: "Privasi & Keamanan",
      description: "Kelola privasi dan keamanan akunmu",
      path: "/privacy-security",
    },
    {
      icon: "♧",
      title: "Preferensi Notifikasi",
      description: "Atur notifikasi yang ingin kamu terima",
      path: "/notification-preferences",
    },
    {
      icon: "ⓘ",
      title: "Tentang MindCare AI",
      description: "Kenali tujuan dan informasi aplikasi",
      path: "/about",
    },
    {
      icon: "?",
      title: "Bantuan",
      description: "Pertanyaan umum dan panduan penggunaan",
      path: "/help",
    },
  ];

  if (loading) {
    return (
      <View style={styles.loadingScreen}>
        <ActivityIndicator size="large" color={BLUE} />
        <Text style={styles.loadingText}>Memuat profil...</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={CREAM} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageTitle}>Profil</Text>
        <Text style={styles.pageSubtitle}>
          Ruang pribadi untuk mengatur akunmu.
        </Text>

        {/* Profile information */}
        <View style={styles.profileCard}>
          <Pressable
            onPress={choosePhoto}
            style={styles.avatarContainer}
            accessibilityRole="button"
            accessibilityLabel="Ubah foto profil"
          >
            {avatar ? (
              <Image source={{ uri: avatar }} style={styles.avatarImage} />
            ) : (
              <Text style={styles.avatarPlaceholder}>☺</Text>
            )}

            <View style={styles.cameraBadge}>
              <Text style={styles.cameraIcon}>＋</Text>
            </View>
          </Pressable>

          <View style={styles.profileInfo}>
            <Text style={styles.username}>{username}</Text>
            <Text style={styles.userId}>ID: {DEMO_USER_ID}</Text>
            <Text style={styles.photoHint}>Ketuk foto untuk mengubahnya</Text>
          </View>

          <Pressable
            style={styles.editButton}
            onPress={openEditUsername}
          >
            <Text style={styles.editButtonText}>Edit</Text>
          </Pressable>
        </View>

        {/* Settings list */}
        <Text style={styles.sectionTitle}>Pengaturan</Text>

        <View style={styles.settingsCard}>
          {settings.map((item, index) => (
            <Pressable
              key={item.title}
              style={[
                styles.settingItem,
                index !== settings.length - 1 && styles.settingDivider,
              ]}
              onPress={() => navigateTo(item.path)}
              accessibilityRole="button"
            >
              <View style={styles.settingIcon}>
                <Text style={styles.settingIconText}>{item.icon}</Text>
              </View>

              <View style={styles.settingTextContainer}>
                <Text style={styles.settingTitle}>{item.title}</Text>
                <Text style={styles.settingDescription}>
                  {item.description}
                </Text>
              </View>

              <Text style={styles.chevron}>›</Text>
            </Pressable>
          ))}
        </View>

        {/* Logout */}
        <Pressable
          style={styles.logoutButton}
          onPress={confirmLogout}
          accessibilityRole="button"
        >
          <Text style={styles.logoutText}>Keluar dari Akun</Text>
        </Pressable>

        <Text style={styles.versionText}>MindCare AI · Prototype v1.0</Text>
      </ScrollView>

      {/* Edit username modal */}
      <Modal
        visible={editVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setEditVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Ubah Username</Text>
            <Text style={styles.modalDescription}>
              Pilih nama yang ingin ditampilkan di profilmu.
            </Text>

            <TextInput
              style={styles.usernameInput}
              value={usernameDraft}
              onChangeText={setUsernameDraft}
              placeholder="Masukkan username"
              placeholderTextColor="#91A4B2"
              maxLength={30}
              autoFocus
            />

            <Text style={styles.idNote}>
              ID akun tidak dapat diubah.
            </Text>

            <View style={styles.modalActions}>
              <Pressable
                style={styles.cancelButton}
                onPress={() => setEditVisible(false)}
              >
                <Text style={styles.cancelText}>Batal</Text>
              </Pressable>

              <Pressable
                style={styles.saveButton}
                onPress={saveUsername}
              >
                <Text style={styles.saveText}>Simpan</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* Bottom navigation */}
      <View style={styles.bottomNav}>
        <Pressable
          style={styles.navItem}
          onPress={() => router.replace("/home")}
        >
          <Text style={styles.navIcon}>⌂</Text>
          <Text style={styles.navLabel}>Beranda</Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() => router.push("/community")}
        >
          <Text style={styles.navIcon}>♡</Text>
          <Text style={styles.navLabel}>Komunitas</Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() => router.push("/reflection-log")}
        >
          <Text style={styles.navIcon}>▣</Text>
          <Text style={styles.navLabel}>Log</Text>
        </Pressable>

        <Pressable style={styles.navItem}>
          <Text style={styles.navIconActive}>☺</Text>
          <Text style={styles.navLabelActive}>Profil</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: CREAM,
  },
  loadingScreen: {
    flex: 1,
    backgroundColor: CREAM,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    color: MUTED,
    marginTop: 12,
    fontSize: 13,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 30,
  },
  pageTitle: {
    color: DARK_BLUE,
    fontSize: 25,
    fontWeight: "900",
  },
  pageSubtitle: {
    color: MUTED,
    fontSize: 13,
    marginTop: 6,
    marginBottom: 22,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 21,
    padding: 15,
    borderWidth: 1,
    borderColor: "#E0EAF0",
    marginBottom: 28,
  },
  avatarContainer: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#DDF1FC",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },
  avatarPlaceholder: {
    color: BLUE,
    fontSize: 49,
  },
  avatarImage: {
    width: 76,
    height: 76,
    borderRadius: 38,
  },
  cameraBadge: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: BLUE,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  cameraIcon: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    marginTop: -2,
  },
  profileInfo: {
    flex: 1,
  },
  username: {
    color: DARK_BLUE,
    fontSize: 16,
    fontWeight: "800",
  },
  userId: {
    color: MUTED,
    fontSize: 11,
    marginTop: 5,
  },
  photoHint: {
    color: "#8A9EAC",
    fontSize: 9,
    marginTop: 5,
  },
  editButton: {
    borderWidth: 1,
    borderColor: "#B8D2E2",
    borderRadius: 18,
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  editButtonText: {
    color: BLUE,
    fontSize: 11,
    fontWeight: "800",
  },
  sectionTitle: {
    color: DARK_BLUE,
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 13,
  },
  settingsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E0EAF0",
    paddingHorizontal: 14,
  },
  settingItem: {
    minHeight: 75,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  settingDivider: {
    borderBottomWidth: 1,
    borderBottomColor: "#EDF1F3",
  },
  settingIcon: {
    width: 39,
    height: 39,
    borderRadius: 14,
    backgroundColor: "#EAF5FC",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  settingIconText: {
    color: BLUE,
    fontSize: 20,
    fontWeight: "700",
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    color: DARK_BLUE,
    fontSize: 13,
    fontWeight: "800",
  },
  settingDescription: {
    color: MUTED,
    fontSize: 10,
    marginTop: 4,
  },
  chevron: {
    color: "#91A8B8",
    fontSize: 25,
    marginLeft: 8,
  },
  logoutButton: {
    borderWidth: 1.5,
    borderColor: "#E7A1A8",
    borderRadius: 18,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 27,
    backgroundColor: "#FFFFFF",
  },
  logoutText: {
    color: "#C65D69",
    fontSize: 14,
    fontWeight: "800",
  },
  versionText: {
    color: "#9AAAB5",
    fontSize: 10,
    textAlign: "center",
    marginTop: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(16, 39, 61, 0.5)",
    alignItems: "center",
    justifyContent: "center",
    padding: 22,
  },
  modalCard: {
    width: "100%",
    backgroundColor: CREAM,
    borderRadius: 23,
    padding: 22,
  },
  modalTitle: {
    color: DARK_BLUE,
    fontSize: 20,
    fontWeight: "900",
  },
  modalDescription: {
    color: MUTED,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
    marginBottom: 18,
  },
  usernameInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#C9DFEA",
    borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: 13,
    color: DARK_BLUE,
    fontSize: 14,
  },
  idNote: {
    color: "#8799A6",
    fontSize: 10,
    marginTop: 9,
  },
  modalActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 22,
  },
  cancelButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#B8D2E2",
    borderRadius: 14,
    alignItems: "center",
    paddingVertical: 12,
  },
  cancelText: {
    color: BLUE,
    fontWeight: "800",
    fontSize: 13,
  },
  saveButton: {
    flex: 1,
    backgroundColor: BLUE,
    borderRadius: 14,
    alignItems: "center",
    paddingVertical: 12,
  },
  saveText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 13,
  },
  bottomNav: {
    height: 70,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E4EBEF",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: 5,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  navIcon: {
    fontSize: 23,
    color: "#8AA0B2",
  },
  navIconActive: {
    fontSize: 25,
    color: BLUE,
  },
  navLabel: {
    fontSize: 10,
    color: "#8AA0B2",
    marginTop: 3,
  },
  navLabelActive: {
    fontSize: 10,
    color: BLUE,
    fontWeight: "800",
    marginTop: 3,
  },
});
