import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { CartStackParamList } from '../navigation/CartStack';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

const TOTAL_AMOUNT = 71999;

type PaymentMethod = 'gpay' | 'phonepe' | 'paytm';

export function PaymentScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<CartStackParamList>>();
  const [selectedUPI, setSelectedUPI] = useState<PaymentMethod>('gpay');

  const onBack = useCallback(() => navigation.goBack(), [navigation]);
  const onPayNow = useCallback(() => {
    navigation.navigate('OrderConfirmation');
  }, [navigation]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={onBack} hitSlop={12}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalValue}>₹{TOTAL_AMOUNT.toLocaleString('en-IN')}</Text>
        </View>

        <Text style={styles.sectionTitle}>Offers</Text>
        <Text style={styles.sectionSubtitle}>Coupon Offers</Text>
        <View style={styles.cashbackBanner}>
          <Ionicons name="pricetag" size={24} color={colors.accent} />
          <Text style={styles.cashbackText}>Get Rs 5000 Cashback</Text>
        </View>
        <Text style={styles.couponDesc}>Extra 15% cashback</Text>
        <Text style={styles.couponDesc}>Up to Rs 5000 on your first order</Text>
        <View style={styles.couponRow}>
          <View style={styles.couponField}>
            <Text style={styles.couponCode}>FIRST15</Text>
          </View>
          <View style={styles.appliedBtn}>
            <Text style={styles.appliedBtnText}>Applied</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Pay by any UPI App</Text>
        <View style={styles.card}>
          <Pressable
            style={styles.optionRow}
            onPress={() => setSelectedUPI('gpay')}
            hitSlop={8}
          >
            <View style={styles.optionIcon} />
            <Text style={styles.optionLabel}>Google Pay</Text>
            <View style={[styles.radio, selectedUPI === 'gpay' && styles.radioSelected]}>
              {selectedUPI === 'gpay' && <View style={styles.radioInner} />}
            </View>
          </Pressable>
          <Pressable
            style={styles.optionRow}
            onPress={() => setSelectedUPI('phonepe')}
            hitSlop={8}
          >
            <View style={styles.optionIcon} />
            <Text style={styles.optionLabel}>PhonePe</Text>
            <View style={[styles.radio, selectedUPI === 'phonepe' && styles.radioSelected]}>
              {selectedUPI === 'phonepe' && <View style={styles.radioInner} />}
            </View>
          </Pressable>
          <Pressable
            style={styles.optionRow}
            onPress={() => setSelectedUPI('paytm')}
            hitSlop={8}
          >
            <View style={styles.optionIcon} />
            <Text style={styles.optionLabel}>Paytm</Text>
            <View style={[styles.radio, selectedUPI === 'paytm' && styles.radioSelected]}>
              {selectedUPI === 'paytm' && <View style={styles.radioInner} />}
            </View>
          </Pressable>
          <Pressable style={styles.addRow} hitSlop={8}>
            <View style={styles.addIconWrap}>
              <Ionicons name="add" size={24} color={colors.textSecondary} />
            </View>
            <View style={styles.addTextWrap}>
              <Text style={styles.addTitle}>Add New UPI ID</Text>
              <Text style={styles.addSub}>You need to have a registered UPI ID</Text>
            </View>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Credit & Debit Cards</Text>
        <View style={styles.card}>
          <Pressable style={styles.addRow} hitSlop={8}>
            <View style={styles.addIconWrap}>
              <Ionicons name="add" size={24} color={colors.textSecondary} />
            </View>
            <View style={styles.addTextWrap}>
              <Text style={styles.addTitle}>Add New Card</Text>
              <Text style={styles.addSub}>Save and Pay via Cards</Text>
            </View>
          </Pressable>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <View style={styles.bottomBar}>
        <Text style={styles.bottomTotal}>₹{TOTAL_AMOUNT.toLocaleString('en-IN')}</Text>
        <Pressable style={styles.payBtn} onPress={onPayNow}>
          <LinearGradient
            colors={[colors.signupBlue, colors.signupBlueDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.payBtnGradient}
          >
            <Text style={styles.payBtnText}>Pay Now</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surfaceCard,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: { padding: spacing.xs },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  headerRight: { width: 32 },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: spacing.xl },
  totalCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.lg,
    ...cardShadow,
  },
  totalLabel: { fontSize: 15, fontWeight: '500', color: colors.text },
  totalValue: { fontSize: 15, fontWeight: '600', color: colors.text },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  cashbackBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: '#E8F5E9',
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
  },
  cashbackText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.accentDark,
  },
  couponDesc: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  couponRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  couponField: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: spacing.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#C8E6C9',
    borderRadius: borderRadius.sm,
  },
  couponCode: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  appliedBtn: {
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary,
  },
  appliedBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  card: {
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...cardShadow,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  optionIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surface,
    marginRight: spacing.md,
  },
  optionLabel: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.primary,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.sm,
  },
  addIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  addTextWrap: { flex: 1 },
  addTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  addSub: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  bottomSpacer: { height: 100 },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingBottom: 34,
    backgroundColor: colors.surfaceCard,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  bottomTotal: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  payBtn: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
  },
  payBtnGradient: {
    paddingVertical: 14,
    paddingHorizontal: spacing.xl,
  },
  payBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
