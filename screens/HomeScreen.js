import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>🌿 NisargaScan</Text>
        <TouchableOpacity style={styles.loginButton}>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>
      </View>

      {/* Intro Text */}
      <View style={styles.introCard}>
        <Text style={styles.introTitle}>Empowering Nature with AI</Text>
        <Text style={styles.introSubtitle}>
          Your intelligent companion for identifying plant diseases swiftly and accurately.
          Protect your garden, one scan at a time.
        </Text>
      </View>

      {/* Capture / Upload */}
      <View style={styles.scanBox}>
        <Text style={styles.scanText}>Scan a plant to diagnose diseases</Text>

        <TouchableOpacity style={styles.actionButton}>
          <Icon name="camera" size={20} color="#009A49" />
          <Text style={styles.actionButtonText}>Capture Image</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Icon name="image" size={20} color="#009A49" />
          <Text style={styles.actionButtonText}>Upload from Gallery</Text>
        </TouchableOpacity>
      </View>

      {/* Check Disease Button */}
      <TouchableOpacity style={styles.checkButton}>
        <Text style={styles.checkButtonText}>Check Disease</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0B0B0B',
  },
  loginButton: {
    borderWidth: 1,
    borderColor: '#009A49',
    borderRadius: 25,
    paddingVertical: 6,
    paddingHorizontal: 18,
  },
  loginText: {
    color: '#009A49',
    fontWeight: '600',
  },
  introCard: {
    backgroundColor: '#E9F9EF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 25,
  },
  introTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0B0B0B',
    marginBottom: 5,
  },
  introSubtitle: {
    fontSize: 14,
    color: '#444',
    lineHeight: 20,
  },
  scanBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    marginBottom: 30,
  },
  scanText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0B0B0B',
    marginBottom: 15,
  },
  actionButton: {
    borderWidth: 1,
    borderColor: '#009A49',
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
    width: '80%',
    justifyContent: 'center',
  },
  actionButtonText: {
    color: '#009A49',
    marginLeft: 8,
    fontSize: 15,
    fontWeight: '500',
  },
  checkButton: {
    backgroundColor: '#009A49',
    borderRadius: 30,
    paddingVertical: 15,
    alignItems: 'center',
  },
  checkButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
