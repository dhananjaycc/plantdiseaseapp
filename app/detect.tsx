// import * as ImagePicker from "expo-image-picker";
// import React, { useState } from "react";
// import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// export default function DetectScreen() {
//   const [image, setImage] = useState<string | null>(null);

//   const pickImage = async () => {
//     const result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       quality: 1,
//     });

//     if (!result.canceled) {
//       setImage(result.assets[0].uri);
//     }
//   };

//   const takePhoto = async () => {
//     const permission = await ImagePicker.requestCameraPermissionsAsync();

//     if (permission.status !== "granted") {
//       Alert.alert("Permission required", "Camera access is needed to take a photo.");
//       return;
//     }

//     const result = await ImagePicker.launchCameraAsync({
//       quality: 1,
//     });

//     if (!result.canceled) {
//       setImage(result.assets[0].uri);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>📷 Detect Plant Disease</Text>

//       {image && <Image source={{ uri: image }} style={styles.image} />}

//       <TouchableOpacity style={styles.button} onPress={pickImage}>
//         <Text style={styles.buttonText}>Select from Gallery</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={[styles.button, { backgroundColor: "#2e7d32" }]} onPress={takePhoto}>
//         <Text style={styles.buttonText}>Open Camera</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#e8f5e9",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 20,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     color: "#2e7d32",
//     marginBottom: 20,
//   },
//   image: {
//     width: 250,
//     height: 250,
//     borderRadius: 15,
//     marginBottom: 30,
//   },
//   button: {
//     backgroundColor: "#43a047",
//     paddingVertical: 15,
//     paddingHorizontal: 40,
//     borderRadius: 10,
//     marginBottom: 15,
//   },
//   buttonText: {
//     color: "white",
//     fontSize: 16,
//     fontWeight: "600",
//   },
// });
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function DetectScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📷 Detect Plant Disease</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f1f8e9" },
  title: { fontSize: 22, fontWeight: "bold", color: "#2e7d32" },
});

