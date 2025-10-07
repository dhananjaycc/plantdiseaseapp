// import * as ImagePicker from "expo-image-picker";
// import { useRouter } from "expo-router";
// import React, { useState } from "react";
// import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// export default function ScanLeafScreen() {
//   const router = useRouter();
//   const [selectedImage, setSelectedImage] = useState<string | null>(null);

//   // Open camera
//   const openCamera = async () => {
//     const { status } = await ImagePicker.requestCameraPermissionsAsync();
//     if (status !== "granted") {
//       Alert.alert("Permission denied", "Camera permission is required to take a photo.");
//       return;
//     }

//     const result = await ImagePicker.launchCameraAsync({
//       allowsEditing: true,
//       quality: 1,
//     });

//     if (!result.canceled) {
//       setSelectedImage(result.assets[0].uri);
//     }
//   };

//   // Open gallery
//   const openGallery = async () => {
//     const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
//     if (status !== "granted") {
//       Alert.alert("Permission denied", "Gallery permission is required to select a photo.");
//       return;
//     }

//     const result = await ImagePicker.launchImageLibraryAsync({
//       allowsEditing: true,
//       quality: 1,
//     });

//     if (!result.canceled) {
//       setSelectedImage(result.assets[0].uri);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>📸 Scan Your Leaf</Text>
//       <Text style={styles.subtitle}>Choose an option to upload the plant image</Text>

//       <TouchableOpacity style={styles.button} onPress={openCamera}>
//         <Text style={styles.buttonText}>Open Camera</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={openGallery}>
//         <Text style={styles.buttonText}>Choose from Gallery</Text>
//       </TouchableOpacity>

//       {selectedImage && (
//         <Image source={{ uri: selectedImage }} style={styles.previewImage} />
//       )}

//       <TouchableOpacity
//         onPress={() => router.back()}
//         style={[styles.button, styles.backButton]}
//       >
//         <Text style={styles.buttonText}>⬅️ Back to Home</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#f1f8e9", alignItems: "center", justifyContent: "center", padding: 20 },
//   title: { fontSize: 26, fontWeight: "700", color: "#2e7d32" },
//   subtitle: { fontSize: 16, color: "#558b2f", marginBottom: 30 },
//   button: { backgroundColor: "#43a047", paddingVertical: 12, paddingHorizontal: 50, borderRadius: 25, marginVertical: 10 },
//   secondaryButton: { backgroundColor: "#66bb6a" },
//   backButton: { backgroundColor: "#9ccc65" },
//   buttonText: { color: "white", fontSize: 18, fontWeight: "600" },
//   previewImage: { width: 200, height: 200, marginTop: 20, borderRadius: 10 },
// });


// import * as ImagePicker from "expo-image-picker";
// import { useRouter } from "expo-router";
// import React, { useState } from "react";
// import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// export default function ScanLeafScreen() {
//   const router = useRouter();
//   const [selectedImage, setSelectedImage] = useState<string | null>(null);

//   // Open camera
//   const openCamera = async () => {
//     const { status } = await ImagePicker.requestCameraPermissionsAsync();
//     if (status !== "granted") {
//       Alert.alert("Permission denied", "Camera permission is required to take a photo.");
//       return;
//     }

//     const result = await ImagePicker.launchCameraAsync({
//       allowsEditing: true,
//       quality: 1,
//     });

//     if (!result.canceled) {
//       setSelectedImage(result.assets[0].uri);
//     }
//   };

//   // Open gallery
//   const openGallery = async () => {
//     const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
//     if (status !== "granted") {
//       Alert.alert("Permission denied", "Gallery permission is required to select a photo.");
//       return;
//     }

//     const result = await ImagePicker.launchImageLibraryAsync({
//       allowsEditing: true,
//       quality: 1,
//     });

//     if (!result.canceled) {
//       setSelectedImage(result.assets[0].uri);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>📸 Scan Your Leaf</Text>
//       <Text style={styles.subtitle}>Choose an option to upload the plant image</Text>

//       <TouchableOpacity style={styles.button} onPress={openCamera}>
//         <Text style={styles.buttonText}>Open Camera</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={openGallery}>
//         <Text style={styles.buttonText}>Choose from Gallery</Text>
//       </TouchableOpacity>

//       {selectedImage && (
//         <Image source={{ uri: selectedImage }} style={styles.previewImage} />
//       )}

//       <TouchableOpacity
//         onPress={() => router.back()}
//         style={[styles.button, styles.backButton]}
//       >
//         <Text style={styles.buttonText}>⬅️ Back to Home</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#f1f8e9", alignItems: "center", justifyContent: "center", padding: 20 },
//   title: { fontSize: 26, fontWeight: "700", color: "#2e7d32" },
//   subtitle: { fontSize: 16, color: "#558b2f", marginBottom: 30, textAlign: "center" },
//   button: { backgroundColor: "#43a047", paddingVertical: 12, paddingHorizontal: 50, borderRadius: 25, marginVertical: 10 },
//   secondaryButton: { backgroundColor: "#66bb6a" },
//   backButton: { backgroundColor: "#9ccc65" },
//   buttonText: { color: "white", fontSize: 18, fontWeight: "600" },
//   previewImage: { width: 200, height: 200, marginTop: 20, borderRadius: 10 },
// });


import axios from "axios";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ScanLeafScreen() {
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Function to send image to Flask backend
  const sendImageToServer = async (uri: string) => {
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("image", {
        uri,
        name: "leaf.jpg",
        type: "image/jpeg",
      } as any);

      const response = await axios.post("http://<YOUR_SERVER_IP>:5000/predict", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      Alert.alert("Prediction Result", response.data.prediction);
    } catch (error) {
      console.log("Error uploading image:", error);
      Alert.alert("Error", "Failed to get prediction from server");
    } finally {
      setLoading(false);
    }
  };

  // Open camera
  const openCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission denied", "Camera permission is required to take a photo.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setSelectedImage(uri);
      sendImageToServer(uri);
    }
  };

  // Open gallery
  const openGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission denied", "Gallery permission is required to select a photo.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setSelectedImage(uri);
      sendImageToServer(uri);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📸 Scan Your Leaf</Text>
      <Text style={styles.subtitle}>Choose an option to upload the plant image</Text>

      <TouchableOpacity style={styles.button} onPress={openCamera}>
        <Text style={styles.buttonText}>Open Camera</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={openGallery}>
        <Text style={styles.buttonText}>Choose from Gallery</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#43a047" style={{ marginTop: 20 }} />}

      {selectedImage && <Image source={{ uri: selectedImage }} style={styles.previewImage} />}

      <TouchableOpacity
        onPress={() => router.back()}
        style={[styles.button, styles.backButton]}
      >
        <Text style={styles.buttonText}>⬅️ Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f8e9", alignItems: "center", justifyContent: "center", padding: 20 },
  title: { fontSize: 26, fontWeight: "700", color: "#2e7d32" },
  subtitle: { fontSize: 16, color: "#558b2f", marginBottom: 30, textAlign: "center" },
  button: { backgroundColor: "#43a047", paddingVertical: 12, paddingHorizontal: 50, borderRadius: 25, marginVertical: 10 },
  secondaryButton: { backgroundColor: "#66bb6a" },
  backButton: { backgroundColor: "#9ccc65" },
  buttonText: { color: "white", fontSize: 18, fontWeight: "600" },
  previewImage: { width: 200, height: 200, marginTop: 20, borderRadius: 10 },
});
