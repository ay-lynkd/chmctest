import React, { useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { SignupStackParamList } from '../../../../navigation/SignupStack';
import type { RootNavigationProp } from '../../../../navigation/RootNavigator';
import { NavHeader, UploadCard, GradientButton } from '../../../../components';
import { colors, spacing } from '../../../../theme/constants';

export function KYCDetailsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<SignupStackParamList, 'VendorKYC'>>();
  const route = useRoute<RouteProp<SignupStackParamList, 'VendorKYC'>>();
  const role = route.params?.role ?? 'patient';

  const handleNext = useCallback(() => {
    if (role === 'vendor') {
      navigation.navigate('ServiceAvailability', { role });
    } else {
      const root = navigation.getParent()?.getParent() as RootNavigationProp | undefined;
      root?.navigate('Main');
    }
  }, [navigation, role]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="KYC Details" onBack={() => navigation.goBack()} />
      <View style={styles.content}>
        <View style={styles.cards}>
          <UploadCard title="Upload Pan Card" onUpload={() => {}} />
          <UploadCard title="Upload Aadhar" onUpload={() => {}} />
        </View>
      </View>
      <View style={styles.footer}>
        <GradientButton label="Next" onPress={handleNext} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  cards: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  footer: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
    backgroundColor: colors.background,
  },
});
