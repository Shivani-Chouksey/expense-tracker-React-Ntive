
// import ILLUSTRATION from '@/assets/icons/image.png';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';

// const ILLUSTRATION =

// Replace with your illustration asset (local or remote).
const ILLUSTRATION = require('@/assets/icons/image.png');

export default function OnboardingScreen() {
  const onGetStarted = () => {
    // TODO: navigate to sign up / main tabs
    // If using expo-router:
    router.replace('/(tabs)');
  };

  const onLogin = () => {
    // TODO: navigate to login screen
    router.push('/login');
  };

  return (
    <SafeAreaView style={styles.safe}  >
      {/* Top hero with subtle rings */}
      <View style={styles.hero}>
        <Svg width="100%" height="100%" viewBox="0 0 360 360" style={StyleSheet.absoluteFill}>
          {/* Concentric rings */}
          <Circle cx="180" cy="140" r="130" stroke="#DFF1EC" strokeWidth="1.5" fill="none" />
          <Circle cx="180" cy="140" r="95"  stroke="#E9F7F2" strokeWidth="1.5" fill="none" />
          <Circle cx="180" cy="140" r="60"  stroke="#F2FBF8" strokeWidth="1.5" fill="none" />
        </Svg>

        <Image
          source={{ uri: ILLUSTRATION }}
          style={styles.illustration}
          resizeMode="contain"
        />
      </View>

      {/* Content */}
      <View style={styles.contentWrap}>
        <Text style={styles.title}>Spend Smarter{'\n'}Save More</Text>

        <TouchableOpacity style={styles.primaryBtn} onPress={onGetStarted} activeOpacity={0.9}>
          <Feather name="arrow-right" size={20} color="#ffffff" style={{ marginRight: 8 }} />
          <Text style={styles.primaryBtnText} >Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onLogin} style={styles.loginWrap} activeOpacity={0.7}>
          <Text style={styles.loginText}>
            Already Have Account? <Text style={styles.loginLink}>Log In</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}


export const screenOptions = {
  headerShown: false,
};

const PRIMARY = '#1C8B72';

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F6F7F9',
  },
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 12,
    backgroundColor: '#F6F7F9',
  },
  illustration: {
    width: '82%',
    height: '82%',
  },
  contentWrap: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 24,
    // soft top shadow
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -4 },
    elevation: 10,
  },
  title: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 18,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    height: 52,
    paddingHorizontal: 22,
    borderRadius: 28,
    backgroundColor: PRIMARY,
    // subtle shadow
    shadowColor: PRIMARY,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
    width: '88%',
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  loginWrap: {
    marginTop: 14,
    alignItems: 'center',
  },
  loginText: {
    fontSize: 13,
    color: '#6B7280',
  },
  loginLink: {
    color: PRIMARY,
    fontWeight: '700',
  },
});
