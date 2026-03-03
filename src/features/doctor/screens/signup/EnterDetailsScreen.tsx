import React, { useState, useCallback } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Text,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { SignupStackParamList } from '../../../../navigation/SignupStack';
import type { RootNavigationProp } from '../../../../navigation/RootNavigator';
import { NavHeader, LabeledInput, GradientButton } from '../../../../components';
import { colors, spacing } from '../../../../theme/constants';

export function EnterDetailsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<SignupStackParamList, 'EnterDetails'>>();
  const route = useRoute<RouteProp<SignupStackParamList, 'EnterDetails'>>();
  const role = route.params?.role ?? 'patient';
  const [fullName, setFullName] = useState('');
  const [degree, setDegree] = useState('');
  const [experience, setExperience] = useState('');
  const [education, setEducation] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleNext = useCallback(() => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = 'Full name is required';
    if (!degree.trim()) nextErrors.degree = 'Degree is required';
    if (!experience.trim()) nextErrors.experience = 'Experience is required';
    if (!education.trim()) nextErrors.education = 'Education is required';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    navigation.navigate('FeeDetails', { role });
  }, [navigation, role, fullName, degree, experience, education]);

  const handleSignIn = useCallback(() => {
    const root = navigation.getParent()?.getParent() as RootNavigationProp | undefined;
    root?.navigate('Login');
  }, [navigation]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Enter Your Details" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          style={styles.scroll}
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

          <LabeledInput
            label="Full Name *"
            placeholder="Enter Name"
            value={fullName}
            onChangeText={setFullName}
            error={errors.fullName}
          />
          <LabeledInput
            label="Degree *"
            placeholder="Enter Degree"
            value={degree}
            onChangeText={setDegree}
            error={errors.degree}
          />
          <LabeledInput
            label="Experience *"
            placeholder="Enter Experience"
            value={experience}
            onChangeText={setExperience}
            error={errors.experience}
          />
          <LabeledInput
            label="Education *"
            placeholder="Enter Education"
            value={education}
            onChangeText={setEducation}
            error={errors.education}
          />
        </ScrollView>
        <View style={styles.footer}>
          <GradientButton label="Next" onPress={handleNext} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboard: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  footer: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 6,
  },
  subtitleRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  signInLink: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.signupBlue,
  },
});
