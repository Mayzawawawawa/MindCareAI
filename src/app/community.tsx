
import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  StatusBar,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";

const rooms = [
  {
    id: "1",
    name: "Ruang Santai",
    description: "Ngobrol ringan, cerita random, dan kenalan baru.",
    members: "128 anggota",
    emoji: "☁️",
    color: "#DDF1FC",
  },
  {
    id: "2",
    name: "Tempat Curhat",
    description: "Ruang untuk berbagi cerita tanpa takut dihakimi.",
    members: "86 anggota",
    emoji: "💙",
    color: "#E6E4FA",
  },
  {
    id: "3",
    name: "Teman Seperjuangan",
    description: "Saling menyemangati dalam hari yang sulit.",
    members: "64 anggota",
    emoji: "🌱",
    color: "#E5F3E7",
  },
];

const peers = [
  {
    id: "nadia",
    name: "Nadia",
    description: "Suka musik, journaling, dan ngobrol santai.",
    emoji: "🌷",
    color: "#F9E5EC",
  },
  {
    id: "arka",
    name: "Arka",
    description: "Di sini kalau kamu butuh teman cerita.",
    emoji: "🌤️",
    color: "#FCECCF",
  },
];

export default function CommunityScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("rooms");
  const [search, setSearch] = useState("");

  const filteredRooms = rooms.filter((room) =>
    room.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredPeers = peers.filter((peer) =>
    peer.name.toLowerCase().includes(search.toLowerCase())
  );

  function openChat(id: string, type: string, name: string) {
    router.push({
      pathname: "/peer-chat",
      params: { id, type, name },
    });
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFCF5" />

      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹</Text>
        </Pressable>

        <View>
          <Text style={styles.eyebrow}>MINDCARE AI</Text>
          <Text style={styles.title}>Temukan Teman 💙</Text>
        </View>
      </View>

      <Text style={styles.subtitle}>
        Kamu tidak harus menghadapi semuanya sendirian.
      </Text>

      <TextInput
        style={styles.search}
        placeholder="Cari komunitas atau teman..."
        placeholderTextColor="#8A9AAA"
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.tabs}>
        <Pressable
          onPress={() => setActiveTab("rooms")}
          style={[styles.tab, activeTab === "rooms" && styles.activeTab]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "rooms" && styles.activeTabText,
            ]}
          >
            Komunitas
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setActiveTab("peers")}
          style={[styles.tab, activeTab === "peers" && styles.activeTab]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "peers" && styles.activeTabText,
            ]}
          >
            Teman sebaya
          </Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === "rooms" ? (
          <>
            <Text style={styles.sectionTitle}>Ruang untukmu</Text>

            {filteredRooms.map((room) => (
              <Pressable
                key={room.id}
                style={styles.card}
                onPress={() => openChat(room.id, "room", room.name)}
              >
                <View style={[styles.avatar, { backgroundColor: room.color }]}>
                  <Text style={styles.emoji}>{room.emoji}</Text>
                </View>

                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{room.name}</Text>
                  <Text style={styles.description}>
                    {room.description}
                  </Text>
                  <Text style={styles.members}>{room.members}</Text>
                </View>

                <Text style={styles.arrow}>›</Text>
              </Pressable>
            ))}

            {filteredRooms.length === 0 && (
              <Text style={styles.empty}>Komunitas tidak ditemukan.</Text>
            )}
          </>
        ) : (
          <>
            <Text style={styles.sectionTitle}>Kenalan baru</Text>

            {filteredPeers.map((peer) => (
              <Pressable
                key={peer.id}
                style={styles.card}
                onPress={() => openChat(peer.id, "peer", peer.name)}
              >
                <View style={[styles.avatar, { backgroundColor: peer.color }]}>
                  <Text style={styles.emoji}>{peer.emoji}</Text>
                </View>

                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{peer.name}</Text>
                  <Text style={styles.description}>
                    {peer.description}
                  </Text>
                  <Text style={styles.members}>Teman sebaya · Demo</Text>
                </View>

                <Text style={styles.arrow}>›</Text>
              </Pressable>
            ))}

            {filteredPeers.length === 0 && (
              <Text style={styles.empty}>Teman tidak ditemukan.</Text>
            )}
          </>
        )}

        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>💙 Ruang yang saling menghargai</Text>
          <Text style={styles.noticeText}>
            Jaga privasi, hormati batasan orang lain, dan hindari membagikan
            informasi pribadi. Fitur komunitas ini masih berupa prototipe.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFCF5",
    paddingTop: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 22,
    gap: 12,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#EAF5FC",
    alignItems: "center",
    justifyContent: "center",
  },
  backText: { fontSize: 32, color: "#15558B", marginTop: -4 },
  eyebrow: {
    fontSize: 11,
    letterSpacing: 2,
    color: "#5287AD",
    fontWeight: "700",
  },
  title: { fontSize: 24, fontWeight: "800", color: "#103D70" },
  subtitle: {
    marginHorizontal: 24,
    marginTop: 14,
    marginBottom: 18,
    fontSize: 14,
    color: "#64798B",
    lineHeight: 21,
  },
  search: {
    marginHorizontal: 22,
    marginBottom: 16,
    backgroundColor: "#F0F6FA",
    borderRadius: 15,
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 14,
    color: "#103D70",
  },
  tabs: {
    flexDirection: "row",
    marginHorizontal: 22,
    backgroundColor: "#EDF2F5",
    padding: 4,
    borderRadius: 14,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 11,
    borderRadius: 11,
  },
  activeTab: { backgroundColor: "#15558B" },
  tabText: { fontWeight: "600", color: "#718293" },
  activeTabText: { color: "#FFFFFF" },
  list: { padding: 22, paddingBottom: 40 },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#103D70",
    marginBottom: 14,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E9EFF3",
  },
  avatar: {
    width: 53,
    height: 53,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },
  emoji: { fontSize: 25 },
  cardContent: { flex: 1 },
  cardTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#103D70",
    marginBottom: 5,
  },
  description: {
    fontSize: 12,
    color: "#667C8D",
    lineHeight: 18,
  },
  members: {
    fontSize: 11,
    color: "#5287AD",
    marginTop: 7,
    fontWeight: "600",
  },
  arrow: { fontSize: 28, color: "#8BA8BD", marginLeft: 6 },
  empty: { color: "#718293", paddingVertical: 20, textAlign: "center" },
  notice: {
    marginTop: 12,
    padding: 16,
    borderRadius: 17,
    backgroundColor: "#EAF5FC",
  },
  noticeTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#15558B",
    marginBottom: 7,
  },
  noticeText: { fontSize: 12, lineHeight: 19, color: "#55758D" },
});
