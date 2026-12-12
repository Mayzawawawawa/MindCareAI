
import React from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";

const BLUE = "#15558B";
const DARK_BLUE = "#103D70";
const CREAM = "#FFFCF5";
const MUTED = "#55728A";

export default function HomeScreen() {
  const router = useRouter();

  function comingSoon(feature: string) {
    Alert.alert(
      feature,
      "Fitur ini sedang kita bangun. Terima kasih sudah bersabar 💙"
    );
  }

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={CREAM} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>MindCare AI <Text style={styles.brandHeart}>♥</Text></Text>
            <Text style={styles.greeting}>Halo, apa kabar kamu?</Text>
          </View>

          <Pressable
            style={styles.profileButton}
            onPress={() => router.push("/profile")}
            accessibilityRole="button"
            accessibilityLabel="Buka profil"
          >
            <Text style={styles.profileIcon}>☺</Text>
          </Pressable>
        </View>

        {/* Welcome card */}
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeEyebrow}>RUANG AMANMU</Text>
          <Text style={styles.welcomeTitle}>
            Tidak apa-apa untuk tidak baik-baik saja.
          </Text>
          <Text style={styles.welcomeDescription}>
            Kamu tidak harus menghadapi semuanya sendirian.
            Yuk, mulai dari apa yang kamu rasakan hari ini.
          </Text>

          <View style={styles.decorCircle}>
            <Text style={styles.decorHeart}>♥</Text>
          </View>
        </View>

        {/* Emotional check-in */}
        <Text style={styles.sectionTitle}>Bagaimana perasaanmu hari ini?</Text>
        <Text style={styles.sectionDescription}>
          Tidak ada perasaan yang salah.
        </Text>

        <View style={styles.moodRow}>
          {[
            { emoji: "😊", label: "Senang" },
            { emoji: "😌", label: "Tenang" },
            { emoji: "😐", label: "Biasa saja" },
            { emoji: "😔", label: "Sedih" },
            { emoji: "😣", label: "Berat" },
          ].map((mood) => (
            <Pressable
              key={mood.label}
              style={styles.moodItem}
              onPress={() =>
                router.push({
                  pathname: "/reflection-log",
                  params: { mood: mood.label },
                })
              }
              
              accessibilityRole="button"
            >
              <View style={styles.moodCircle}>
                <Text style={styles.moodEmoji}>{mood.emoji}</Text>
              </View>
              <Text style={styles.moodLabel}>{mood.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* AI Companion */}
        <Text style={styles.sectionTitle}>Tempat untukmu bercerita</Text>

        <View style={styles.aiCard}>
          <View style={styles.cardIconCircle}>
            <Text style={styles.cardEmoji}>🎧</Text>
          </View>

          <Text style={styles.cardTitle}>Teman Cerita AI</Text>
          <Text style={styles.cardDescription}>
            Ceritakan apa yang mengganggu pikiranmu.
            Ambil waktu untuk memahami dirimu, tanpa dihakimi.
          </Text>

          <Pressable
            style={styles.primaryButton}
            onPress={() => router.push("/companion")}
            accessibilityRole="button"
          >
            <Text style={styles.primaryButtonText}>Mulai bercerita →</Text>
          </Pressable>
        </View>

        {/* Peer community */}
        <View style={styles.communityCard}>
          <View style={styles.communityIconCircle}>
            <Text style={styles.cardEmoji}>♡</Text>
          </View>

          <Text style={styles.cardTitle}>Ruang Teman Sebaya</Text>
          <Text style={styles.cardDescription}>
            Terhubung dengan orang-orang yang mau saling mendengarkan
            dan memahami perjalanan satu sama lain.
          </Text>

          <Pressable
            style={styles.secondaryButton}
            onPress={() => router.push("/community")}
            accessibilityRole="button"
          >
            <Text style={styles.secondaryButtonText}>
              Jelajahi komunitas →
            </Text>
          </Pressable>
        </View>

        {/* Gentle reminder */}
        <View style={styles.reminder}>
          <Text style={styles.reminderIcon}>✦</Text>
          <View style={styles.reminderTextContainer}>
            <Text style={styles.reminderTitle}>Ingat, ya.</Text>
            <Text style={styles.reminderDescription}>
              Kamu tidak harus selalu kuat. Beristirahat juga bagian
              dari perjalananmu.
            </Text>
          </View>
        </View>

        <Text style={styles.disclaimer}>
          MindCare AI menyediakan dukungan emosional, bukan diagnosis
          atau pengganti bantuan profesional.
        </Text>
      </ScrollView>

      {/* Bottom navigation */}
      <View style={styles.bottomNav}>
        <Pressable
          style={styles.navItem}
          onPress={() => router.replace("/home")}
          accessibilityRole="button"
        >
          <Text style={styles.navIconActive}>⌂</Text>
          <Text style={styles.navLabelActive}>Beranda</Text>
        </Pressable>

        <Pressable
          style={styles.navItem}
          onPress={() => router.push("/community")}
          accessibilityRole="button"
        >
          <Text style={styles.navIcon}>♡</Text>
          <Text style={styles.navLabel}>Komunitas</Text>
        </Pressable>

        <Pressable
        style={styles.navItem}
        onPress={() => router.push("/profile")}
        accessibilityRole="button"
        accessibilityLabel="Buka profil">
          
          <Text style={styles.navIcon}>☺</Text>
          <Text style={styles.navLabel}>Profil</Text>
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
  content: {
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 28,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  brand: {
    fontSize: 19,
    fontWeight: "800",
    color: DARK_BLUE,
  },
  brandHeart: {
    color: "#55BDB6",
  },
  greeting: {
    fontSize: 14,
    color: MUTED,
    marginTop: 7,
  },
  profileButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#DDF1FC",
    alignItems: "center",
    justifyContent: "center",
  },
  profileIcon: {
    fontSize: 27,
    color: BLUE,
  },
  welcomeCard: {
    backgroundColor: "#DDF1FC",
    borderRadius: 24,
    padding: 22,
    minHeight: 210,
    overflow: "hidden",
    marginBottom: 28,
  },
  welcomeEyebrow: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.6,
    color: BLUE,
    marginBottom: 12,
  },
  welcomeTitle: {
    fontSize: 25,
    lineHeight: 32,
    fontWeight: "800",
    color: DARK_BLUE,
    maxWidth: "90%",
  },
  welcomeDescription: {
    fontSize: 13,
    lineHeight: 21,
    color: "#42657E",
    marginTop: 10,
    maxWidth: "95%",
  },
  decorCircle: {
    position: "absolute",
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: "#B7E2F2",
    right: -20,
    bottom: -25,
    alignItems: "center",
    justifyContent: "center",
  },
  decorHeart: {
    fontSize: 34,
    color: BLUE,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: DARK_BLUE,
    marginBottom: 7,
  },
  sectionDescription: {
    fontSize: 13,
    color: MUTED,
    marginBottom: 17,
  },
  moodRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  moodItem: {
    alignItems: "center",
    flex: 1,
  },
  moodCircle: {
    width: 47,
    height: 47,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D9E7ED",
    alignItems: "center",
    justifyContent: "center",
  },
  moodEmoji: {
    fontSize: 23,
  },
  moodLabel: {
    fontSize: 9,
    color: MUTED,
    marginTop: 7,
    textAlign: "center",
  },
  aiCard: {
    backgroundColor: "#E6F3FA",
    borderRadius: 22,
    padding: 20,
    marginTop: 10,
    marginBottom: 16,
  },
  communityCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: "#DCE7EC",
    marginBottom: 20,
  },
  cardIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: "#CBE7F6",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },
  communityIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: "#DDF3EC",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },
  cardEmoji: {
    fontSize: 27,
    color: BLUE,
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: DARK_BLUE,
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 13,
    lineHeight: 21,
    color: MUTED,
    marginBottom: 17,
  },
  primaryButton: {
    backgroundColor: BLUE,
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#A9C9D9",
    borderRadius: 25,
    paddingVertical: 13,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: BLUE,
    fontWeight: "700",
    fontSize: 14,
  },
  reminder: {
    flexDirection: "row",
    backgroundColor: "#FFF1D9",
    borderRadius: 17,
    padding: 16,
    marginBottom: 18,
  },
  reminderIcon: {
    fontSize: 25,
    color: "#A56C24",
    marginRight: 12,
  },
  reminderTextContainer: {
    flex: 1,
  },
  reminderTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#79531F",
    marginBottom: 5,
  },
  reminderDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: "#795F3B",
  },
  disclaimer: {
    fontSize: 10,
    lineHeight: 17,
    textAlign: "center",
    color: "#71899A",
    marginBottom: 8,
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
  navIconActive: {
    fontSize: 25,
    color: BLUE,
  },
  navIcon: {
    fontSize: 23,
    color: "#8AA0B2",
  },
  navLabelActive: {
    fontSize: 10,
    color: BLUE,
    fontWeight: "800",
    marginTop: 3,
  },
  navLabel: {
    fontSize: 10,
    color: "#8AA0B2",
    marginTop: 3,
  },
});
