
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

type Message = {
  id: string;
  sender: string;
  text: string;
  kind: "peer" | "me" | "ai";
};

function getMetaReply(message: string) {
  const text = message.toLowerCase();

  if (text.includes("hijau") && text.includes("merah")) {
    return "Aku vote hijau! 💚 Tapi merah juga bisa terlihat berani dan standout. Pilih yang paling bikin kamu nyaman, ya. Kalau masih bingung, spinwheel juga sah wkwk.";
  }

  if (
    text.includes("sedih") ||
    text.includes("curhat") ||
    text.includes("cerita")
  ) {
    return "Aku ikut mendengarkan, ya. 💙 Sepertinya ini cukup berarti buat kalian. Mau cerita sedikit lagi tentang apa yang terjadi?";
  }

  if (
    text.includes("pilih") ||
    text.includes("menurutmu") ||
    text.includes("gimana")
  ) {
    return "Hmm, kalau aku boleh ikut voting, aku akan mempertimbangkan mana yang paling cocok dengan situasinya. Kalian sendiri lebih condong ke pilihan yang mana? 👀";
  }

  return "Aku ikut nimbrung! 👋 Dari obrolan kalian, mungkin kita bisa melihat ini dari sudut pandang lain juga. Apa yang paling penting buat kalian dalam situasi ini?";
}

