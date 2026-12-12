
import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  StyleSheet,
  StatusBar,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";

const BLUE = "#15558B";
const DARK_BLUE = "#103D70";
const CREAM = "#FFFCF5";
const MUTED = "#55728A";
const STORAGE_KEY = "@mindcare_reflections_v1";

const moods = [
  { label: "Senang", emoji: "😊", color: "#FFF0D9" },
  { label: "Tenang", emoji: "😌", color: "#E2F3E9" },
  { label: "Biasa saja", emoji: "😐", color: "#E7EFFB" },
  { label: "Sedih", emoji: "😢", color: "#EDE8FA" },
  { label: "Berat", emoji: "🥺", color: "#F9E5E9" },
];

type Reflection = {
  mood: string;
  note: string;
};

type ReflectionMap = Record<string, Reflection>;

function dateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getWeekDates() {
  const today = new Date();
  const monday = new Date(today);
  const day = today.getDay();
  monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1));

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });
}

function sameDay(a: Date, b: Date) {
  return dateKey(a) === dateKey(b);
}

export default function ReflectionLogScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ mood?: string }>();

  const today = new Date();
  const todayKey = dateKey(today);

  const [reflections, setReflections] = useState<ReflectionMap>({});
  const [storageLoaded, setStorageLoaded] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedMood, setSelectedMood] = useState("");
  const [note, setNote] = useState("");

  const weekDates = useMemo(() => getWeekDates(), []);
  const selectedKey = dateKey(selectedDate);
  const selectedReflection = reflections[selectedKey];
  const isToday = selectedKey === todayKey;
  const isLocked = Boolean(selectedReflection);
  const isReadOnly = !isToday;
  const dayNames = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

  // Load saved reflections from this device.
  useEffect(() => {
    async function loadReflections() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          setReflections(JSON.parse(saved));
        }
      } catch {
        Alert.alert("Data tidak dapat dimuat", "Silakan coba buka halaman ini kembali.");
      } finally {
        setStorageLoaded(true);
      }
    }

    loadReflections();
  }, []);

  // Save changes locally after initial loading.
  useEffect(() => {
    if (!storageLoaded) return;

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(reflections)).catch(() => {
      Alert.alert("Gagal menyimpan", "Refleksi belum berhasil disimpan di perangkat.");
    });
  }, [reflections, storageLoaded]);

  // Keep the mood passed from Home as the initial selection for today.
  useEffect(() => {
    if (!storageLoaded) return;

    if (params.mood && moods.some((m) => m.label === params.mood)) {
      if (!reflections[todayKey]) {
        setSelectedMood(params.mood);
      }
    }
  }, [storageLoaded]);

  // Load the selected day's saved entry into the display.
  useEffect(() => {
    if (selectedReflection) {
      setSelectedMood(selectedReflection.mood);
      setNote(selectedReflection.note);
    } else if (isToday) {
      setSelectedMood(
        params.mood && moods.some((m) => m.label === params.mood)
          ? params.mood
          : ""
      );
      setNote("");
    } else {
      setSelectedMood("");
      setNote("");
    }
  }, [selectedKey, reflections]);

  const totalReflections = Object.keys(reflections).length;

  const streak = useMemo(() => {
    let count = 0;
    const cursor = new Date();

    while (reflections[dateKey(cursor)]) {
      count++;
      cursor.setDate(cursor.getDate() - 1);
    }

    return count;
  }, [reflections]);

  function selectCalendarDay(date: Date) {
    const key = dateKey(date);
    const record = reflections[key];

    if (dateKey(date) > todayKey) {
      Alert.alert("Belum tersedia", "Kamu belum bisa membuka tanggal yang akan datang.");
      return;
    }

    if (!sameDay(date, today) && !record) {
      Alert.alert(
        "Tidak ada refleksi",
        "Tanggal ini tidak memiliki catatan refleksi. Refleksi hanya dapat dibuat pada hari yang sedang berlangsung."
      );
      return;
    }

    setSelectedDate(new Date(date));
  }

  function submitReflection() {
    if (!isToday) {
      Alert.alert("Mode ulasan", "Catatan hari sebelumnya hanya dapat dilihat.");
      return;
    }

    if (isLocked) {
      Alert.alert("Refleksi terkunci", "Refleksi hari ini sudah disimpan dan tidak dapat diubah.");
      return;
    }

    if (!selectedMood) {
      Alert.alert("Pilih perasaanmu", "Pilih satu emote yang mewakili perasaanmu hari ini.");
      return;
    }

    const newRecord = {
      mood: selectedMood,
      note: note.trim(),
    };

    setReflections((current) => ({
      ...current,
      [todayKey]: newRecord,
    }));

    Alert.alert(
      "Refleksi tersimpan 💙",
      "Terima kasih sudah meluangkan waktu untuk memahami dirimu hari ini."
    );
  }

  function openBadges() {
    router.push({
      pathname: "/badges",
      params: {
        total: String(totalReflections),
        streak: String(streak),
      },
    });
  }

  const selectedMoodInfo = moods.find((m) => m.label === selectedMood);

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={CREAM} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>‹</Text>
          </Pressable>
          <View style={styles.headerText}>
            <Text style={styles.eyebrow}>MINDCARE AI</Text>
            <Text style={styles.title}>Reflection Log</Text>
          </View>
          <Text style={styles.headerIcon}>♡</Text>
        </View>

        <View style={styles.introCard}>
          <Text style={styles.introTitle}>
            {isToday ? "Bagaimana perasaanmu hari ini?" : "Catatan refleksimu"}
          </Text>
          <Text style={styles.introDescription}>
            {isToday
              ? "Luangkan waktu sejenak untuk mengenali apa yang sedang kamu rasakan. Tidak ada jawaban yang salah."
              : `Melihat kembali catatan tanggal ${selectedDate.toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}.`}
          </Text>
        </View>

        {!isToday && (
          <View style={styles.readOnlyBanner}>
            <Text style={styles.readOnlyText}>🔒 Mode ulasan — catatan ini tidak dapat diubah.</Text>
          </View>
        )}

        <Text style={styles.sectionTitle}>Pilih perasaanmu</Text>

        <View style={styles.moodGrid}>
          {moods.map((mood) => {
            const active = selectedMood === mood.label;

            return (
              <Pressable
                key={mood.label}
                disabled={isLocked || isReadOnly}
                onPress={() => setSelectedMood(mood.label)}
                style={[
                  styles.moodOption,
                  { backgroundColor: mood.color },
                  active && styles.moodSelected,
                  (isLocked || isReadOnly) && styles.disabledControl,
                ]}
              >
                <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                <Text style={styles.moodLabel}>{mood.label}</Text>
                {active && <Text style={styles.selectedMark}>✓</Text>}
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Ceritakan sedikit tentang harimu</Text>
        <Text style={styles.sectionDescription}>
          {isLocked || isReadOnly
            ? "Ini adalah catatan refleksi yang telah tersimpan."
            : "Kamu boleh menulis sebanyak atau sesedikit yang kamu mau."}
        </Text>

        <TextInput
          style={[
            styles.noteInput,
            (isLocked || isReadOnly) && styles.lockedInput,
          ]}
          placeholder="Apa yang terjadi hari ini? Apa yang kamu rasakan?"
          placeholderTextColor="#91A1AD"
          value={note}
          onChangeText={setNote}
          multiline
          editable={!isLocked && !isReadOnly}
          textAlignVertical="top"
          maxLength={1000}
        />

        <Text style={styles.characterCount}>{note.length}/1000</Text>

        {isToday && (
          <Pressable
            style={[styles.submitButton, isLocked && styles.lockedButton]}
            onPress={submitReflection}
            disabled={isLocked || !storageLoaded}
          >
            <Text style={styles.submitText}>
              {isLocked ? "✓ Refleksi Tersimpan" : "Simpan Refleksi →"}
            </Text>
          </Pressable>
        )}

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Refleksi Minggu Ini</Text>
            <Text style={styles.sectionDescription}>
              Ketuk tanggal untuk melihat catatan yang tersedia.
            </Text>
          </View>
          <Text style={styles.weekCount}>
            {weekDates.filter((date) => reflections[dateKey(date)]).length} dari 7
          </Text>
        </View>

        <View style={styles.weekCard}>
          <View style={styles.weekRow}>
            {weekDates.map((date, index) => {
              const key = dateKey(date);
              const completed = Boolean(reflections[key]);
              const isSelected = key === selectedKey;
              const isFuture = key > todayKey;
              const unavailable = !completed && !sameDay(date, today);

              return (
                <Pressable
                  key={key}
                  style={styles.dayColumn}
                  onPress={() => selectCalendarDay(date)}
                  accessibilityRole="button"
                  accessibilityLabel={`${dayNames[index]} ${date.getDate()}${completed ? ", refleksi tersedia" : ", tidak tersedia"}`}
                >
                  <Text style={styles.dayName}>{dayNames[index]}</Text>
                  <View
                    style={[
                      styles.dayCircle,
                      completed && styles.dayCompleted,
                      isSelected && styles.dayToday,
                      (isFuture || unavailable) && styles.dayFuture,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayNumber,
                        completed && styles.dayNumberCompleted,
                      ]}
                    >
                      {completed ? "✓" : date.getDate()}
                    </Text>
                  </View>
                  <Text style={styles.dayStatus}>
                    {completed ? "Tersimpan" : sameDay(date, today) ? "Hari ini" : ""}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${
                    (weekDates.filter((date) => reflections[dateKey(date)]).length / 7) *
                    100
                  }%`,
                },
              ]}
            />
          </View>

          <Text style={styles.progressCaption}>
            Setiap refleksi adalah langkah kecil untuk memahami dirimu.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Ringkasan Aktivitas</Text>
          <Text style={styles.todayLabel}>Hari ini</Text>
        </View>

        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryIcon}>◷</Text>
            <Text style={styles.summaryLabel}>Total Refleksi</Text>
            <Text style={styles.summaryNumber}>{totalReflections}</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryIcon}>🔥</Text>
            <Text style={styles.summaryLabel}>Streak Saat Ini</Text>
            <Text style={styles.summaryNumber}>{streak} hari</Text>
          </View>
        </View>

        <View style={styles.dashboardCard}>
          <Text style={styles.dashboardEyebrow}>DASHBOARD HARI INI</Text>
          <Text style={styles.dashboardTitle}>
            {todayReflectionTitle(reflections[todayKey])}
          </Text>
          {reflections[todayKey] ? (
            <>
              <Text style={styles.dashboardMood}>
                {moods.find((m) => m.label === reflections[todayKey].mood)?.emoji}{" "}
                {reflections[todayKey].mood}
              </Text>
              <Text style={styles.dashboardNote}>
                {reflections[todayKey].note || "Tidak ada catatan tambahan."}
              </Text>
            </>
          ) : (
            <Text style={styles.dashboardNote}>
              Belum ada refleksi hari ini. Kamu masih punya waktu untuk mengenali perasaanmu.
            </Text>
          )}
        </View>

        <Pressable style={styles.badgeButton} onPress={openBadges}>
          <View style={styles.badgeIcon}>
            <Text style={{ fontSize: 25 }}>🏅</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.badgeTitle}>Pencapaian & Badges</Text>
            <Text style={styles.badgeDescription}>
              Lihat perjalanan dan pencapaian kecilmu.
            </Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </Pressable>

        <Text style={styles.disclaimer}>
          Refleksi ini bersifat pribadi dalam prototipe. Tidak digunakan untuk diagnosis atau penilaian klinis.
        </Text>
      </ScrollView>
    </View>
  );
}

function todayReflectionTitle(reflection?: Reflection) {
  return reflection
    ? "Kamu sudah meluangkan waktu untuk dirimu 💙"
    : "Bagaimana perjalananmu hari ini?";
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: CREAM },
  content: { padding: 22, paddingBottom: 40 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 22, gap: 12 },
  backButton: { width: 40, height: 40, borderRadius: 14, backgroundColor: "#EAF5FC", alignItems: "center", justifyContent: "center" },
  backText: { fontSize: 30, color: BLUE, marginTop: -4 },
  headerText: { flex: 1 },
  eyebrow: { color: "#5287AD", fontSize: 10, fontWeight: "800", letterSpacing: 1.6 },
  title: { color: DARK_BLUE, fontSize: 23, fontWeight: "800" },
  headerIcon: { color: BLUE, fontSize: 30 },
  introCard: { backgroundColor: "#DDF1FC", borderRadius: 20, padding: 19, marginBottom: 20 },
  introTitle: { color: DARK_BLUE, fontSize: 19, fontWeight: "800", marginBottom: 8 },
  introDescription: { color: "#42657E", fontSize: 13, lineHeight: 20 },
  readOnlyBanner: { backgroundColor: "#FFF1D9", padding: 12, borderRadius: 12, marginBottom: 18 },
  readOnlyText: { color: "#79531F", fontSize: 12, fontWeight: "600" },
  sectionTitle: { color: DARK_BLUE, fontSize: 17, fontWeight: "800", marginBottom: 7 },
  sectionDescription: { color: MUTED, fontSize: 12, lineHeight: 18, marginBottom: 13 },
  moodGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", gap: 9, marginBottom: 25 },
  moodOption: { width: "18.5%", minWidth: 55, flexGrow: 1, borderRadius: 15, paddingVertical: 13, alignItems: "center", borderWidth: 2, borderColor: "transparent", position: "relative" },
  moodSelected: { borderColor: BLUE },
  moodEmoji: { fontSize: 25, marginBottom: 7 },
  moodLabel: { fontSize: 10, color: DARK_BLUE, fontWeight: "700" },
  selectedMark: { position: "absolute", top: 3, right: 6, color: BLUE, fontSize: 11, fontWeight: "900" },
  disabledControl: { opacity: 0.65 },
  noteInput: { backgroundColor: "#FFFFFF", borderRadius: 16, borderWidth: 1, borderColor: "#DCE7EC", minHeight: 125, padding: 15, color: DARK_BLUE, fontSize: 13, lineHeight: 20 },
  lockedInput: { backgroundColor: "#EDF1F3", color: "#718293", opacity: 0.75 },
  characterCount: { textAlign: "right", color: "#91A1AD", fontSize: 10, marginTop: 6, marginBottom: 15 },
  submitButton: { backgroundColor: BLUE, paddingVertical: 15, borderRadius: 25, alignItems: "center", marginBottom: 30 },
  lockedButton: { backgroundColor: "#80A7C1" },
  submitText: { color: "#FFFFFF", fontSize: 14, fontWeight: "800" },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 13 },
  weekCount: { color: BLUE, fontWeight: "800", fontSize: 13 },
  weekCard: { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 15, borderWidth: 1, borderColor: "#E7EEF2", marginBottom: 27 },
  weekRow: { flexDirection: "row", justifyContent: "space-between" },
  dayColumn: { alignItems: "center", flex: 1 },
  dayName: { color: MUTED, fontSize: 10, marginBottom: 10 },
  dayCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#F0F3F5", alignItems: "center", justifyContent: "center" },
  dayCompleted: { backgroundColor: "#3984B8" },
  dayToday: { borderWidth: 1.5, borderColor: BLUE },
  dayFuture: { opacity: 0.3 },
  dayNumber: { color: DARK_BLUE, fontSize: 11, fontWeight: "700" },
  dayNumberCompleted: { color: "#FFFFFF", fontSize: 14 },
  dayStatus: { color: "#3984B8", fontSize: 8, marginTop: 6, height: 12 },
  progressTrack: { height: 7, backgroundColor: "#E9EFF5", borderRadius: 10, marginTop: 17, overflow: "hidden" },
  progressFill: { height: 7, backgroundColor: "#3984B8", borderRadius: 10 },
  progressCaption: { color: MUTED, fontSize: 10, textAlign: "center", marginTop: 10 },
  todayLabel: { color: "#5287AD", fontSize: 11, fontWeight: "700" },
  summaryRow: { flexDirection: "row", gap: 12, marginBottom: 22 },
  summaryCard: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 17, padding: 15, borderWidth: 1, borderColor: "#E7EEF2" },
  summaryIcon: { fontSize: 21, color: BLUE, marginBottom: 9 },
  summaryLabel: { color: MUTED, fontSize: 11 },
  summaryNumber: { color: DARK_BLUE, fontSize: 22, fontWeight: "800", marginTop: 5 },
  dashboardCard: { backgroundColor: "#EAF5FC", padding: 19, borderRadius: 20, marginBottom: 16 },
  dashboardEyebrow: { color: "#5287AD", fontSize: 10, fontWeight: "800", letterSpacing: 1.3, marginBottom: 9 },
  dashboardTitle: { color: DARK_BLUE, fontSize: 17, fontWeight: "800", lineHeight: 23 },
  dashboardMood: { color: BLUE, fontSize: 16, fontWeight: "800", marginTop: 12 },
  dashboardNote: { color: "#42657E", fontSize: 12, lineHeight: 19, marginTop: 8 },
  badgeButton: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 18, padding: 15, borderWidth: 1, borderColor: "#E7EEF2", gap: 12 },
  badgeIcon: { width: 48, height: 48, borderRadius: 15, backgroundColor: "#FFF1D9", alignItems: "center", justifyContent: "center" },
  badgeTitle: { color: DARK_BLUE, fontSize: 14, fontWeight: "800" },
  badgeDescription: { color: MUTED, fontSize: 11, marginTop: 5 },
  arrow: { color: "#8BA8BD", fontSize: 27 },
  disclaimer: { color: "#91A1AD", textAlign: "center", fontSize: 10, lineHeight: 16, marginTop: 20 },
});
