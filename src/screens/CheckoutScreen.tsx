import React, { useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { DeliveryCard, PriceDetailsSummary, GradientButton } from '../components';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

const DELIVERY = {
  type: 'HOME',
  address: 'Electronic City Phase 2, Infosys Office Gate 1., 3rd Building, Bengaluru, 560100',
  phone: '+91 9876923456',
};

const ORDER_ITEMS = [
  { id: '1', name: 'Himalaya Cystone - Himalaya Wellness', qty: 2, price: '₹300' },
  { id: '2', name: 'Reactin 50 Tablet', qty: 2, price: '₹300' },
  { id: '3', name: 'Himalaya Cystone Syrup', qty: 2, price: '₹300' },
  { id: '4', name: 'Aceclofenac & Paracetamol Tablets', qty: 2, price: '₹300' },
  { id: '5', name: 'Himalaya Cystone - Himalaya Wellness', qty: 2, price: '₹300' },
  { id: '6', name: 'Reactin 50 Tablet', qty: 2, price: '₹300' },
];

const PRICE = 160999;
const DISCOUNT = 9999;
const TAX = 1000;
const TOTAL = 150999;

export function CheckoutScreen() {
  const navigation = useNavigation();

  const onBack = useCallback(() => navigation.goBack(), [navigation]);
  const onPlaceOrder = useCallback(() => {
    (navigation as { navigate: (name: string) => void }).navigate('Payment');
  }, [navigation]);

  const renderItem = useCallback(
    ({ item }: { item: (typeof ORDER_ITEMS)[0] }) => (
      <View style={styles.orderItem}>
        <View style={styles.orderImage} />
        <View style={styles.orderContent}>
          <Text style={styles.orderName} numberOfLines={2}>{item.name}</Text>
          <View style={styles.orderMeta}>
            <Text style={styles.orderQty}>Qty: {item.qty}</Text>
            <Text style={styles.orderPrice}>{item.price}</Text>
          </View>
        </View>
      </View>
    ),
    []
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={onBack} hitSlop={12}>
          <Ionicons name="chevron-back" size={24} color={colors.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={styles.headerRight} />
      </View>

      <FlatList
        data={ORDER_ITEMS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <DeliveryCard
              type={DELIVERY.type}
              address={DELIVERY.address}
              phone={DELIVERY.phone}
              onChange={() => {}}
            />
            <Text style={styles.sectionTitle}>Order Summary</Text>
          </View>
        }
        ListFooterComponent={
          <View>
            <PriceDetailsSummary
              itemCount={ORDER_ITEMS.length}
              price={PRICE}
              discount={DISCOUNT}
              tax={TAX}
              total={TOTAL}
            />
            <GradientButton label="Place Order" onPress={onPlaceOrder} />
            <View style={styles.footerSpacer} />
          </View>
        }
        contentContainerStyle={styles.listContent}
        windowSize={6}
        initialNumToRender={8}
        showsVerticalScrollIndicator={false}
      />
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
    color: colors.primary,
  },
  headerRight: { width: 32 },
  listContent: { padding: spacing.md, paddingBottom: spacing.xl },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  orderItem: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    padding: spacing.sm,
    marginBottom: spacing.sm,
    ...cardShadow,
  },
  orderImage: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surface,
    marginRight: spacing.md,
  },
  orderContent: { flex: 1, minWidth: 0 },
  orderName: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  orderMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderQty: { fontSize: 12, color: colors.textSecondary },
  orderPrice: { fontSize: 13, fontWeight: '700', color: colors.text },
  footerSpacer: { height: 40 },
});
