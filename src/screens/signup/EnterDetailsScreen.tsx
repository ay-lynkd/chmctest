import React, { useState, useCallback } from 'react';
import { View, ScrollView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { SignupStackParamList } from '../../navigation/SignupStack';
import { NavHeader, LabeledInput, GradientButton } from '../../components';
import { colors, spacing } from '../../theme/constants';

export function EnterDetailsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<SignupStackParamList, 'EnterDetails'>>();
  const route = useRoute<RouteProp<SignupStackParamList, 'EnterDetails'>>();
  const role = route.params?.role ?? 'patient';
  const [fullName, setFullName] = useState('');
  const [degree, setDegree] = useState('');
  const [experience, setExperience] = useState('');
  const [education, setEducation] = useState('');

  const handleNext = useCallback(() => {
    navigation.navigate('KYCDetails', { role });
  }, [navigation, role]);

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
          <LabeledInput
            label="Full Name"
            placeholder="Enter Name"
            value={fullName}
            onChangeText={setFullName}
          />
          <LabeledInput
            label="Degree"
            placeholder="Enter Degree"
            value={degree}
            onChangeText={setDegree}
          />
          <LabeledInput
            label="Experience"
            placeholder="Enter Experience"
            value={experience}
            onChangeText={setExperience}
          />
          <LabeledInput
            label="Education"
            placeholder="Enter Experience"
            value={education}
            onChangeText={setEducation}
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
});
