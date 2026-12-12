
import React, { useEffect, useRef, useState } from "react";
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
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import * as Speech from "expo-speech";

type Message = {
  id: string;
  role: "assistant" | "user";
  text: string;
};

const initialMessage: Message = {
  id: "welcome",
  role: "assistant",
  text: "Hai, aku di sini untuk mendengarkanmu. 💙 Kamu boleh mulai dari mana saja. Apa yang sedang memenuhi pikiranmu hari ini?",
};

function createReply(message: string): string {
  const text = message.toLowerCase();

  if (
    text.includes("sedih") ||
    text.includes("menangis") ||
    text.includes("kecewa")
  ) {
    return "Kedengarannya kamu sedang melalui sesuatu yang berat. Terima kasih sudah mau berbagi denganku. Kamu tidak perlu buru-buru merasa lebih baik. Kalau kamu nyaman, apa yang paling membuatmu merasa seperti ini?";
  }

  if (
    text.includes("cemas") ||
    text.includes("takut") ||
    text.includes("khawatir") ||
    text.includes("panik")
  ) {
    return "Rasanya melelahkan ketika pikiran dipenuhi kekhawatiran, ya. Kita tidak harus menyelesaikan semuanya sekaligus. Coba ambil napas perlahan jika terasa nyaman. Hal apa yang paling mengganggu pikiranmu saat ini?";
  }

  if (
    text.includes("capek") ||
    text.includes("lelah") ||
    text.includes("burnout")
  ) {
    return "Kamu sudah berusaha sejauh ini, dan rasa lelahmu layak diperhatikan. Kamu tidak harus selalu produktif untuk pantas beristirahat. Apa yang paling menguras energimu belakangan ini?";
  }

  if (
    text.includes("sendiri") ||
    text.includes("kesepian") ||
    text.includes("kesepian")
  ) {
    return "Merasa sendirian di tengah banyak hal yang terjadi bisa terasa berat. Aku bisa menemanimu mengeksplorasi perasaan ini lewat percakapan. Adakah sesuatu yang kamu harap orang lain bisa pahami tentang dirimu?";
  }

  return "Terima kasih sudah menceritakan itu kepadaku. Aku ingin memahami pengalamanmu, bukan buru-buru memberi solusi. Bisa ceritakan sedikit lagi tentang bagian yang paling terasa penting bagimu?";
}

