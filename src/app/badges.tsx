
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  Modal,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

const BLUE = "#15558B";
const DARK_BLUE = "#103D70";
const CREAM = "#FFFCF5";

const achievements = [
  {
    id: "first",
    title: "Pendengar Baik",
    description: "Selesaikan refleksi pertamamu.",
    detail: "Kamu sudah memulai perjalanan mengenali perasaanmu sendiri. Satu langkah kecil yang berarti!",
    emoji: "💙",
    requirement: 1,
    unit: "refleksi",
  },
  {
    id: "seven",
    title: "Refleksi 7 Hari",
    description: "Lakukan refleksi selama 7 hari berturut-turut.",
    detail: "Konsistensi adalah tentang memberi waktu untuk dirimu. Selesaikan refleksi selama tujuh hari berturut-turut untuk membuka badge ini.",
    emoji: "🛡️",
    requirement: 7,
    unit: "hari streak",
  },
  {
    id: "mindful",
    title: "Mindful Choice",
    description: "Selesaikan 5 refleksi.",
    detail: "Kamu sudah meluangkan waktu untuk memahami perasaanmu. Kumpulkan lima refleksi untuk membuka badge ini.",
    emoji: "🌱",
    requirement: 5,
    unit: "refleksi",
  },
  {
    id: "positive",
    title: "Langkah Positif",
    description: "Selesaikan 10 refleksi.",
    detail: "Setiap refleksi adalah kesempatan untuk mengenal dirimu lebih baik. Kumpulkan sepuluh refleksi untuk membuka badge ini.",
    emoji: "⭐",
    requirement: 10,
    unit: "refleksi",
  },
  {
    id: "community",
    title: "Bagian dari Komunitas",
    description: "Bergabung dengan komunitas.",
    detail: "Terhubung dengan teman sebaya dan menjadi bagian dari ruang yang saling mendukung. Badge ini akan aktif setelah fitur komunitas terhubung.",
    emoji: "👥",
    requirement: 1,
    unit: "komunitas",
  },
  {
    id: "calm",
    title: "Tenang Bersama",
    description: "Selesaikan 30 refleksi.",
    detail: "Tiga puluh kesempatan untuk berhenti sejenak, mendengarkan diri sendiri, dan memahami perjalananmu.",
    emoji: "🪷",
    requirement: 30,
    unit: "refleksi",
  },
];

type Achievement = (typeof achievements)[number];

