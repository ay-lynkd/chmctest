import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import type { RootStackParamList } from '../../../../navigation/RootNavigator';
import { colors, spacing, borderRadius } from '../../../../theme/constants';

export function PhoneLoginScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleLogin = useCallback(() => {
    const digits = phone.replace(/\D/g, '');
    if (digits.length !== 10) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    navigation.navigate('Signup');
  }, [navigation, phone]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.content}>
          <Text style={styles.title}>Login</Text>
          <Text style={styles.subtitle}>Enter your phone number to proceed</Text>

          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              placeholder="+91 Enter Mobile Number"
              placeholderTextColor="#B0B5C0"
              value={phone}
              onChangeText={(text) => {
                const digits = text.replace(/\D/g, '');
                setPhone(digits);
                if (error) setError('');
              }}
              keyboardType="phone-pad"
              maxLength={10}
            />
          </View>
          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <Pressable onPress={handleLogin} style={styles.loginBtnWrap}>
            <LinearGradient
              colors={[colors.signupBlue, colors.signupBlueDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.loginBtn}
            >
              <Text style={styles.loginBtnText}>Login</Text>
            </LinearGradient>
          </Pressable>

          <Text style={styles.termsText}>
            By clicking "Sign Up" you agree to Recognotes{' '}
            <Text style={styles.termsLink}>Term of Use</Text>
            {'\n'}and <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  flex: { flex: 1 },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1A1A2E',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#8A8AA0',
    marginBottom: 32,
  },
  inputWrap: {
    borderWidth: 1.5,
    borderColor: '#E8ECF0',
    borderRadius: borderRadius.full,
    paddingHorizontal: 18,
    marginBottom: 20,
  },
  input: {
    paddingVertical: 16,
    fontSize: 15,
    color: '#1A1A2E',
  },
  errorText: {
    fontSize: 12,
    color: colors.error,
    marginBottom: spacing.sm,
  },
  loginBtnWrap: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    marginBottom: 24,
  },
  loginBtn: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: borderRadius.xl,
  },
  loginBtnText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  termsText: {
    fontSize: 13,
    color: '#8A8AA0',
    textAlign: 'center',
    lineHeight: 20,
  },
  termsLink: { fontWeight: '600', color: '#1A1A2E' },
});

