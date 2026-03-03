import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import type { SignupStackParamList } from '../../../../navigation/SignupStack';
import { colors, spacing, borderRadius } from '../../../../theme/constants';

export type SignupRole = 'patient' | 'doctor' | 'vendor';

export function RoleSelectionScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<SignupStackParamList, 'RoleSelection'>>();
  const roles: { key: SignupRole; label: string; icon: 'person' | 'medkit' | 'heart' }[] = [
    { key: 'patient', label: "I'm a Patient", icon: 'person' },
    { key: 'doctor', label: "I'm a Doctor", icon: 'medkit' },
    { key: 'vendor', label: "I'm a Vendor", icon: 'heart' },
  ];

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Text style={styles.title}>Select who you are..?</Text>
      <View style={styles.cards}>
        {roles.map((r) => (
          <Pressable
            key={r.key}
            style={({ pressed }) => [styles.cardWrap, pressed && styles.pressed]}
            onPress={() => navigation.navigate('OTPVerification', { role: r.key })}
            hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
          >
            <LinearGradient
              colors={[colors.signupBlue, colors.signupBlueDark]}
              style={styles.card}
            >
              <View style={styles.iconWrap}>
                <Ionicons name={r.icon as 'person'} size={48} color="#FFFFFF" />
              </View>
              <Text style={styles.cardLabel}>{r.label}</Text>
            </LinearGradient>
          </Pressable>
        ))}
      </View>
      <View style={styles.waveWrap}>
        <View style={[styles.wave, styles.waveTop]} />
        <View style={[styles.wave, styles.waveBottom]} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surfaceCard,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  cards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  cardWrap: {
    flex: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  card: {
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 160,
  },
  iconWrap: {
    marginBottom: spacing.sm,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.9,
  },
  waveWrap: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    overflow: 'hidden',
  },
  wave: {
    position: 'absolute',
    left: '-10%',
    right: '-10%',
    height: 80,
    borderRadius: 40,
    opacity: 0.3,
  },
  waveTop: {
    bottom: 50,
    backgroundColor: colors.signupBlue,
  },
  waveBottom: {
    bottom: 20,
    backgroundColor: colors.signupBlueDark,
  },
});

