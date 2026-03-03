import React, { useState, useCallback } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { SignupStackParamList } from '../../../../navigation/SignupStack';
import { NavHeader, LabeledInput, GradientButton } from '../../../../components';
import { colors, spacing } from '../../../../theme/constants';

export function VendorShopDetailsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<SignupStackParamList>>();
  const [shopType, setShopType] = useState('Medical Shop');
  const [establishName, setEstablishName] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleNext = useCallback(() => {
    const nextErrors: Record<string, string> = {};
    if (!shopType.trim()) nextErrors.shopType = 'Shop type is required';
    if (!establishName.trim()) nextErrors.establishName = 'Establishment name is required';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    navigation.navigate('VendorShopInfo', { role: 'vendor' });
  }, [navigation, shopType, establishName]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Enter Your Details" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <LabeledInput
            label="Select the Shop *"
            placeholder="Medical Shop"
            value={shopType}
            onChangeText={setShopType}
            rightIcon="chevron-down"
            error={errors.shopType}
          />
          <LabeledInput
            label="Name of the Establish *"
            placeholder="Enter Name of Establish"
            value={establishName}
            onChangeText={setEstablishName}
            error={errors.establishName}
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
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: spacing.xl },
  footer: { padding: spacing.md, paddingBottom: spacing.xl, backgroundColor: colors.background },
});
