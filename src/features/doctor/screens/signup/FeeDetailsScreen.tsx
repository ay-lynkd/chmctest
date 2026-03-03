import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { RootNavigationProp } from '../../../../navigation/RootNavigator';
import { NavHeader, LabeledInput, GradientButton, CheckboxWithText } from '../../../../components';
import { colors, spacing, typography } from '../../../../theme/constants';

const TERMS_TEXT =
  'You agree to provide correct information and use the service only for booking and consulting with doctors. The app only connects patients and doctors — medical advice is the responsibility of the doctor.';

export function FeeDetailsScreen() {
  const navigation = useNavigation();
  const [hospitalAnswer, setHospitalAnswer] = useState('');
  const [consultationFee, setConsultationFee] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = useCallback(() => {
    const nextErrors: Record<string, string> = {};
    if (!hospitalAnswer.trim()) nextErrors.hospitalAnswer = 'Please select Yes or No';
    if (!consultationFee.trim()) {
      nextErrors.consultationFee = 'Consultation fee is required';
    } else if (!/^\d+(\.\d{1,2})?$/.test(consultationFee.trim())) {
      nextErrors.consultationFee = 'Enter a valid amount';
    }
    if (!termsAccepted) {
      nextErrors.terms = 'You must accept the terms to continue';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const root = navigation.getParent()?.getParent() as RootNavigationProp | undefined;
    root?.navigate('DoctorMain');
  }, [termsAccepted, navigation, hospitalAnswer, consultationFee]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Fee Details" onBack={() => navigation.goBack()} />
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
          <LabeledInput
            label="Currently Working in any Hospital *"
            placeholder="Select Yes or No"
            value={hospitalAnswer}
            onChangeText={setHospitalAnswer}
            rightIcon="chevron-forward"
            onRightPress={() =>
              setHospitalAnswer((prev) => (prev === 'Yes' ? 'No' : 'Yes'))
            }
            error={errors.hospitalAnswer}
          />
          <LabeledInput
            label="Consultation Fee *"
            placeholder="Enter Your Fee"
            value={consultationFee}
            onChangeText={setConsultationFee}
            keyboardType="numeric"
            error={errors.consultationFee}
          />
          <Text style={styles.termsHeading}>Terms and Conditions</Text>
          <CheckboxWithText
            checked={termsAccepted}
            onToggle={() => setTermsAccepted((v) => !v)}
            text={TERMS_TEXT}
          />
          {errors.terms ? (
            <Text style={{ fontSize: 12, color: colors.error, marginTop: spacing.xs }}>
              {errors.terms}
            </Text>
          ) : null}
        </ScrollView>
        <View style={styles.footer}>
          <GradientButton label="Submit" onPress={handleSubmit} />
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
  termsHeading: {
    ...typography.title,
    color: colors.text,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  footer: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
    backgroundColor: colors.background,
  },
});
