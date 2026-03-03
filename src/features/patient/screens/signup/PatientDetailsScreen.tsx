import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import type { RootNavigationProp } from '../../../../navigation/RootNavigator';
import { colors, spacing, borderRadius } from '../../../../theme/constants';

function InputField({
  placeholder,
  value,
  onChangeText,
  rightIcon,
  secureTextEntry,
  keyboardType,
  error,
}: {
  placeholder: string;
  value: string;
  onChangeText: (t: string) => void;
  rightIcon?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'phone-pad' | 'email-address';
}) {
  return (
    <View style={inputStyles.wrapOuter}>
      <View style={inputStyles.wrap}>
        <TextInput
          style={inputStyles.input}
          placeholder={placeholder}
          placeholderTextColor="#B0B5C0"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
        />
        {rightIcon && (
          <Ionicons name={rightIcon as any} size={20} color="#B0B5C0" />
        )}
      </View>
      {error ? <Text style={inputStyles.errorText}>{error}</Text> : null}
    </View>
  );
}

const inputStyles = StyleSheet.create({
  wrapOuter: {
    marginBottom: 14,
  },
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#E8ECF0',
    borderRadius: borderRadius.full,
    paddingHorizontal: 18,
  },
  input: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 15,
    color: '#1A1A2E',
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
    color: colors.error,
  },
});

export function PatientDetailsScreen() {
  const navigation = useNavigation();
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleContinue = useCallback(() => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = 'Full name is required';
    if (!dob.trim()) nextErrors.dob = 'Date of birth is required';
    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(dob.trim())) {
      nextErrors.dob = 'Use DD/MM/YYYY format';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length !== 10) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number';
    }
    if (!email.trim()) {
      nextErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address';
    }
    if (!address.trim()) nextErrors.address = 'Address is required';
    if (!password.trim()) {
      nextErrors.password = 'Password is required';
    } else if (password.trim().length < 8) {
      nextErrors.password = 'Password must be at least 8 characters';
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const root = navigation.getParent()?.getParent() as RootNavigationProp | undefined;
    root?.navigate('Main');
  }, [navigation, fullName, dob, phone, email, address, password, confirmPassword]);

  const handleSignIn = useCallback(() => {
    const root = navigation.getParent()?.getParent() as RootNavigationProp | undefined;
    root?.navigate('Login');
  }, [navigation]);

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
          <Text style={styles.title}>Enter Your Details</Text>
          <View style={styles.subtitleRow}>
            <Text style={styles.subtitle}>Already have an account? </Text>
            <Pressable onPress={handleSignIn}>
              <Text style={styles.signInLink}>Sign In</Text>
            </Pressable>
          </View>

          <InputField
            placeholder="Enter full name"
            value={fullName}
            onChangeText={setFullName}
            error={errors.fullName}
          />
          <InputField
            placeholder="DD/MM/YYYY"
            value={dob}
            onChangeText={setDob}
            rightIcon="calendar-outline"
            error={errors.dob}
          />
          <InputField
            placeholder="+91"
            value={phone}
            onChangeText={(text) => setPhone(text.replace(/\D/g, ''))}
            keyboardType="phone-pad"
            error={errors.phone}
          />
          <InputField
            placeholder="Email ID"
            value={email}
            onChangeText={setEmail}
            rightIcon="checkmark-circle-outline"
            keyboardType="email-address"
            error={errors.email}
          />
          <InputField
            placeholder="Address"
            value={address}
            onChangeText={setAddress}
            error={errors.address}
          />
          <InputField
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            rightIcon="eye-off-outline"
            secureTextEntry
            error={errors.password}
          />
          <InputField
            placeholder="Confirm Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            rightIcon="eye-off-outline"
            secureTextEntry
            error={errors.confirmPassword}
          />

          <Text style={styles.attachLabel}>Attachments</Text>
          <Pressable style={styles.attachBox}>
            <Text style={styles.attachText}>
              Drag/Drop files here. You can upload a maximum of 5 files, 5MB each.
            </Text>
            <Ionicons name="link-outline" size={20} color="#B0B5C0" />
          </Pressable>

          <Pressable onPress={handleContinue} style={styles.btnWrap}>
            <LinearGradient
              colors={[colors.signupBlue, colors.signupBlueDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.btn}
            >
              <Text style={styles.btnText}>Continue</Text>
            </LinearGradient>
          </Pressable>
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
    fontSize: 26,
    fontWeight: '800',
    color: '#1A1A2E',
    marginBottom: 6,
  },
  subtitleRow: { flexDirection: 'row', marginBottom: 28 },
  subtitle: { fontSize: 14, color: '#8A8AA0' },
  signInLink: { fontSize: 14, fontWeight: '600', color: colors.signupBlue },
  attachLabel: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 10,
    marginTop: 8,
  },
  attachBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#E8ECF0',
    borderRadius: borderRadius.lg,
    borderStyle: 'dashed',
    padding: 20,
    marginBottom: 28,
    gap: 12,
  },
  attachText: {
    flex: 1,
    fontSize: 13,
    color: '#B0B5C0',
    lineHeight: 20,
  },
  btnWrap: { borderRadius: borderRadius.xl, overflow: 'hidden' },
  btn: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: borderRadius.xl,
  },
  btnText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
});
