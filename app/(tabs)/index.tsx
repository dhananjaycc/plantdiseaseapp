import { Feather } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Image, Platform, SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const router = useRouter();

  // 📸 Capture image using camera
  const captureImage = async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  // 🖼 Upload image from gallery
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  // ✅ Navigate to ResultScreen with selected image
  const handleCheckDisease = () => {
    if (!selectedImage) {
      Alert.alert("No Image Selected", "Please capture or upload an image first!");
      return;
    }

    router.push({
      pathname: "/ResultScreen",
      params: { imageUri: selectedImage },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <SafeAreaView style={styles.container}>
        {/* App Bar */}
        <View style={styles.appBar}>
          <Text style={styles.appLogo}>🌿 NisargaScan</Text>
          <TouchableOpacity style={styles.loginButton}>
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>
        </View>

        {/* Intro */}
        <View style={styles.introCard}>
          <Text style={styles.introTitle}>Empowering Farmers with AI</Text>
          <Text style={styles.introSubtitle}>
            Capture or upload an image of a leaf to detect diseases instantly.
          </Text>
        </View>

        {/* Scan Box */}
        <View style={styles.scanBox}>
          <Text style={styles.scanText}>Scan a plant to diagnose diseases</Text>

          <TouchableOpacity style={styles.actionButton} onPress={captureImage}>
            <Feather name="camera" size={20} color="#009A49" />
            <Text style={styles.actionButtonText}>Capture Image</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={pickImage}>
            <Feather name="image" size={20} color="#009A49" />
            <Text style={styles.actionButtonText}>Upload from Gallery</Text>
          </TouchableOpacity>

          {selectedImage && (
            <Image source={{ uri: selectedImage }} style={styles.previewImage} />
          )}
        </View>

        {/* Check Disease */}
        <TouchableOpacity style={styles.checkButton} onPress={handleCheckDisease}>
          <Text style={styles.checkButtonText}>Check Disease</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    backgroundColor: "#FFFFFF",
  },
  appBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingVertical: 5,
  },
  appLogo: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0B0B0B",
  },
  loginButton: {
    borderWidth: 1,
    borderColor: "#009A49",
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 15,
  },
  loginButtonText: {
    color: "#009A49",
    fontWeight: "600",
    fontSize: 14,
  },
  introCard: {
    backgroundColor: "#E8F5E9",
    borderRadius: 10,
    padding: 15,
    marginBottom: 25,
  },
  introTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1B5E20",
    marginBottom: 5,
  },
  introSubtitle: { fontSize: 14, color: "#4E7B4E", lineHeight: 20 },
  scanBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    marginBottom: 30,
  },
  scanText: { fontSize: 16, fontWeight: "500", color: "#0B0B0B", marginBottom: 15 },
  actionButton: {
    borderWidth: 1,
    borderColor: "#43A047",
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 6,
    width: "80%",
    justifyContent: "center",
  },
  actionButtonText: { color: "#43A047", marginLeft: 8, fontSize: 15, fontWeight: "500" },
  checkButton: {
    backgroundColor: "#43A047",
    borderRadius: 30,
    paddingVertical: 15,
    alignItems: "center",
  },
  checkButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
  previewImage: { width: 200, height: 200, borderRadius: 10, marginTop: 15 },
});
