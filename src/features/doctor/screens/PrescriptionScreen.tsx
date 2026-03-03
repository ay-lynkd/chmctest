import React, { useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { GradientButton } from '../../../components';
import { colors, spacing, borderRadius, cardShadow } from '../../../theme/constants';

const MOCK_ITEMS = [
  { id: '1', name: 'Himalaya Cystone Syrup', dosage: '40 Tablets | Morning & Evening', price: '₹300', originalPrice: '₹600' },
  { id: '2', name: 'Himalaya P-650 Tablets', dosage: '40 Tablets | Morning & Evening', price: '₹300', originalPrice: '₹600' },
  { id: '3', name: 'Himalaya Reactin 50 Tablet', dosage: '40 Tablets | Morning & Evening', price: '₹300', originalPrice: '₹600' },
  { id: '4', name: 'Aceclofenac & Paracetamol Tab....', dosage: '40 Tablets | Morning & Evening', price: '₹300', originalPrice: '₹600' },
  { id: '5', name: 'Himalaya Cystone Syrup', dosage: '40 Tablets | Morning & Evening', price: '₹300', originalPrice: '₹600' },
  { id: '6', name: 'Himalaya P-650 Tablets', dosage: '40 Tablets | Morning & Evening', price: '₹300', originalPrice: '₹600' },
  { id: '7', name: 'Himalaya Reactin 50 Tablet', dosage: '40 Tablets | Morning & Evening', price: '₹300', originalPrice: '₹600' },
];

const PRESCRIPTION_ITEM_HEIGHT = 100;

export function PrescriptionScreen() {
  const navigation = useNavigation();
  const itemCount = MOCK_ITEMS.length;
  const priceTotal = 160999;
  const discount = 9999;
  const tax = 1000;
  const total = 150999;

  const onBack = () => navigation.goBack();

  const onPlaceOrder = useCallback(() => {
    const parent = navigation.getParent();
    const state = parent?.getState() as any;
    const hasCartTab = state?.routeNames?.includes?.('Cart');

    if (hasCartTab) {
      parent?.navigate('Cart', { screen: 'Payment' });
      return;
    }

    // Fallback for roles without a Cart tab yet
    navigation.goBack();
  }, [navigation]);

  const renderItem = useCallback(
    ({ item }: { item: (typeof MOCK_ITEMS)[0] }) => (
      <View style={styles.itemCard}>
        <View style={styles.itemImage} />
        <View style={styles.itemContent}>
          <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
          <Text style={styles.itemDosage}>{item.dosage}</Text>
          <View style={styles.itemPriceRow}>
            <Text style={styles.itemPrice}>{item.price}</Text>
            <Text style={styles.itemOriginalPrice}>{item.originalPrice}</Text>
          </View>
        </View>
      </View>
    ),
    []
  );

  const formatRupee = (n: number) => `₹${n.toLocaleString('en-IN')}`;

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={onBack} hitSlop={12}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Prescription</Text>
        <Pressable style={styles.headerRight} hitSlop={8}>
          <Ionicons name="share-social" size={22} color={colors.text} />
        </Pressable>
      </View>

      <Text style={styles.categoryTitle}>Tablets</Text>

      <FlatList
        data={MOCK_ITEMS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        windowSize={5}
        initialNumToRender={8}
        maxToRenderPerBatch={6}
        removeClippedSubviews={true}
        getItemLayout={(_: unknown, index: number) => ({
          length: PRESCRIPTION_ITEM_HEIGHT + spacing.md,
          offset: (PRESCRIPTION_ITEM_HEIGHT + spacing.md) * index,
          index,
        })}
        ListFooterComponent={
          <>
            <View style={styles.priceSection}>
              <Text style={styles.priceSectionTitle}>Price Details</Text>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Price ({itemCount} item)</Text>
                <Text style={styles.priceValue}>{formatRupee(priceTotal)}</Text>
              </View>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Discount</Text>
                <Text style={styles.discountValue}>- {formatRupee(discount)}</Text>
              </View>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Tax Included</Text>
                <Text style={styles.priceValue}>{formatRupee(tax)}</Text>
              </View>
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>{formatRupee(total)}</Text>
              </View>
            </View>
            <GradientButton label="Place Order" onPress={onPlaceOrder} />
            <View style={styles.footerSpacer} />
          </>
        }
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
    color: colors.text,
  },
  headerRight: { padding: spacing.xs },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...cardShadow,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surface,
    marginRight: spacing.md,
  },
  itemContent: { flex: 1, minWidth: 0 },
  itemName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  itemDosage: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  itemPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  itemOriginalPrice: {
    fontSize: 12,
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  priceSection: {
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  priceSectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  priceLabel: { fontSize: 14, color: colors.text },
  priceValue: { fontSize: 14, color: colors.text },
  discountValue: {
    fontSize: 14,
    color: colors.prescriptionDiscount,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  totalLabel: { fontSize: 16, fontWeight: '700', color: colors.text },
  totalValue: { fontSize: 16, fontWeight: '700', color: colors.text },
  footerSpacer: { height: 40 },
});

