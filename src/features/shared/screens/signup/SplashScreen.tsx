import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../../../navigation/RootNavigator';
import { colors, spacing } from '../../../../theme/constants';

export function SplashScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'Splash'>>();
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.imagePlaceholder}>
        <View style={styles.doctorPlaceholder} />
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>
          Your Health, Our Priority
        </Text>
        <Text style={styles.subtitle}>Every Step Of The Way</Text>
        <Text style={styles.description}>
          With the help of our intelligent algorithms now locate the best doctors around your vicinity at total ease.
        </Text>
        <Pressable
          style={({ pressed }) => [styles.loginBtn, pressed && styles.pressed]}
          onPress={() => navigation.navigate('Login')}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Text style={styles.loginBtnLabel}>Login</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.signUpLink, pressed && styles.pressed]}
          onPress={() => navigation.navigate('Signup')}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Text style={styles.signUpLinkLabel}>Sign Up</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surfaceCard,
  },
  imagePlaceholder: {
    flex: 1,
    backgroundColor: colors.surfaceCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doctorPlaceholder: {
    width: 200,
    height: 280,
    backgroundColor: colors.surface,
    borderRadius: 16,
  },
  card: {
    backgroundColor: colors.signupCardBlue,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: spacing.lg,
    paddingBottom: spacing.xxl + 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: spacing.lg,
  },
  loginBtn: {
    backgroundColor: colors.surfaceCard,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  loginBtnLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  signUpLink: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  signUpLinkLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.signupBlue,
  },
  pressed: {
    opacity: 0.85,
  },
});