export default function BadgesScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    total?: string;
    streak?: string;
  }>();

  const total = Number(params.total || 0);
  const streak = Number(params.streak || 0);

  const [selectedBadge, setSelectedBadge] = useState<Achievement | null>(null);

  function getProgress(badge: Achievement) {
    if (badge.id === "seven") return streak;
    if (badge.id === "community") return 0;
    return total;
  }

  function isUnlocked(badge: Achievement) {
    return getProgress(badge) >= badge.requirement;
  }

  const unlockedCount = achievements.filter(isUnlocked).length;
  const featured = achievements[1];
  const featuredProgress = Math.min(streak, featured.requirement);
  const featuredPercent = (featuredProgress / featured.requirement) * 100;

  const selectedProgress = selectedBadge
    ? Math.min(getProgress(selectedBadge), selectedBadge.requirement)
    : 0;

  const selectedPercent = selectedBadge
    ? (selectedProgress / selectedBadge.requirement) * 100
    : 0;

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={CREAM} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>‹</Text>
          </Pressable>

          <Text style={styles.title}>Badges</Text>
          <Text style={styles.infoIcon}>ⓘ</Text>
        </View>

        <View style={styles.featuredCard}>
          <Text style={styles.sparkle}>✦　✧　✦</Text>

          <View style={styles.featuredBadge}>
            <Text style={styles.featuredEmoji}>🛡️</Text>
            <Text style={styles.featuredHeart}>♥</Text>
          </View>

          <Text style={styles.featuredTitle}>Refleksi 7 Hari</Text>

          <Text style={styles.featuredDescription}>
            {streak >= 7
              ? "Selamat! Kamu berhasil melakukan refleksi selama 7 hari berturut-turut."
              : "Terus luangkan waktu untuk memahami perasaanmu setiap hari."}
          </Text>

          <View style={styles.progressTrack}>
            <View
              style={[styles.progressFill, { width: `${featuredPercent}%` }]}
            />
          </View>

          <Text style={styles.progressText}>
            {featuredProgress}/7 hari streak
          </Text>
        </View>

        <View style={styles.collectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Daftar Badge</Text>
            <Text style={styles.sectionDescription}>
              Ketuk badge untuk melihat detail pencapaiannya.
            </Text>
          </View>

          <Text style={styles.collectionCount}>
            {unlockedCount}/{achievements.length}
          </Text>
        </View>

        <View style={styles.badgeGrid}>
          {achievements.map((badge) => {
            const unlocked = isUnlocked(badge);
            const progress = Math.min(
              getProgress(badge),
              badge.requirement
            );

            return (
              <Pressable
                key={badge.id}
                onPress={() => setSelectedBadge(badge)}
                style={[
                  styles.badgeItem,
                  unlocked && styles.badgeUnlocked,
                ]}
                accessibilityRole="button"
                accessibilityLabel={`Detail badge ${badge.title}`}
              >
                {unlocked && <Text style={styles.checkMark}>✓</Text>}

                <View
                  style={[
                    styles.badgeCircle,
                    !unlocked && styles.badgeLocked,
                  ]}
                >
                  <Text style={styles.badgeEmoji}>{badge.emoji}</Text>
                </View>

                <Text style={styles.badgeName}>{badge.title}</Text>

                <Text style={styles.badgeDescription}>
                  {unlocked
                    ? "Berhasil dibuka!"
                    : `${progress}/${badge.requirement} ${badge.unit}`}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>Perjalananmu 💙</Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{total}</Text>
              <Text style={styles.statLabel}>Total Refleksi</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{streak}</Text>
              <Text style={styles.statLabel}>Streak Saat Ini</Text>
            </View>
          </View>
        </View>

        <Text style={styles.footer}>
          Tidak perlu terburu-buru. Setiap pencapaian dimulai dari satu langkah kecil.
        </Text>
      </ScrollView>

      {/* Badge preview modal */}
      <Modal
        visible={selectedBadge !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedBadge(null)}
      >
        <View style={styles.modalOverlay}>
          {selectedBadge && (
            <View style={styles.modalCard}>
              <Pressable
                style={styles.closeButton}
                onPress={() => setSelectedBadge(null)}
              >
                <Text style={styles.closeText}>×</Text>
              </Pressable>

              <Text style={styles.modalEyebrow}>
                {isUnlocked(selectedBadge)
                  ? "ACHIEVEMENT UNLOCKED"
                  : "BADGE PREVIEW"}
              </Text>

              <View
                style={[
                  styles.modalBadge,
                  !isUnlocked(selectedBadge) && styles.modalBadgeLocked,
                ]}
              >
                <Text style={styles.modalEmoji}>
                  {selectedBadge.emoji}
                </Text>
              </View>

              <Text style={styles.modalTitle}>
                {selectedBadge.title}
              </Text>

              <Text style={styles.modalDescription}>
                {selectedBadge.detail}
              </Text>

              <View style={styles.requirementCard}>
                <Text style={styles.requirementLabel}>
                  SYARAT PENCAPAIAN
                </Text>

                <Text style={styles.requirementText}>
                  {selectedBadge.requirement} {selectedBadge.unit}
                </Text>

                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${selectedPercent}%` },
                    ]}
                  />
                </View>

                <Text style={styles.progressText}>
                  {selectedProgress}/{selectedBadge.requirement}{" "}
                  {selectedBadge.unit}
                </Text>
              </View>

              <View
                style={[
                  styles.statusPill,
                  isUnlocked(selectedBadge)
                    ? styles.statusUnlocked
                    : styles.statusLocked,
                ]}
              >
                <Text style={styles.statusText}>
                  {isUnlocked(selectedBadge)
                    ? "✓ Berhasil dibuka!"
                    : "🔒 Belum terbuka"}
                </Text>
              </View>

              <Pressable
                style={styles.doneButton}
                onPress={() => setSelectedBadge(null)}
              >
                <Text style={styles.doneButtonText}>Mengerti</Text>
              </Pressable>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: CREAM },
  content: { padding: 20, paddingBottom: 40 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  backButton: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: "#EAF5FC",
    alignItems: "center",
    justifyContent: "center",
  },
  backText: { fontSize: 30, color: BLUE, marginTop: -4 },
  title: { color: DARK_BLUE, fontSize: 21, fontWeight: "800" },
  infoIcon: { color: BLUE, fontSize: 22 },
  featuredCard: {
    backgroundColor: "#F0F4FF",
    borderRadius: 23,
    padding: 20,
    alignItems: "center",
    marginBottom: 27,
    borderWidth: 1,
    borderColor: "#E1E8F7",
  },
  sparkle: { color: "#E5B94E", fontSize: 20, marginBottom: 12 },
  featuredBadge: {
    width: 135,
    height: 135,
    borderRadius: 45,
    backgroundColor: "#D9EBFA",
    borderWidth: 5,
    borderColor: "#F7D77B",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  featuredEmoji: { fontSize: 75 },
  featuredHeart: {
    position: "absolute",
    color: "#FFFFFF",
    fontSize: 27,
    top: 48,
  },
  featuredTitle: {
    color: DARK_BLUE,
    fontSize: 20,
    fontWeight: "900",
    marginTop: 17,
    backgroundColor: "#FFF0C7",
    paddingHorizontal: 24,
    paddingVertical: 9,
    borderRadius: 22,
  },
  featuredDescription: {
    color: "#55728A",
    fontSize: 12,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 12,
    marginBottom: 17,
  },
  progressTrack: {
    width: "100%",
    height: 9,
    backgroundColor: "#DDE5F3",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: 9,
    backgroundColor: "#3984B8",
    borderRadius: 10,
  },
  progressText: {
    color: BLUE,
    fontWeight: "800",
    fontSize: 11,
    marginTop: 9,
  },
  collectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  sectionTitle: { color: DARK_BLUE, fontSize: 18, fontWeight: "800" },
  sectionDescription: { color: "#718293", fontSize: 11, marginTop: 5 },
  collectionCount: { color: BLUE, fontSize: 13, fontWeight: "800" },
  badgeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 13,
  },
  badgeItem: {
    width: "31.5%",
    minHeight: 150,
    backgroundColor: "#F2F4F5",
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    padding: 9,
    borderWidth: 1,
    borderColor: "#E4E9EC",
    position: "relative",
  },
  badgeUnlocked: { backgroundColor: "#FFF9E9", borderColor: "#F1D27B" },
  badgeCircle: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: "#DCEBFA",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 9,
  },
  badgeLocked: { backgroundColor: "#E4E8E9", opacity: 0.55 },
  badgeEmoji: { fontSize: 37 },
  badgeName: {
    color: DARK_BLUE,
    fontSize: 10,
    fontWeight: "800",
    textAlign: "center",
  },
  badgeDescription: {
    color: "#718293",
    fontSize: 9,
    textAlign: "center",
    marginTop: 5,
  },
  checkMark: {
    position: "absolute",
    top: 7,
    right: 8,
    color: "#FFFFFF",
    backgroundColor: "#E9B83E",
    overflow: "hidden",
    borderRadius: 10,
    width: 19,
    height: 19,
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 12,
    fontWeight: "900",
    zIndex: 1,
  },
  statsCard: {
    backgroundColor: "#EAF5FC",
    borderRadius: 19,
    padding: 18,
    marginTop: 25,
  },
  statsTitle: {
    color: DARK_BLUE,
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 16,
  },
  statsRow: { flexDirection: "row", alignItems: "center" },
  statItem: { flex: 1, alignItems: "center" },
  statNumber: { color: BLUE, fontSize: 25, fontWeight: "900" },
  statLabel: { color: "#55728A", fontSize: 11, marginTop: 5 },
  statDivider: { width: 1, height: 40, backgroundColor: "#C5DAE8" },
  footer: {
    textAlign: "center",
    color: "#8295A3",
    fontSize: 11,
    lineHeight: 18,
    marginTop: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(16, 39, 61, 0.55)",
    justifyContent: "center",
    alignItems: "center",
    padding: 22,
  },
  modalCard: {
    width: "100%",
    backgroundColor: "#FFFCF5",
    borderRadius: 25,
    padding: 23,
    alignItems: "center",
  },
  closeButton: {
    position: "absolute",
    top: 10,
    right: 15,
    zIndex: 2,
    paddingHorizontal: 8,
  },
  closeText: { fontSize: 30, color: "#718293" },
  modalEyebrow: {
    color: "#5287AD",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.5,
    marginTop: 12,
    marginBottom: 18,
  },
  modalBadge: {
    width: 112,
    height: 112,
    borderRadius: 38,
    backgroundColor: "#D9EBFA",
    borderWidth: 4,
    borderColor: "#F7D77B",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBadgeLocked: { opacity: 0.65, borderColor: "#D5DDE2" },
  modalEmoji: { fontSize: 65 },
  modalTitle: {
    color: DARK_BLUE,
    fontSize: 21,
    fontWeight: "900",
    marginTop: 17,
  },
  modalDescription: {
    color: "#55728A",
    fontSize: 12,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 9,
    marginBottom: 18,
  },
  requirementCard: {
    width: "100%",
    backgroundColor: "#EAF5FC",
    padding: 15,
    borderRadius: 16,
  },
  requirementLabel: {
    color: "#5287AD",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.2,
  },
  requirementText: {
    color: DARK_BLUE,
    fontSize: 14,
    fontWeight: "800",
    marginTop: 8,
    marginBottom: 12,
  },
  statusPill: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 20,
    marginTop: 17,
  },
  statusUnlocked: { backgroundColor: "#E2F3E9" },
  statusLocked: { backgroundColor: "#F0F1F2" },
  statusText: { color: DARK_BLUE, fontSize: 12, fontWeight: "800" },
  doneButton: {
    backgroundColor: BLUE,
    width: "100%",
    paddingVertical: 14,
    borderRadius: 23,
    alignItems: "center",
    marginTop: 19,
  },
  doneButtonText: { color: "#FFFFFF", fontSize: 13, fontWeight: "800" },
});
