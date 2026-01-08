import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ScanScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scan Plant Disease</Text>
      <TouchableOpacity style={styles.button}>
        <Feather name="camera" size={20} color="#fff" />
        <Text style={styles.buttonText}>Capture Image</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.buttonOutline}>
        <Feather name="image" size={20} color="#009A49" />
        <Text style={styles.buttonOutlineText}>Upload from Gallery</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 30, color: '#009A49' },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#009A49',
    padding: 12,
    borderRadius: 30,
    marginBottom: 15,
  },
  buttonText: { color: '#fff', marginLeft: 8, fontSize: 16 },
  buttonOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#009A49',
    borderWidth: 1,
    padding: 12,
    borderRadius: 30,
  },
  buttonOutlineText: { color: '#009A49', marginLeft: 8, fontSize: 16 },
});