export default function PeerChatScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    id?: string;
    type?: string;
    name?: string;
  }>();

  const roomName = params.name || "Ruang Obrolan";
  const isRoom = params.type !== "peer";

  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: isRoom ? "Nadia" : roomName,
      text: isRoom
        ? "Hai semuanya! Ada yang mau ngobrol hari ini? 💙"
        : "Hai! Senang kenalan sama kamu. Lagi ngapain?",
      kind: "peer",
    },
  ]);

  function sendMessage() {
    const text = draft.trim();
    if (!text) return;

    const userMessage: Message = {
      id: `${Date.now()}-me`,
      sender: "Kamu",
      text,
      kind: "me",
    };

    setMessages((current) => [...current, userMessage]);
    setDraft("");

    // Demo only: a scripted AI joins when someone mentions @Meta.
    if (/@meta\b/i.test(text)) {
      const reply: Message = {
        id: `${Date.now()}-ai`,
        sender: "Meta · AI",
        text: getMetaReply(text.replace(/@meta\b/gi, "").trim()),
        kind: "ai",
      };

      setTimeout(() => {
        setMessages((current) => [...current, reply]);
      }, 450);
    }
  }

  function resetChat() {
    setMessages([]);
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 8 : 0}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#FFFCF5" />

      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹</Text>
        </Pressable>

        <View style={styles.headerAvatar}>
          <Text style={styles.headerEmoji}>{isRoom ? "☁️" : "🌷"}</Text>
        </View>

        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>{roomName}</Text>
          <Text style={styles.headerSubtitle}>
            {isRoom ? "Ruang komunitas · Demo" : "Teman sebaya · Demo"}
          </Text>
        </View>

        <Pressable onPress={resetChat} style={styles.resetButton}>
          <Text style={styles.resetText}>↻</Text>
        </Pressable>
      </View>

      <View style={styles.aiNotice}>
        <Text style={styles.aiNoticeText}>
          ✨ Panggil AI dengan mengetik @Meta. AI hanya ikut saat dipanggil.
        </Text>
      </View>

      <ScrollView
        style={styles.messagesArea}
        contentContainerStyle={styles.messagesContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.dateLabel}>AWAL PERCAKAPAN</Text>

        {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.messageRow,
              message.kind === "me" && styles.myMessageRow,
            ]}
          >
            <View
              style={[
                styles.bubble,
                message.kind === "me" && styles.myBubble,
                message.kind === "ai" && styles.aiBubble,
              ]}
            >
              {message.kind !== "me" && (
                <Text
                  style={[
                    styles.sender,
                    message.kind === "ai" && styles.aiSender,
                  ]}
                >
                  {message.kind === "ai" ? "✦ " : ""}
                  {message.sender}
                </Text>
              )}

              <Text
                style={[
                  styles.messageText,
                  message.kind === "me" && styles.myMessageText,
                ]}
              >
                {message.text}
              </Text>

              {message.kind === "ai" && (
                <Text style={styles.aiCaption}>Balasan AI simulasi</Text>
              )}
            </View>
          </View>
        ))}

        <Text style={styles.demoDisclaimer}>
          Prototipe: pesan hanya tersimpan sementara di layar ini. Belum
          dikirim ke pengguna lain.
        </Text>
      </ScrollView>

      <View style={styles.composerArea}>
        <Text style={styles.composerHint}>
          Coba: @Meta pilih hijau atau merah?
        </Text>

        <View style={styles.composer}>
          <TextInput
            style={styles.input}
            placeholder="Tulis pesan..."
            placeholderTextColor="#8A9AAA"
            value={draft}
            onChangeText={setDraft}
            multiline
            maxLength={1000}
          />

          <Pressable
            onPress={sendMessage}
            style={[styles.sendButton, !draft.trim() && styles.sendDisabled]}
            accessibilityRole="button"
            accessibilityLabel="Kirim pesan"
          >
            <Text style={styles.sendText}>➤</Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFCF5" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#E9EFF3",
    gap: 10,
  },
  backButton: {
    width: 35,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  backText: { fontSize: 32, color: "#15558B", marginTop: -4 },
  headerAvatar: {
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: "#DDF1FC",
    alignItems: "center",
    justifyContent: "center",
  },
  headerEmoji: { fontSize: 23 },
  headerInfo: { flex: 1 },
  headerTitle: { fontSize: 16, fontWeight: "800", color: "#103D70" },
  headerSubtitle: { fontSize: 11, color: "#718293", marginTop: 3 },
  resetButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#EAF5FC",
    alignItems: "center",
    justifyContent: "center",
  },
  resetText: { color: "#15558B", fontSize: 24 },
  aiNotice: {
    marginHorizontal: 15,
    marginTop: 12,
    padding: 12,
    borderRadius: 13,
    backgroundColor: "#EAF5FC",
  },
  aiNoticeText: { color: "#15558B", fontSize: 12, lineHeight: 18 },
  messagesArea: { flex: 1 },
  messagesContent: { padding: 16, paddingBottom: 24 },
  dateLabel: {
    textAlign: "center",
    fontSize: 10,
    letterSpacing: 1.3,
    color: "#91A1AD",
    marginVertical: 15,
  },
  messageRow: { alignItems: "flex-start", marginBottom: 13 },
  myMessageRow: { alignItems: "flex-end" },
  bubble: {
    maxWidth: "87%",
    backgroundColor: "#EAF5FC",
    padding: 13,
    borderRadius: 17,
    borderTopLeftRadius: 5,
  },
  myBubble: {
    backgroundColor: "#15558B",
    borderTopLeftRadius: 17,
    borderTopRightRadius: 5,
  },
  aiBubble: {
    backgroundColor: "#F0EAFB",
    borderTopLeftRadius: 5,
    borderWidth: 1,
    borderColor: "#E3D8F5",
  },
  sender: {
    fontSize: 11,
    fontWeight: "800",
    color: "#15558B",
    marginBottom: 6,
  },
  aiSender: { color: "#7653A6" },
  messageText: { fontSize: 14, lineHeight: 21, color: "#24465F" },
  myMessageText: { color: "#FFFFFF" },
  aiCaption: { fontSize: 10, color: "#876EAA", marginTop: 8 },
  demoDisclaimer: {
    fontSize: 11,
    lineHeight: 17,
    textAlign: "center",
    color: "#91A1AD",
    marginTop: 15,
    paddingHorizontal: 12,
  },
  composerArea: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: Platform.OS === "android" ? 12 : 18,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E9EFF3",
  },
  composerHint: { fontSize: 11, color: "#8A9AAA", marginBottom: 8 },
  composer: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#F0F6FA",
    borderRadius: 18,
    paddingLeft: 14,
    paddingRight: 6,
    paddingVertical: 5,
  },
  input: {
    flex: 1,
    color: "#103D70",
    fontSize: 14,
    maxHeight: 110,
    minHeight: 40,
    paddingTop: 10,
    paddingBottom: 8,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: "#15558B",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  sendDisabled: { opacity: 0.5 },
  sendText: { color: "#FFFFFF", fontSize: 19 },
});
