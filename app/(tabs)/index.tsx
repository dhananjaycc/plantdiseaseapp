// import { useRouter } from 'expo-router';
// import React from 'react';
// import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// export default function HomeScreen() {
//   const router = useRouter();

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>🌿 Plant Disease Detector</Text>
//       <Text style={styles.subtitle}>Detect plant diseases instantly using AI</Text>

//       <Image
//         source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2903/2903268.png' }}
//         style={styles.image}
//       />

//       <TouchableOpacity style={styles.button} onPress={() => router.push('/scanLeaf')}>
//         <Text style={styles.buttonText}>Scan Leaf</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={[styles.button, styles.secondaryButton]}>
//         <Text style={styles.buttonText}>View History</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#e8f5e9',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 20,
//   },
//   title: {
//     fontSize: 26,
//     fontWeight: '700',
//     color: '#2e7d32',
//   },
//   subtitle: {
//     fontSize: 16,
//     color: '#558b2f',
//     marginBottom: 25,
//   },
//   image: {
//     width: 180,
//     height: 180,
//     marginBottom: 30,
//   },
//   button: {
//     backgroundColor: '#43a047',
//     paddingVertical: 12,
//     paddingHorizontal: 50,
//     borderRadius: 25,
//     marginVertical: 8,
//   },
//   secondaryButton: {
//     backgroundColor: '#66bb6a',
//   },
//   buttonText: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: '600',
//   },
// });
// import { useRouter } from "expo-router";
// import React from "react";
// import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// export default function HomeScreen() {
//   const router = useRouter();

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>🌿 Plant Disease Detector</Text>

//       <Image
//         source={{ uri: "https://cdn-icons-png.flaticon.com/512/2903/2903268.png" }}
//         style={styles.image}
//       />

//       {/* Correct navigation path */}
//       <TouchableOpacity style={styles.button} onPress={() => router.push("./detect")}>
//         <Text style={styles.buttonText}>Scan Leaf</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#e8f5e9" },
//   title: { fontSize: 26, fontWeight: "700", color: "#2e7d32" },
//   image: { width: 180, height: 180, marginVertical: 30 },
//   button: { backgroundColor: "#43a047", paddingVertical: 12, paddingHorizontal: 50, borderRadius: 25 },
//   buttonText: { color: "white", fontSize: 18, fontWeight: "600" },
// });
import { useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌿 Plant Disease Detector</Text>

      <Image
        source={{ uri: "https://cdn-icons-png.flaticon.com/512/2903/2903268.png" }}
        style={styles.image}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/scanLeaf")} // Navigate to ScanLeaf screen
      >
        <Text style={styles.buttonText}>Scan Leaf</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: "#e8f5e9" },
  title: { fontSize: 26, fontWeight: "700", color: "#2e7d32" },
  image: { width: 180, height: 180, marginVertical: 30 },
  button: { backgroundColor: "#43a047", paddingVertical: 12, paddingHorizontal: 50, borderRadius: 25 },
  buttonText: { color: "white", fontSize: 18, fontWeight: "600" },
});
