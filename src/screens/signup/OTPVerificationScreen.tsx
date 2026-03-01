import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { SignupStackParamList } from '../../navigation/SignupStack';
import { NavHeader, OTPInput, GradientButton } from '../../components';
import { colors, spacing } from '../../theme/constants';

export function OTPVerificationScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<SignupStackParamList, 'OTPVerification'>>();
  const route = useRoute<RouteProp<SignupStackParamList, 'OTPVerification'>>();
  const role = route.params?.role ?? 'patient';
  const [otp, setOtp] = useState('');

  const handleVerify = useCallback(() => {
    navigation.navigate('EnterDetails', { role });
  }, [navigation, role]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="OTP Verification" onBack={() => navigation.goBack()} />
      <View style={styles.content}>
        <View style={styles.iconWrap}>
          <View style={styles.shield}>
            <View style={styles.shieldInner} />
          </View>
        </View>
        <Text style={styles.otpLabel}>OTP</Text>
        <Text style={styles.verificationLabel}>Verification</Text>
        <Text style={styles.instruction}>
          To verify your account, enter the 4 digit OTP code that we sent to your mobile number.
        </Text>
        <OTPInput value={otp} onChange={setOtp} />
        <GradientButton label="Verify" onPress={handleVerify} />
        <GradientButton
          label="Resend OTP"
          variant="secondary"
          onPress={() => {}}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surfaceCard,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    alignItems: 'center',
  },
  iconWrap: {
    marginBottom: spacing.md,
  },
  shield: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: colors.signupCardBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldInner: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.signupBlue,
  },
  otpLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  verificationLabel: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  instruction: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: spacing.md,
  },
});
