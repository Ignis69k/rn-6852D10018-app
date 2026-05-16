import { GlassView } from "expo-glass-effect";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/taxi_fare");
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.backgroundContainer}>
      <View style={styles.blob1} />
      <View style={styles.blob2} />

      <GlassView
        style={styles.glassContainer}
        glassEffectStyle="regular"
        tintColor="rgba(253, 248, 254, 0.4)"
      >
        <View style={styles.topSection}>
          <Image
            source={require('@/assets/images/taxi.png')}
            style={styles.taxiImage}
            resizeMode="contain"
          />
          <Text style={styles.title}>Taxi Fare Calculator</Text>
          <Text style={styles.subtitle}>คำนวณค่าโดยสารแท็กซี่</Text>

          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#FFC107" />
          </View>
        </View>

        <View style={styles.bottomSection}>
          <Image
            source={require('@/assets/images/profile.jpg')}
            style={styles.profileImage}
          />
          <Text style={styles.developedBy}>พัฒนาโดย</Text>
          <Text style={styles.developerName}>6852D10018 นายปฐมพงษ์ จันทร์สมบูรณ์</Text>
        </View>
      </GlassView>
    </View>
  );
}

const styles = StyleSheet.create({
  backgroundContainer: {
    flex: 1,
    backgroundColor: '#F3E8FF',
    overflow: 'hidden',
  },
  blob1: {
    position: 'absolute',
    top: -50,
    left: -100,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#D8B4E2',
    opacity: 0.7,
  },
  blob2: {
    position: 'absolute',
    bottom: -100,
    right: -100,
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: '#93C5FD',
    opacity: 0.5,
  },
  glassContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
    paddingBottom: 40,
    overflow: 'hidden',
  },
  topSection: {
    alignItems: 'center',
    marginBottom: 100,
  },
  taxiImage: {
    width: 220,
    height: 160,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#60A5FA',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#93C5FD',
    marginBottom: 40,
  },
  loaderContainer: {
    transform: [{ scale: 1.5 }],
  },
  bottomSection: {
    position: 'absolute',
    bottom: 40,
    alignItems: 'center',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  developedBy: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  developerName: {
    fontSize: 14,
    color: '#6B7280',
  },
});
