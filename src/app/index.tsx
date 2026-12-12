import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  useWindowDimensions,
} from "react-native";
import { useRouter } from "expo-router";

const BLUE = "#15558B";
const DARK_BLUE = "#103D70";
const SKY = "#DDF1FC";
const CREAM = "#FFFCF5";
const TEAL = "#55BDB6";
const TEXT = "#173D61";
const MUTED = "#55728A";

const pages = [
  {
    eyebrow: "SELAMAT DATANG",
    title: "Ruang aman untukmu, kapan saja",
    description:
      "MindCare AI hadir sebagai teman perjalananmu memahami perasaan dan menjaga kesejahteraan emosional.",
    illustration: "welcome",
  },
  {
    eyebrow: "TEMAN CERITA AI",
    title: "Dengarkan, pahami, dukung",
    description:
      "Ceritakan apa yang kamu rasakan. Teman AI akan membantumu berefleksi dan melihat perasaanmu dari sudut pandang baru.",
    illustration: "voice",
  },
  {
    eyebrow: "KAMU TIDAK SENDIRI",
    title: "Terhubung dengan komunitas",
    description:
      "Temukan ruang berbagi dengan teman sebaya yang saling mendengarkan dan menghargai perjalanan masing-masing.",
    illustration: "community",
  },
  {
    eyebrow: "KEAMANANMU PENTING",
    title: "Kesejahteraanmu jadi prioritas",
    description:
      "Privasi, moderasi komunitas, dan dukungan manusia merupakan bagian penting dari pengalaman yang lebih aman.",
    illustration: "safety",
  },
];

function Illustration({ type }: { type: string }) {
  if (type === "welcome") {
    return (
      <View style={styles.artArea}>
        <View style={[styles.cloud, styles.cloudOne]} />
        <View style={[styles.cloud, styles.cloudTwo]} />
        <View style={styles.sun} />
        <View style={styles.hillBack} />
        <View style={styles.hillFront} />
        <View style={styles.plantLeft}>
          <View style={styles.stem} />
          <View style={styles.leafOne} />
          <View style={styles.leafTwo} />
        </View>
        <View style={styles.heartBadge}>
          <Text style={styles.heartText}>♥</Text>
        </View>
      </View>
    );
  }

  if (type === "voice") {
    return (
      <View style={styles.artArea}>
        <View style={styles.blob} />
        <View style={styles.personHead} />
        <View style={styles.personBody} />
        <View style={styles.hairBack} />
        <View style={styles.headphoneBand} />
        <View style={styles.headphoneLeft} />
        <View style={styles.headphoneRight} />
        <View style={styles.micCircle}>
          <Text style={styles.micIcon}>🎙</Text>
        </View>
        <View style={[styles.soundBar, { left: "13%", height: 25 }]} />
        <View style={[styles.soundBar, { left: "20%", height: 42 }]} />
        <View style={[styles.soundBar, { right: "20%", height: 42 }]} />
        <View style={[styles.soundBar, { right: "13%", height: 25 }]} />
      </View>
    );
  }

  if (type === "community") {
    return (
      <View style={styles.artArea}>
        <View style={styles.blob} />
        <View style={[styles.chatBubble, { left: "9%", top: "13%" }]}>
          <Text style={styles.bubbleText}>...</Text>
        </View>
        <View style={[styles.chatBubble, { right: "10%", top: "22%" }]}>
          <Text style={styles.bubbleText}>♡</Text>
        </View>
        <View style={[styles.avatar, styles.avatarOne]}>
          <View style={styles.avatarHair} />
          <View style={styles.avatarFace} />
          <View style={styles.avatarBody} />
        </View>
        <View style={[styles.avatar, styles.avatarTwo]}>
          <View style={styles.avatarHair} />
          <View style={styles.avatarFace} />
          <View style={[styles.avatarBody, { backgroundColor: "#63C6B7" }]} />
        </View>
        <View style={[styles.avatar, styles.avatarThree]}>
          <View style={styles.avatarHair} />
          <View style={styles.avatarFace} />
          <View style={[styles.avatarBody, { backgroundColor: "#F2C47B" }]} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.artArea}>
      <View style={styles.blob} />
      <View style={styles.shieldOuter}>
        <View style={styles.shieldInner}>
          <Text style={styles.shieldHeart}>♥</Text>
        </View>
      </View>
      <View style={[styles.leafDecor, { left: "17%", top: "47%" }]} />
      <View style={[styles.leafDecor, { right: "16%", top: "35%" }]} />
      <View style={[styles.leafDecor, { left: "26%", top: "65%" }]} />
      <View style={[styles.leafDecor, { right: "26%", top: "61%" }]} />
    </View>
  );
}

