import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, spacing, borderRadius, cardShadow } from '../../../theme/constants';
import type { CartStackParamList } from '../../../navigation/CartStack';

type Nav = NativeStackNavigationProp<CartStackParamList>;

export function OrderConfirmationScreen() {
  const navigation = useNavigation<Nav>();

  const handleGoHome = () => {
    // Go back to the root Cart tab, then to home tab via parent if available
    navigation.popToTop();
    const parent = navigation.getParent();
    const state = parent?.getState() as any;
    const hasHome = state?.routeNames?.includes?.('Home');
    if (hasHome) {
      parent?.navigate('Home');
    }
  };

  const handleViewOrders = () => {
    // For now just pop to Cart root where orders/cart can be reviewed
    navigation.popToTop();
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.card}>
        <View style={styles.iconCircle}>
          <Ionicons name="checkmark-circle" size={48} color={colors.accent} />
        </View>
        <Text style={styles.title}>Payment Successful</Text>
        <Text style={styles.subtitle}>
          Your order has been placed. You can track it from your cart and order history once backend
          integration is available.
        </Text>

        <View style={styles.actions}>
          <Pressable style={styles.primaryBtn} onPress={handleViewOrders}>
            <Text style={styles.primaryText}>View Cart</Text>
          </Pressable>
          <Pressable style={styles.secondaryBtn} onPress={handleGoHome}>
            <Text style={styles.secondaryText}>Back to Home</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  card: {
    width: '100%',
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    alignItems: 'center',
    ...cardShadow,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  actions: {
    width: '100%',
    gap: spacing.sm,
  },
  primaryBtn: {
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    backgroundColor: colors.signupBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  secondaryBtn: {
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
});

