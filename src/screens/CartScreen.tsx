import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { PriceDetailsSummary, CartProductCard, AppointmentCartCard, GradientButton } from '../components';
import { colors, spacing } from '../theme/constants';

type CartTab = 'ecommerce' | 'appointments';

const MOCK_PRODUCTS = [
  { id: '1', name: 'Himalaya Cystone - Himalaya Wellness', price: '₹300', originalPrice: '₹600', rating: '4.5', reviewCount: '2,495', quantity: 2 },
  { id: '2', name: 'Himalaya Cystone - Himalaya Wellness', price: '₹300', originalPrice: '₹600', rating: '4.5', reviewCount: '2,495', quantity: 2 },
];

const MOCK_APPOINTMENTS = [
  { id: 'a1', doctorName: 'Dr. Robert Johnson', specialty: 'Dentist', date: '29 Aug. 2025', time: '10:30 AM', mode: 'Zoom' },
  { id: 'a2', doctorName: 'Dr. Robert Johnson', specialty: 'Dentist', date: '29 Aug. 2025', time: '10:30 AM', mode: 'Zoom' },
];

const PRICE = 160999;
const DISCOUNT = 9999;
const TAX = 1000;
const TOTAL = 150999;

export function CartScreen() {
  const navigation = useNavigation();
  const [tab, setTab] = useState<CartTab>('ecommerce');
  const [products, setProducts] = useState(MOCK_PRODUCTS);

  const onProceedToCheckout = useCallback(() => {
    (navigation as { navigate: (name: string) => void }).navigate('Checkout');
  }, [navigation]);

  const updateQty = useCallback((id: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(1, p.quantity + delta) } : p
      )
    );
  }, []);

  const itemCount = tab === 'ecommerce' ? products.length : MOCK_APPOINTMENTS.length;

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>My Cart</Text>
      </View>

      <View style={styles.tabs}>
        <View style={styles.tabRow}>
          <Pressable style={styles.tabTouch} onPress={() => setTab('ecommerce')} hitSlop={8}>
            <Text style={[styles.tabText, tab === 'ecommerce' && styles.tabTextActive]}>
              E-Commerce
            </Text>
          </Pressable>
          <View style={styles.tabDivider} />
          <Pressable style={styles.tabTouch} onPress={() => setTab('appointments')} hitSlop={8}>
            <Text style={[styles.tabText, tab === 'appointments' && styles.tabTextActive]}>
              Appointments
            </Text>
          </Pressable>
        </View>
        <View style={styles.tabUnderline}>
          <View style={[styles.tabUnderlineFill, tab === 'ecommerce' ? styles.underlineLeft : styles.underlineRight]} />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {tab === 'ecommerce' && (
          <>
            {products.map((p) => (
              <CartProductCard
                key={p.id}
                id={p.id}
                name={p.name}
                price={p.price}
                originalPrice={p.originalPrice}
                rating={p.rating}
                reviewCount={p.reviewCount}
                quantity={p.quantity}
                onQuantityChange={(delta) => updateQty(p.id, delta)}
              />
            ))}
          </>
        )}
        {tab === 'appointments' && (
          <>
            {MOCK_APPOINTMENTS.map((apt) => (
              <AppointmentCartCard
                key={apt.id}
                id={apt.id}
                doctorName={apt.doctorName}
                specialty={apt.specialty}
                date={apt.date}
                time={apt.time}
                mode={apt.mode}
                onReschedule={() => {}}
                onCancel={() => {}}
              />
            ))}
          </>
        )}

        <PriceDetailsSummary
          itemCount={itemCount}
          price={PRICE}
          discount={DISCOUNT}
          tax={TAX}
          total={TOTAL}
          discountColor={colors.primary}
        />
        <GradientButton label="Proceed to Checkout" onPress={onProceedToCheckout} />
        <View style={styles.footerSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surfaceCard,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },
  tabs: {
    backgroundColor: colors.surfaceCard,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  tabTouch: {
    flex: 1,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: spacing.sm,
  },
  tabTextActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  tabDivider: {
    width: 1,
    height: 20,
    backgroundColor: colors.border,
  },
  tabUnderline: {
    height: 2,
    backgroundColor: colors.border,
    marginHorizontal: spacing.md,
  },
  tabUnderlineFill: {
    height: 2,
    backgroundColor: colors.primary,
    width: '50%',
  },
  underlineLeft: { alignSelf: 'flex-start' },
  underlineRight: { alignSelf: 'flex-end' },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: spacing.xl },
  footerSpacer: { height: 40 },
});