export default function CompanionScreen() {
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);

  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [draft, setDraft] = useState("");
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  function speakMessage(message: Message) {
    if (speakingId === message.id) {
      Speech.stop();
      setSpeakingId(null);
      return;
    }

    Speech.stop();
    setSpeakingId(message.id);

    Speech.speak(message.text, {
      language: "id-ID",
      rate: 0.9,
      pitch: 1.0,
      onDone: () => setSpeakingId(null),
      onStopped: () => setSpeakingId(null),
      onError: () => {
        setSpeakingId(null);
        Alert.alert(
          "Suara tidak tersedia",
          "Periksa pengaturan text-to-speech di perangkatmu."
        );
      },
    });
  }

  function sendMessage() {
    const text = draft.trim();

    if (!text) {
      return;
    }

    const userMessage: Message = {
      id: `${Date.now()}-user`,
      role: "user",
      text,
    };

    const reply: Message = {
      id: `${Date.now()}-assistant`,
      role: "assistant",
      text: createReply(text),
    };

    setMessages((previous) => [...previous, userMessage, reply]);
    setDraft("");

    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={0}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#FFFCF5" />

      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
          accessibilityRole="button"
        >
          <Text style={styles.backText}>‹</Text>
        </Pressable>

        <View style={styles.headerCenter}>
          <View style={styles.avatar}>
            <Text style={styles.avatarHeart}>♥</Text>
          </View>
          <View>
            <Text style={styles.headerTitle}>Teman Cerita AI</Text>
            <Text style={styles.headerSubtitle}>Ruang untuk bercerita</Text>
          </View>
        </View>

        <Pressable
          onPress={() => {
            Speech.stop();
            setSpeakingId(null);
            setMessages([initialMessage]);
            setDraft("");
          }}
          accessibilityRole="button"
          accessibilityLabel="Mulai percakapan baru"
          style={styles.resetButton}
        >
          <Text style={styles.resetText}>↻</Text>
        </Pressable>
      </View>

      <View style={styles.notice}>
        <Text style={styles.noticeText}>
          💙 Kamu boleh berbagi sebatas yang membuatmu nyaman.
        </Text>
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.chat}
        contentContainerStyle={styles.chatContent}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() =>
          scrollRef.current?.scrollToEnd({ animated: true })
        }
      >
        <Text style={styles.dateLabel}>RUANG CERITA KAMU</Text>

        {messages.map((message) => {
          const isAssistant = message.role === "assistant";

          return (
            <View
              key={message.id}
              style={[
                styles.messageRow,
                !isAssistant && styles.userMessageRow,
              ]}
            >
              <View
                style={[
                  styles.bubble,
                  isAssistant ? styles.assistantBubble : styles.userBubble,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    !isAssistant && styles.userMessageText,
                  ]}
                >
                  {message.text}
                </Text>

                {isAssistant && (
                  <Pressable
                    style={styles.speakButton}
                    onPress={() => speakMessage(message)}
                    accessibilityRole="button"
                    accessibilityLabel={
                      speakingId === message.id
                        ? "Hentikan suara"
                        : "Dengarkan jawaban"
                    }
                  >
                    <Text style={styles.speakText}>
                      {speakingId === message.id ? "◼ Hentikan suara" : "🔊 Dengarkan"}
                    </Text>
                  </Pressable>
                )}
              </View>
            </View>
          );
        })}

        <Text style={styles.prototypeNote}>
          Prototipe: balasan saat ini menggunakan contoh respons, belum AI
              generatif.
        </Text>
      </ScrollView>

      <View style={styles.composer}>
        <TextInput
          style={styles.input}
          value={draft}
          onChangeText={setDraft}
          placeholder="Ceritakan apa yang kamu rasakan..."
          placeholderTextColor="#8AA0B2"
          multiline
          maxLength={2000}
          accessibilityLabel="Pesan untuk Teman Cerita AI"
        />

        <Pressable
          style={[styles.sendButton, !draft.trim() && styles.sendButtonDisabled]}
          onPress={sendMessage}
          disabled={!draft.trim()}
          accessibilityRole="button"
          accessibilityLabel="Kirim pesan"
        >
          <Text style={styles.sendButtonText}>↑</Text>
        </Pressable>
      </View>

      <Text style={styles.footer}>
        AI bukan pengganti psikolog atau bantuan profesional.
      </Text>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFCF5",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E4EBEF",
  },
  backButton: {
    width: 35,
    justifyContent: "center",
  },
  backText: {
    fontSize: 35,
    color: "#15558B",
  },
  headerCenter: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: "#DDF1FC",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  avatarHeart: {
    fontSize: 24,
    color: "#15558B",
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#103D70",
  },
  headerSubtitle: {
    fontSize: 11,
    color: "#55728A",
    marginTop: 3,
  },
  resetButton: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: "#EEF6FA",
    alignItems: "center",
    justifyContent: "center",
  },
  resetText: {
    fontSize: 25,
    color: "#15558B",
  },
  notice: {
    backgroundColor: "#EAF5FA",
    paddingVertical: 11,
    paddingHorizontal: 16,
  },
  noticeText: {
    fontSize: 11,
    lineHeight: 17,
    textAlign: "center",
    color: "#42657E",
  },
  chat: {
    flex: 1,
  },
  chatContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 20,
  },
  dateLabel: {
    textAlign: "center",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.2,
    color: "#8AA0B2",
    marginBottom: 22,
  },
  messageRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginBottom: 16,
  },
  userMessageRow: {
    justifyContent: "flex-end",
  },
  bubble: {
    maxWidth: "88%",
    padding: 15,
    borderRadius: 19,
  },
  assistantBubble: {
    backgroundColor: "#E6F3FA",
    borderBottomLeftRadius: 5,
  },
  userBubble: {
    backgroundColor: "#15558B",
    borderBottomRightRadius: 5,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 22,
    color: "#173D61",
  },
  userMessageText: {
    color: "#FFFFFF",
  },
  speakButton: {
    alignSelf: "flex-start",
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#C9E1EF",
  },
  speakText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#15558B",
  },
  prototypeNote: {
    fontSize: 10,
    lineHeight: 16,
    textAlign: "center",
    color: "#8AA0B2",
    marginTop: 6,
    marginBottom: 12,
  },
  composer: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E4EBEF",
  },
  input: {
    flex: 1,
    maxHeight: 110,
    minHeight: 46,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#D5E3EA",
    backgroundColor: "#F8FBFC",
    paddingHorizontal: 15,
    paddingTop: 13,
    paddingBottom: 12,
    fontSize: 14,
    color: "#173D61",
  },
  sendButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    marginLeft: 9,
    backgroundColor: "#15558B",
    alignItems: "center",
    justifyContent: "center",
  },
  sendButtonDisabled: {
    opacity: 0.4,
  },
  sendButtonText: {
    color: "#FFFFFF",
    fontSize: 27,
    fontWeight: "700",
  },
  footer: {
    backgroundColor: "#FFFFFF",
    textAlign: "center",
    fontSize: 10,
    lineHeight: 16,
    color: "#71899A",
    paddingHorizontal: 12,
    paddingTop: 5,
    paddingBottom: 9,
  },
});
