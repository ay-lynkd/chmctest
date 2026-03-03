import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NavHeader } from '../../../components';
import { colors, spacing } from '../../../theme/constants';

export function VendorScheduleDeliveryScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Schedule Delivery" onBack={() => navigation.goBack()} />
      <View style={styles.content}>
        <Text style={styles.placeholder}>
          Vendor Schedule Delivery screen (frontend placeholder).
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    flex: 1,
    padding: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholder: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

