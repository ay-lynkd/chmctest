import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import type { SignupStackParamList } from '../../../../navigation/SignupStack';
import { OTPInput, GradientButton } from '../../../../components';
import { colors, spacing } from '../../../../theme/constants';

export function OTPVerificationScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<SignupStackParamList, 'OTPVerification'>>();
  const route = useRoute<RouteProp<SignupStackParamList, 'OTPVerification'>>();
  const role = route.params?.role ?? 'patient';
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [resendSeconds, setResendSeconds] = useState(0);

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = setInterval(() => {
      setResendSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendSeconds]);

  const handleVerify = useCallback(() => {
    if (otp.length !== 4) {
      setError('Enter the 4-digit OTP');
      return;
    }
    setError('');
    switch (role) {
      case 'patient':
        navigation.navigate('UploadProfilePic', { role });
        break;
      case 'doctor':
        navigation.navigate('EnterDetails', { role });
        break;
      case 'vendor':
        navigation.navigate('VendorShopDetails', { role });
        break;
    }
  }, [navigation, role, otp]);

  const handleResend = useCallback(() => {
    setOtp('');
    setError('');
    setResendSeconds(60);
  }, []);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={24} color="#1A1A2E" />
      </Pressable>

      <View style={styles.content}>
        <View style={styles.shieldWrap}>
          <View style={styles.shield}>
            <Ionicons name="shield-checkmark" size={36} color="#FFFFFF" />
          </View>
        </View>

        <Text style={styles.otpLabel}>OTP</Text>
        <Text style={styles.verificationLabel}>Verification</Text>
        <Text style={styles.instruction}>
          To verify your account, enter the 4 digit OTP code that we sent to your mobile number
        </Text>

        <OTPInput
          value={otp}
          onChange={(code) => {
            setOtp(code);
            if (error) setError('');
          }}
          onComplete={handleVerify}
        />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <View style={styles.buttons}>
          <GradientButton label="Verify" onPress={handleVerify} />
          <GradientButton
            label={resendSeconds > 0 ? `Resend OTP in ${resendSeconds}s` : 'Resend OTP'}
            variant="secondary"
            onPress={handleResend}
            disabled={resendSeconds > 0}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  backBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
    marginTop: spacing.sm,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -40,
  },
  shieldWrap: {
    marginBottom: spacing.md,
  },
  shield: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: colors.signupBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 2,
  },
  verificationLabel: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1A1A2E',
    marginBottom: spacing.md,
  },
  instruction: {
    fontSize: 14,
    color: '#8A8AA0',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  buttons: {
    width: '100%',
    marginTop: spacing.lg,
    gap: 4,
  },
  errorText: {
    fontSize: 12,
    color: colors.error,
    marginTop: -spacing.sm,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
});

