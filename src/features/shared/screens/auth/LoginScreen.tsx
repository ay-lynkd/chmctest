import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import type { RootStackParamList } from '../../../../navigation/RootNavigator';
import type { SignupRole } from '../signup/RoleSelectionScreen';
import { colors, spacing, borderRadius } from '../../../../theme/constants';

export function LoginScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [role, setRole] = useState<SignupRole>('patient');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validate = useCallback(() => {
    let valid = true;
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail) {
      setEmailError('Email is required');
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setEmailError('Enter a valid email address');
      valid = false;
    } else {
      setEmailError('');
    }

    if (!trimmedPassword) {
      setPasswordError('Password is required');
      valid = false;
    } else if (trimmedPassword.length < 8) {
      setPasswordError('Password must be at least 8 characters');
      valid = false;
    } else {
      setPasswordError('');
    }

    return valid;
  }, [email, password]);

  const handleLogin = useCallback(() => {
    if (!validate()) {
      return;
    }

    if (role === 'doctor') {
      navigation.navigate('DoctorMain');
    } else if (role === 'vendor') {
      navigation.navigate('VendorMain');
    } else {
      navigation.navigate('Main');
    }
  }, [navigation, role, validate]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Login</Text>
          <View style={styles.subtitleRow}>
            <Text style={styles.subtitle}>I don't have an account? </Text>
            <Pressable onPress={() => navigation.navigate('Signup')}>
              <Text style={styles.createLink}>Create account</Text>
            </Pressable>
          </View>

          <View style={styles.inputWrap}>
            <View style={styles.inputInner}>
              <Ionicons
                name="mail-outline"
                size={20}
                color={colors.textMuted}
                style={styles.inputIconLeft}
              />
              <TextInput
                style={styles.inputFieldText}
                placeholder="Email ID or Username"
                placeholderTextColor="#B0B5C0"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (emailError) setEmailError('');
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
              {email.length > 0 && !emailError && (
                <Ionicons
                  name="checkmark-circle-outline"
                  size={20}
                  color={colors.primary}
                />
              )}
            </View>
            {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
          </View>

          <View style={styles.inputWrap}>
            <View style={styles.inputInner}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color={colors.textMuted}
                style={styles.inputIconLeft}
              />
              <TextInput
                style={styles.inputFieldText}
                placeholder="Password"
                placeholderTextColor="#B0B5C0"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (passwordError) setPasswordError('');
                }}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />
              <Pressable onPress={() => setShowPassword((v) => !v)}>
                <Ionicons
                  name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={20}
                  color={colors.textMuted}
                />
              </Pressable>
            </View>
            {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}
          </View>

          <View style={styles.optionsRow}>
            <Pressable style={styles.checkboxRow} onPress={() => setRememberMe(!rememberMe)}>
              <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
                {rememberMe && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
              </View>
              <Text style={styles.rememberText}>Remember me</Text>
            </Pressable>
            <Pressable onPress={() => navigation.navigate('ForgotPassword')}>
              <Text style={styles.forgotText}>Forgot Password</Text>
            </Pressable>
          </View>

          <View style={styles.roleToggleRow}>
            {(['patient', 'doctor', 'vendor'] as SignupRole[]).map((value) => {
              const isActive = role === value;
              const label =
                value === 'patient' ? 'Patient' : value === 'doctor' ? 'Doctor' : 'Vendor';
              return (
                <Pressable
                  key={value}
                  style={[
                    styles.roleChip,
                    isActive && styles.roleChipActive,
                  ]}
                  onPress={() => setRole(value)}
                >
                  <Text
                    style={[
                      styles.roleChipText,
                      isActive && styles.roleChipTextActive,
                    ]}
                  >
                    {label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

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

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or sign up with</Text>
            <View style={styles.dividerLine} />
          </View>

          <Pressable
            style={styles.socialBtnWrap}
            onPress={() =>
              Alert.alert('Coming soon', 'Google Sign-In will be enabled in a future update.')
            }
          >
            <LinearGradient
              colors={['#EA4335', '#FBBC05', '#34A853', '#4285F4']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.socialBtn}
            >
              <Text style={styles.googleIcon}>G</Text>
              <Text style={styles.socialBtnText}>Continue with Google</Text>
            </LinearGradient>
          </Pressable>

          <Pressable
            style={styles.appleBtnWrap}
            onPress={() =>
              Alert.alert('Coming soon', 'Apple Sign-In will be enabled in a future update.')
            }
          >
            <View style={styles.appleBtn}>
              <Ionicons name="logo-apple" size={22} color="#FFFFFF" />
              <Text style={styles.appleBtnText}>Continue with Apple</Text>
            </View>
          </Pressable>

          <Text style={styles.termsText}>
            By clicking "Sign Up" you agree to Recognotes{' '}
            <Text style={styles.termsLink}>Term of Use</Text>
            {'\n'}and <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  flex: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1A1A2E',
    marginBottom: 6,
  },
  subtitleRow: { flexDirection: 'row', marginBottom: 32 },
  subtitle: { fontSize: 14, color: '#8A8AA0' },
  createLink: { fontSize: 14, fontWeight: '600', color: colors.signupBlue },
  inputWrap: {
    marginBottom: 16,
  },
  inputInner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#E8ECF0',
    borderRadius: borderRadius.full,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  inputIconLeft: { marginRight: 12 },
  inputField: { flex: 1 },
  inputPlaceholder: { fontSize: 15, color: '#B0B5C0' },
  inputFieldText: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
    color: colors.error,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#E8ECF0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.signupBlue,
    borderColor: colors.signupBlue,
  },
  rememberText: { fontSize: 14, color: '#1A1A2E', fontWeight: '500' },
  forgotText: { fontSize: 14, fontWeight: '600', color: colors.signupBlue },
  roleToggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.full,
    padding: 4,
  },
  roleChip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleChipActive: {
    backgroundColor: colors.signupBlue,
  },
  roleChipText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  roleChipTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  loginBtnWrap: { borderRadius: borderRadius.xl, overflow: 'hidden', marginBottom: 24 },
  loginBtn: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: borderRadius.xl,
  },
  loginBtnText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#E8ECF0' },
  dividerText: { marginHorizontal: 16, fontSize: 13, color: '#B0B5C0' },
  socialBtnWrap: { borderRadius: borderRadius.xl, overflow: 'hidden', marginBottom: 14 },
  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 10,
    borderRadius: borderRadius.xl,
  },
  googleIcon: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  socialBtnText: { fontSize: 15, fontWeight: '600', color: '#FFFFFF' },
  appleBtnWrap: { borderRadius: borderRadius.xl, overflow: 'hidden', marginBottom: 24 },
  appleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 10,
    backgroundColor: '#000000',
    borderRadius: borderRadius.xl,
  },
  appleBtnText: { fontSize: 15, fontWeight: '600', color: '#FFFFFF' },
  termsText: {
    fontSize: 13,
    color: '#8A8AA0',
    textAlign: 'center',
    lineHeight: 20,
  },
  termsLink: { fontWeight: '600', color: '#1A1A2E' },
});

