import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleLogin() {
  if (!email.trim() || !password) {
    Alert.alert(
      "Data belum lengkap",
      "Masukkan email dan kata sandi untuk melanjutkan."
    );
    return;
  }

  // Prototype navigation only; no real authentication yet.
  router.replace("/home");
}

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#FFFCF5" />

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable
        onPress={() => router.replace("/")}
        style={styles.backButton}
        accessibilityRole="button">
        <Text style={styles.backText}>‹ Kembali</Text>
        </Pressable>

        <View style={styles.logo}>
          <Text style={styles.logoHeart}>♥</Text>
        </View>

        <Text style={styles.brand}>MindCare AI</Text>
        <Text style={styles.heading}>Senang bertemu denganmu.</Text>
        <Text style={styles.description}>
          Masuk untuk melanjutkan perjalananmu bersama MindCare AI.
        </Text>

        <View style={styles.form}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="nama@email.com"
            placeholderTextColor="#8AA0B2"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles.label}>Kata sandi</Text>
          <View style={styles.passwordRow}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Masukkan kata sandi"
              placeholderTextColor="#8AA0B2"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
            <Pressable
              onPress={() => setShowPassword(!showPassword)}
              accessibilityRole="button"
              accessibilityLabel={
                showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
              }
            >
              <Text style={styles.showPassword}>
                {showPassword ? "Sembunyikan" : "Lihat"}
              </Text>
            </Pressable>
          </View>

          <Pressable
            style={styles.forgotButton}
            onPress={() =>
              Alert.alert(
                "Lupa kata sandi",
                "Fitur pemulihan kata sandi akan tersedia setelah autentikasi diaktifkan."
              )
            }
          >
            <Text style={styles.link}>Lupa kata sandi?</Text>
          </Pressable>

          <Pressable
            style={styles.primaryButton}
            onPress={handleLogin}
            accessibilityRole="button"
          >
            <Text style={styles.primaryButtonText}>Masuk</Text>
          </Pressable>

          <View style={styles.registerRow}>
            <Text style={styles.muted}>Belum punya akun? </Text>
            <Pressable
              onPress={() => router.push("/register")}
              accessibilityRole="button"
            >
              <Text style={styles.link}>Daftar sekarang</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.footer}>
          AI bukan pengganti tenaga profesional.
          {"\n"}Kamu berhak mendapatkan dukungan.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFCF5",
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 27,
    paddingTop: 28,
    paddingBottom: 30,
    justifyContent: "center",
  },
  backButton: {
    marginBottom: 28,
    alignSelf: "flex-start",
  },
  backText: {
    fontSize: 15,
    color: "#15558B",
    fontWeight: "600",
  },
  logo: {
    width: 76,
    height: 76,
    borderRadius: 26,
    alignSelf: "center",
    backgroundColor: "#DDF1FC",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  logoHeart: {
    fontSize: 43,
    color: "#15558B",
  },
  brand: {
    fontSize: 27,
    fontWeight: "800",
    color: "#103D70",
    textAlign: "center",
  },
  heading: {
    fontSize: 23,
    fontWeight: "800",
    color: "#103D70",
    textAlign: "center",
    marginTop: 35,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: "#55728A",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 27,
  },
  form: {
    width: "100%",
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#173D61",
    marginBottom: 8,
    marginTop: 14,
  },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: "#C9DDEB",
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    paddingHorizontal: 15,
    fontSize: 14,
    color: "#173D61",
  },
  passwordRow: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#C9DDEB",
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    paddingLeft: 15,
    paddingRight: 12,
  },
  passwordInput: {
    flex: 1,
    fontSize: 14,
    color: "#173D61",
    paddingVertical: 12,
  },
  showPassword: {
    fontSize: 11,
    color: "#15558B",
    fontWeight: "700",
    paddingLeft: 8,
  },
  forgotButton: {
    alignSelf: "flex-end",
    paddingVertical: 17,
  },
  link: {
    color: "#15558B",
    fontWeight: "700",
    fontSize: 13,
  },
  primaryButton: {
    backgroundColor: "#15558B",
    paddingVertical: 16,
    borderRadius: 28,
    alignItems: "center",
    marginTop: 4,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
  },
  muted: {
    fontSize: 13,
    color: "#55728A",
  },
  footer: {
    color: "#71899A",
    fontSize: 11,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 35,
  },
});