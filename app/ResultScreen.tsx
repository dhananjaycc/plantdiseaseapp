// import { useLocalSearchParams } from "expo-router";
// import React, { useState } from "react";
// import {
//   ActivityIndicator,
//   Alert,
//   Image,
//   SafeAreaView,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
// } from "react-native";

// import diseases from "./data/diseases.json";

// console.log("Diseases data loaded:", diseases);

// export default function ResultScreen() {
//   const { imageUri } = useLocalSearchParams<{ imageUri: string }>();
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState<string | null>(null);

//   const uploadImage = async () => {
//     if (!imageUri) {
//       Alert.alert("Error", "No image to upload");
//       return;
//     }

//     setLoading(true);

//     try {
//       const formData = new FormData();
//       formData.append("image", {
//         uri: imageUri,
//         name: "photo.jpg",
//         type: "image/jpeg",
//       } as any); // TypeScript hack: treat as any to avoid errors

//       const response = await fetch("http://192.168.50.151:8001/predict", {
//         method: "POST",
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//         body: formData,
//       });

//       if (!response.ok) {
//         throw new Error("Server error");
//       }

//       const data = await response.json();
//       setResult(data.disease || "No disease detected");
//     } catch (error) {
//       Alert.alert("Upload failed", error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <Text style={styles.title}>Disease Detection</Text>
//       <Image source={{ uri: imageUri }} style={styles.image} />

//       <TouchableOpacity style={styles.button} onPress={uploadImage} disabled={loading}>
//         {loading ? (
//           <ActivityIndicator color="#fff" />
//         ) : (
//           <Text style={styles.buttonText}>Check Disease</Text>
//         )}
//       </TouchableOpacity>

//       {result && <Text style={styles.resultText}>{result}</Text>}
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, alignItems: "center", backgroundColor: "#fff", padding: 20 },
//   title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
//   image: { width: 250, height: 250, borderRadius: 10, marginVertical: 20 },
//   button: {
//     backgroundColor: "#009A49",
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 25,
//   },
//   buttonText: { color: "#fff", fontWeight: "600" },
//   resultText: { marginTop: 20, fontSize: 18, color: "#333", fontWeight: "500" },
// });

import { useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";

import diseases from "./data/diseases.json";

export default function ResultScreen() {
  const { imageUri } = useLocalSearchParams<{ imageUri: string }>();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  // Find disease info from JSON by matching label (case-insensitive)
  const diseaseInfo = result
    ? diseases.find(
        (d) => d.label.toLowerCase() === result.toLowerCase()
      )
    : null;

  const uploadImage = async () => {
    if (!imageUri) {
      Alert.alert("Error", "No image to upload");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("image", {
        uri: imageUri,
        name: "photo.jpg",
        type: "image/jpeg",
      } as any);

      const response = await fetch("http://172.16.30.36:8001/predict", {
        method: "POST",
        headers: {
          "Content-Type": "multipart/form-data",
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();
      setResult(data.disease || "No disease detected");
    } catch (error: any) {
      Alert.alert("Upload failed", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Disease Detection</Text>
      <Image source={{ uri: imageUri }} style={styles.image} />

      <TouchableOpacity
        style={styles.button}
        onPress={uploadImage}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Check Disease</Text>
        )}
      </TouchableOpacity>

      {result && (
        <Text style={styles.resultText}>Detected: {result}</Text>
      )}

      {diseaseInfo && (
        <ScrollView style={styles.infoContainer}>
          <Text style={styles.infoTitle}>{diseaseInfo.disease_name}</Text>
          <Text style={styles.infoDescription}>
            {diseaseInfo.description}
          </Text>
          <Text style={styles.infoLabel}>Symptoms:</Text>
          <Text style={styles.infoText}>{diseaseInfo.symptoms}</Text>
          <Text style={styles.infoLabel}>Cause:</Text>
          <Text style={styles.infoText}>{diseaseInfo.cause}</Text>
          <Text style={styles.infoLabel}>Prevention:</Text>
          <Text style={styles.infoText}>{diseaseInfo.prevention}</Text>
          <Text style={styles.infoLabel}>Treatment:</Text>
          <Text style={styles.infoText}>{diseaseInfo.treatment}</Text>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  image: { width: 250, height: 250, borderRadius: 10, marginVertical: 20 },
  button: {
    backgroundColor: "#009A49",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
  },
  buttonText: { color: "#fff", fontWeight: "600" },
  resultText: {
    marginTop: 20,
    fontSize: 18,
    color: "#333",
    fontWeight: "500",
  },
  infoContainer: {
    marginTop: 20,
    width: "100%",
    maxHeight: 300,
    paddingHorizontal: 10,
  },
  infoTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 6,
  },
  infoDescription: {
    fontSize: 16,
    marginBottom: 12,
    color: "#555",
  },
  infoLabel: {
    fontWeight: "700",
    marginTop: 8,
    fontSize: 16,
  },
  infoText: {
    fontSize: 15,
    color: "#444",
  },
});