export default function OnboardingScreen() {
  const [page, setPage] = useState(-1);
  const router = useRouter();
  
  const { width } = useWindowDimensions();

  function goToLogin() {
  router.replace("/login");
}

function nextPage() {
  if (page < pages.length - 1) {
    setPage(page + 1);
  } else {
    goToLogin();
  }
}

function skipOnboarding() {
  goToLogin();
}

  // Splash screen
  if (page === -1) {
    return (
      <View style={styles.splash}>
        <StatusBar barStyle="dark-content" backgroundColor={SKY} />
        <View style={styles.splashSky}>
          <View style={styles.splashLogo}>
            <Text style={styles.splashHeart}>♥</Text>
          </View>
          <Text style={styles.splashTitle}>MindCare AI</Text>
          <Text style={styles.splashTagline}>
            Kamu tidak sendiri.{"\n"}Kita ada di sini, bersama.
          </Text>
        </View>
        <View style={styles.splashLandscape}>
          <View style={styles.splashHillOne} />
          <View style={styles.splashHillTwo} />
          <View style={styles.splashHillThree} />
        </View>
        <Pressable
          style={styles.splashButton}
          onPress={() => setPage(0)}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>Mulai perjalananmu →</Text>
        </Pressable>
      </View>
    );
  }

  const current = pages[page];

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor={CREAM} />

      <View style={styles.topBar}>
        <Pressable
          onPress={() => setPage(page - 1)}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Kembali"
        >
          <Text style={styles.backText}>‹</Text>
        </Pressable>
        <Text style={styles.topBrand}>MindCare AI</Text>
        <Pressable
          onPress={skipOnboarding}
          accessibilityRole="button"
        >
          <Text style={styles.skipText}>Lewati</Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.textBlock}>
          <Text style={styles.eyebrow}>{current.eyebrow}</Text>
          <Text style={styles.title}>{current.title}</Text>
          <Text style={styles.description}>
            {current.description}
          </Text>
        </View>

        <Illustration type={current.illustration} />

        <View style={styles.bottomArea}>
          <View style={styles.dots}>
            {pages.map((item, index) => (
              <Pressable
                key={item.eyebrow}
                onPress={() => setPage(index)}
                accessibilityRole="button"
                accessibilityLabel={`Halaman ${index + 1}`}
                style={[
                  styles.dot,
                  page === index && styles.activeDot,
                ]}
              />
            ))}
          </View>

          <Text style={styles.pageCount}>
            {page + 1} dari {pages.length}
          </Text>

          <Pressable
            style={styles.primaryButton}
            onPress={nextPage}
            accessibilityRole="button"
          >
            <Text style={styles.buttonText}>
              {page === pages.length - 1
                ? "Mulai sekarang →"
                : "Lanjut →"}
            </Text>
          </Pressable>

          <Text style={styles.disclaimer}>
            Ruang untuk memahami diri, tanpa harus sempurna.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: CREAM,
  },
  splash: {
    flex: 1,
    backgroundColor: SKY,
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 90,
    paddingBottom: 42,
    overflow: "hidden",
  },
  splashSky: {
    alignItems: "center",
    zIndex: 2,
  },
  splashLogo: {
    width: 94,
    height: 94,
    borderRadius: 32,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#B8DDF3",
  },
  splashHeart: {
    color: BLUE,
    fontSize: 55,
  },
  splashTitle: {
    color: DARK_BLUE,
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  splashTagline: {
    color: TEXT,
    textAlign: "center",
    fontSize: 16,
    lineHeight: 25,
    marginTop: 15,
  },
  splashLandscape: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "43%",
    overflow: "hidden",
  },
  splashHillOne: {
    position: "absolute",
    width: "130%",
    height: 250,
    borderRadius: 150,
    backgroundColor: "#B7E2F7",
    bottom: -125,
    left: "-15%",
  },
  splashHillTwo: {
    position: "absolute",
    width: "110%",
    height: 190,
    borderRadius: 120,
    backgroundColor: "#70C4D6",
    bottom: -115,
    left: "-35%",
  },
  splashHillThree: {
    position: "absolute",
    width: "100%",
    height: 160,
    borderRadius: 100,
    backgroundColor: "#287C99",
    bottom: -120,
    right: "-35%",
  },
  splashButton: {
    backgroundColor: BLUE,
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 30,
    width: "84%",
    alignItems: "center",
    zIndex: 2,
  },
  topBar: {
    height: 58,
    paddingHorizontal: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
  },
  backText: {
    fontSize: 36,
    color: BLUE,
    lineHeight: 40,
  },
  topBrand: {
    fontSize: 16,
    fontWeight: "800",
    color: DARK_BLUE,
  },
  skipText: {
    fontSize: 13,
    color: BLUE,
    fontWeight: "600",
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 22,
    paddingBottom: 24,
    justifyContent: "space-between",
  },
  textBlock: {
    paddingTop: 8,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: "800",
    color: "#278A9D",
    letterSpacing: 1.8,
    marginBottom: 12,
  },
  title: {
    fontSize: 30,
    lineHeight: 37,
    fontWeight: "800",
    color: DARK_BLUE,
    letterSpacing: -0.7,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: MUTED,
    marginTop: 14,
  },
  artArea: {
    width: "100%",
    height: 245,
    alignSelf: "center",
    marginTop: 8,
    marginBottom: 8,
    position: "relative",
    overflow: "hidden",
    borderRadius: 35,
    backgroundColor: "#EFF8FC",
    alignItems: "center",
    justifyContent: "center",
  },
  cloud: {
    position: "absolute",
    backgroundColor: "#FFFFFF",
    borderRadius: 100,
    opacity: 0.8,
  },
  cloudOne: {
    width: 160,
    height: 80,
    left: -20,
    top: 28,
  },
  cloudTwo: {
    width: 180,
    height: 100,
    right: -35,
    bottom: 15,
  },
  sun: {
    width: 60,
    height: 60,
    backgroundColor: "#F8D998",
    borderRadius: 30,
    position: "absolute",
    top: 25,
    right: 35,
  },
  hillBack: {
    position: "absolute",
    bottom: -85,
    left: -30,
    width: "120%",
    height: 180,
    borderRadius: 110,
    backgroundColor: "#A4DCE7",
    transform: [{ rotate: "-8deg" }],
  },
  hillFront: {
    position: "absolute",
    bottom: -105,
    right: -35,
    width: "95%",
    height: 170,
    borderRadius: 100,
    backgroundColor: "#4CA8AD",
    transform: [{ rotate: "10deg" }],
  },
  plantLeft: {
    position: "absolute",
    left: 35,
    bottom: 25,
    width: 45,
    height: 75,
  },
  stem: {
    position: "absolute",
    left: 20,
    top: 12,
    width: 3,
    height: 60,
    backgroundColor: "#246C70",
    transform: [{ rotate: "-10deg" }],
  },
  leafOne: {
    position: "absolute",
    top: 17,
    left: 0,
    width: 25,
    height: 13,
    borderRadius: 20,
    backgroundColor: "#246C70",
    transform: [{ rotate: "30deg" }],
  },
  leafTwo: {
    position: "absolute",
    top: 36,
    left: 19,
    width: 24,
    height: 13,
    borderRadius: 20,
    backgroundColor: "#246C70",
    transform: [{ rotate: "-35deg" }],
  },
  heartBadge: {
    width: 92,
    height: 92,
    backgroundColor: "#FFFFFF",
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#C4E4F4",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  heartText: {
    fontSize: 52,
    color: BLUE,
  },
  blob: {
    position: "absolute",
    width: 225,
    height: 190,
    borderRadius: 100,
    backgroundColor: "#D5EEF8",
  },
  personHead: {
    position: "absolute",
    width: 75,
    height: 88,
    borderRadius: 40,
    backgroundColor: "#F4C7A9",
    top: 53,
    left: "37%",
    zIndex: 2,
  },
  personBody: {
    position: "absolute",
    width: 160,
    height: 100,
    borderTopLeftRadius: 90,
    borderTopRightRadius: 90,
    backgroundColor: "#5AAED4",
    bottom: -23,
    zIndex: 2,
  },
  hairBack: {
    position: "absolute",
    width: 103,
    height: 124,
    borderRadius: 55,
    backgroundColor: "#173D61",
    top: 35,
    left: "32%",
    zIndex: 1,
  },
  headphoneBand: {
    position: "absolute",
    width: 93,
    height: 104,
    borderRadius: 50,
    borderWidth: 10,
    borderColor: "#FFFFFF",
    top: 35,
    left: "33%",
    zIndex: 3,
  },
  headphoneLeft: {
    position: "absolute",
    width: 21,
    height: 43,
    borderRadius: 12,
    backgroundColor: "#6BBCE8",
    left: "31%",
    top: 78,
    zIndex: 4,
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },
  headphoneRight: {
    position: "absolute",
    width: 21,
    height: 43,
    borderRadius: 12,
    backgroundColor: "#6BBCE8",
    right: "31%",
    top: 78,
    zIndex: 4,
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },
  micCircle: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: BLUE,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 5,
  },
  micIcon: {
    fontSize: 25,
  },
  soundBar: {
    position: "absolute",
    width: 4,
    borderRadius: 5,
    backgroundColor: "#5BBDE0",
    top: "40%",
  },
  chatBubble: {
    position: "absolute",
    minWidth: 48,
    height: 38,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 4,
  },
  bubbleText: {
    fontSize: 22,
    fontWeight: "700",
    color: BLUE,
  },
  avatar: {
    position: "absolute",
    width: 80,
    height: 120,
    bottom: 28,
    alignItems: "center",
  },
  avatarOne: {
    left: "12%",
  },
  avatarTwo: {
    left: "37%",
    bottom: 35,
    zIndex: 3,
  },
  avatarThree: {
    right: "10%",
  },
  avatarHair: {
    position: "absolute",
    width: 58,
    height: 60,
    top: 3,
    borderRadius: 30,
    backgroundColor: "#173D61",
  },
  avatarFace: {
    position: "absolute",
    width: 42,
    height: 48,
    top: 14,
    borderRadius: 24,
    backgroundColor: "#F4C7A9",
  },
  avatarBody: {
    position: "absolute",
    bottom: 0,
    width: 80,
    height: 64,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    backgroundColor: "#5AAED4",
  },
  shieldOuter: {
    width: 135,
    height: 155,
    backgroundColor: "#5BADE4",
    borderRadius: 48,
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "0deg" }],
  },
  shieldInner: {
    width: 98,
    height: 115,
    backgroundColor: "#FFFFFF",
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
  },
  shieldHeart: {
    fontSize: 49,
    color: TEAL,
  },
  leafDecor: {
    position: "absolute",
    width: 25,
    height: 53,
    borderTopLeftRadius: 25,
    borderBottomRightRadius: 25,
    backgroundColor: "#9EDDD2",
    transform: [{ rotate: "25deg" }],
  },
  bottomArea: {
    paddingTop: 10,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
    marginBottom: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: "#C8DDE8",
  },
  activeDot: {
    width: 23,
    backgroundColor: BLUE,
  },
  pageCount: {
    textAlign: "center",
    color: MUTED,
    fontSize: 11,
    marginBottom: 15,
  },
  primaryButton: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 30,
    backgroundColor: BLUE,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  disclaimer: {
    fontSize: 11,
    color: MUTED,
    textAlign: "center",
    marginTop: 15,
  },
});