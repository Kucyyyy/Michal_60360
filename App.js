import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  StatusBar,
} from "react-native";

const BIO_LIMIT = 120;
const AVATARS = ["😀", "😎", "🚀", "🎮", "🔥", "🐱"];

const lightTheme = {
  background: "#F4F7FB",
  card: "#FFFFFF",
  text: "#1E293B",
  secondary: "#64748B",
  border: "#DCE3F1",
  primary: "#2563EB",
  danger: "#DC2626",
  success: "#16A34A",
};

const darkTheme = {
  background: "#0F172A",
  card: "#1E293B",
  text: "#F8FAFC",
  secondary: "#CBD5E1",
  border: "#334155",
  primary: "#60A5FA",
  danger: "#F87171",
  success: "#4ADE80",
};

function SettingsRow({ label, value, danger, theme, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.settingsRow,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <Text
        style={[
          styles.settingsLabel,
          {
            color: danger ? theme.danger : theme.text,
          },
        ]}
      >
        {label}
      </Text>

      <Text
        style={[
          styles.settingsValue,
          {
            color: danger ? theme.danger : theme.secondary,
          },
        ]}
      >
        {value}
      </Text>
    </Pressable>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState("😎");

  // NOWOŚĆ: Stan przechowujący informację o prywatności profilu
  const [isPrivate, setIsPrivate] = useState(false);
  const [isNotifications, setNotifications] = useState(false);

  const theme = darkMode ? darkTheme : lightTheme;

  const [name, setName] = useState("Michal Kawecki");
  const [email, setEmail] = useState("michal@email.com");
  const [city, setCity] = useState("Zawiercie");
  const [bio, setBio] = useState("Nr albumu 60360.");

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const validateForm = () => {
    if (!name.trim()) {
      setMessage("Imię nie może być puste.");
      setMessageType("error");
      return;
    }

    if (!email.includes("@")) {
      setMessage("E-mail musi zawierać znak @.");
      setMessageType("error");
      return;
    }

    if (bio.length > BIO_LIMIT) {
      setMessage(`Bio nie może przekraczać ${BIO_LIMIT} znaków.`);
      setMessageType("error");
      return;
    }

    setMessage("Dane zostały poprawnie zapisane.");
    setMessageType("success");
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* PROFILE */}

        <View
          style={[
            styles.profileCard,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
            },
          ]}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>{selectedAvatar}</Text>
          </View>

          <View style={styles.avatarPicker}>
            {AVATARS.map((item) => {
              const isActive = selectedAvatar === item;

              return (
                <Pressable
                  key={item}
                  onPress={() => setSelectedAvatar(item)}
                  style={({ pressed }) => [
                    styles.avataroption,
                    {
                      opacity: pressed ? 0.7 : 1,
                      borderColor: isActive ? theme.primary : theme.border,
                      backgroundColor: isActive ? theme.primary : theme.card,
                    },
                  ]}
                >
                  <Text style={styles.avataroptionText}>{item}</Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={[styles.profileName, { color: theme.text }]}>
            {name}
          </Text>

          {/* DODATKOWY SMACZEK: Zmiana ikonki przy mieście, jeśli profil jest prywatny */}
          <Text style={[styles.profileCity, { color: theme.secondary }]}>
            {isPrivate ? "🔒 Profil prywatny" : `📍 ${city}`}
          </Text>

          <Text style={[styles.profileBio, { color: theme.text }]}>{bio}</Text>
        </View>

        {/* FORM */}

        <View
          style={[
            styles.section,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Edycja profilu
          </Text>

          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Imię"
            placeholderTextColor={theme.secondary}
            style={[
              styles.input,
              {
                borderColor: theme.border,
                color: theme.text,
              },
            ]}
          />

          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="E-mail"
            placeholderTextColor={theme.secondary}
            keyboardType="email-address"
            style={[
              styles.input,
              {
                borderColor: theme.border,
                color: theme.text,
              },
            ]}
          />

          <TextInput
            value={city}
            onChangeText={setCity}
            placeholder="Miasto"
            placeholderTextColor={theme.secondary}
            style={[
              styles.input,
              {
                borderColor: theme.border,
                color: theme.text,
              },
            ]}
          />

          {/* PASSWORD */}

          <View style={styles.passwordContainer}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Hasło"
              placeholderTextColor={theme.secondary}
              secureTextEntry={!showPassword}
              style={[
                styles.passwordInput,
                {
                  borderColor: theme.border,
                  color: theme.text,
                },
              ]}
            />

            <Pressable
              onPress={() => setShowPassword((prev) => !prev)}
              style={styles.showButton}
            >
              <Text style={{ color: theme.primary }}>
                {showPassword ? "Ukryj" : "Pokaż"}
              </Text>
            </Pressable>
          </View>

          {/* BIO */}

          <TextInput
            value={bio}
            onChangeText={setBio}
            placeholder="Bio"
            placeholderTextColor={theme.secondary}
            multiline
            style={[
              styles.bioInput,
              {
                borderColor: theme.border,
                color: theme.text,
              },
            ]}
          />

          <Text
            style={[
              styles.counter,
              {
                color: bio.length > BIO_LIMIT ? theme.danger : theme.secondary,
              },
            ]}
          >
            {bio.length}/{BIO_LIMIT}
          </Text>

          {/* MESSAGE */}

          {message ? (
            <View
              style={[
                styles.messageBox,
                {
                  backgroundColor:
                    messageType === "error" ? "#FEE2E2" : "#DCFCE7",
                },
              ]}
            >
              <Text
                style={{
                  color: messageType === "error" ? theme.danger : theme.success,
                  fontWeight: "600",
                }}
              >
                {message}
              </Text>
            </View>
          ) : null}

          <Pressable
            onPress={validateForm}
            style={({ pressed }) => [
              styles.saveButton,
              {
                backgroundColor: theme.primary,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Text style={styles.saveButtonText}>Zapisz zmiany</Text>
          </Pressable>
        </View>

        {/* SETTINGS */}

        <View
          style={[
            styles.section,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
            },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Ustawienia
          </Text>

          <SettingsRow
            label="Powiadomienia"
            value={isNotifications ? "Wyłączone" : "Włączone"}
            theme={theme}
            onPress={() => setNotifications((prev) => !prev)}
          />

          <SettingsRow
            label="Prywatność"
            value={isPrivate ? "Profil prywatny" : "Publiczny profil"}
            theme={theme}
            onPress={() => setIsPrivate((prev) => !prev)}
          />

          <SettingsRow
            label="Ciemny motyw"
            value={darkMode ? "Włączony" : "Wyłączony"}
            theme={theme}
            onPress={() => setDarkMode((prev) => !prev)}
          />

          <SettingsRow label="O aplikacji" value="v1.0" theme={theme} />
        </View>

        <View
          style={[
            styles.logoutSection,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
            },
          ]}
        >
          <Pressable
            style={({ pressed }) => [
              styles.logoutButton,
              {
                backgroundColor: theme.danger,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Text style={styles.logoutText}>Wyloguj</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },

  profileCard: {
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    marginBottom: 20,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },

  avatarText: {
    color: "#FFFFFF",
    fontSize: 80,
    fontWeight: "700",
  },

  profileName: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 6,
  },

  profileCity: {
    fontSize: 15,
    marginBottom: 12,
  },

  profileBio: {
    textAlign: "center",
    lineHeight: 22,
    fontSize: 15,
  },

  section: {
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 18,
  },

  input: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 14,
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  passwordInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },

  showButton: {
    marginLeft: 12,
  },

  bioInput: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    minHeight: 110,
    textAlignVertical: "top",
  },

  counter: {
    alignSelf: "flex-end",
    marginTop: 8,
    marginBottom: 14,
    fontWeight: "600",
  },

  messageBox: {
    padding: 14,
    borderRadius: 14,
    marginBottom: 14,
  },

  saveButton: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  settingsRow: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  settingsLabel: {
    fontSize: 16,
    fontWeight: "600",
  },

  settingsValue: {
    fontSize: 15,
  },

  logoutSection: {
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
  },

  logoutButton: {
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },

  logoutText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  avatarEmoji: {
    fontSize: 68,
  },

  avatarPicker: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 14,
    width: "100%",
  },

  avataroption: {
    width: 50,
    height: 50,
    borderRadius: 16,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 4,
    marginVertical: 4,
  },

  avataroptionText: {
    fontSize: 22,
  },
});
