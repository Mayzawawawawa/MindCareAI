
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

export default function RegisterScreen() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  function handleRegister() {
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert("Data belum lengkap", "Silakan isi semua kolom terlebih dahulu.");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      Alert.alert("Email tidak valid", "Periksa kembali alamat email kamu.");
      return;
    }

    if (password.length < 8) {
      Alert.alert(
        "Kata sandi terlalu pendek",
        "Gunakan setidaknya 8 karakter."
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        "Kata sandi tidak cocok",
        "Pastikan kedua kata sandi yang kamu masukkan sama."
      );
      return;
    }

    if (!acceptedTerms) {
      Alert.alert(
        "Persetujuan diperlukan",
        "Silakan setujui ketentuan penggunaan dan kebijakan privasi terlebih dahulu."
      );
      return;
    }

    Alert.alert(
      "Formulir siap!",
      "Validasi berhasil. Pembuatan akun belum aktif karena layanan autentikasi belum dihubungkan."
    );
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
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>‹ Kembali</Text>
        </Pressable>

        <View style={styles.logo}>
          <Text style={styles.logoHeart}>♥</Text>
        </View>

        <Text style={styles.brand}>MindCare AI</Text>
        <Text style={styles.heading}>Mulai perjalananmu.</Text>
        <Text style={styles.description}>
          Buat akun untuk menemukan ruang yang mendukungmu.
        </Text>

        <Text style={styles.label}>Nama panggilan</Text>
        <TextInput
          style={styles.input}
          placeholder="Nama yang ingin kami gunakan"
          placeholderTextColor="#8AA0B2"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          maxLength={60}
        />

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
            placeholder="Minimal 8 karakter"
            placeholderTextColor="#8AA0B2"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
          />
          <Pressable onPress={() => setShowPassword(!showPassword)}>
            <Text style={styles.showPassword}>
              {showPassword ? "Sembunyikan" : "Lihat"}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.label}>Konfirmasi kata sandi</Text>
        <TextInput
          style={styles.input}
          placeholder="Masukkan kembali kata sandi"
          placeholderTextColor="#8AA0B2"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={!showPassword}
          autoCapitalize="none"
        />

        <Pressable
          style={styles.termsRow}
          onPress={() => setAcceptedTerms(!acceptedTerms)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: acceptedTerms }}
        >
          <View style={[styles.checkbox, acceptedTerms && styles.checkboxChecked]}>
            {acceptedTerms && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.termsText}>
            Saya menyetujui ketentuan penggunaan dan kebijakan privasi.
          </Text>
        </Pressable>

        <Pressable
          style={styles.primaryButton}
          onPress={handleRegister}
        >
          <Text style={styles.primaryButtonText}>Buat akun</Text>
        </Pressable>

        <View style={styles.loginRow}>
          <Text style={styles.muted}>Sudah punya akun? </Text>
          <Pressable onPress={() => router.replace("/login")}>
            <Text style={styles.link}>Masuk</Text>
          </Pressable>
        </View>

        <Text style={styles.footer}>
          Informasi pribadi kamu harus ditangani dengan aman.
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
    paddingTop: 25,
    paddingBottom: 35,
    justifyContent: "center",
  },
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 20,
  },
  backText: {
    color: "#15558B",
    fontSize: 15,
    fontWeight: "600",
  },
  logo: {
    width: 65,
    height: 65,
    borderRadius: 23,
    alignSelf: "center",
    backgroundColor: "#DDF1FC",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  logoHeart: {
    color: "#15558B",
    fontSize: 37,
  },
  brand: {
    color: "#103D70",
    fontSize: 25,
    fontWeight: "800",
    textAlign: "center",
  },
  heading: {
    color: "#103D70",
    fontSize: 23,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 25,
  },
  description: {
    color: "#55728A",
    fontSize: 14,
    lineHeight: 21,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 16,
  },
  label: {
    color: "#173D61",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 13,
    marginBottom: 7,
  },
  input: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: "#C9DDEB",
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: "#FFFFFF",
    color: "#173D61",
    fontSize: 14,
  },
  passwordRow: {
    minHeight: 50,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#C9DDEB",
    borderRadius: 12,
    paddingLeft: 14,
    paddingRight: 12,
    backgroundColor: "#FFFFFF",
  },
  passwordInput: {
    flex: 1,
    color: "#173D61",
    fontSize: 14,
    paddingVertical: 12,
  },
  showPassword: {
    color: "#15558B",
    fontSize: 11,
    fontWeight: "700",
    paddingLeft: 8,
  },
  termsRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 20,
    marginBottom: 19,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: "#8AAFC7",
    borderRadius: 5,
    marginRight: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: "#15558B",
    borderColor: "#15558B",
  },
  checkmark: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },
  termsText: {
    flex: 1,
    color: "#55728A",
    fontSize: 12,
    lineHeight: 19,
  },
  primaryButton: {
    backgroundColor: "#15558B",
    paddingVertical: 16,
    borderRadius: 28,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 23,
  },
  muted: {
    color: "#55728A",
    fontSize: 13,
  },
  link: {
    color: "#15558B",
    fontSize: 13,
    fontWeight: "700",
  },
  footer: {
    color: "#71899A",
    fontSize: 11,
    textAlign: "center",
    marginTop: 25,
  },
});
