import React, { useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../contexts/CartContext';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing } from '../theme/constants';

// ─── Data ─────────────────────────────────────────────────────────────────────
const DELIVERY = {
  type: 'HOME',
  address: 'Electronic City Phase 2, Infosys Office Gate 1., 3rd Building, Bengaluru, 560100',
  phone: '+91 9876923456',
};

type OrderItemShape = {
  id: string;
  name: string;
  qty: number;
  price: string;
  imageUri?: string;
};

// ─── Order item row ───────────────────────────────────────────────────────────
function OrderItem({ item }: { item: OrderItemShape }) {
  return (
    <View style={itemStyles.row}>
      <View style={itemStyles.imageWrapper}>
        {item.imageUri ? (
          <Image source={{ uri: item.imageUri }} style={itemStyles.image} resizeMode="contain" />
        ) : (
          <View style={itemStyles.imagePlaceholder}>
            <Ionicons name="medical-outline" size={22} color="#C0CDE0" />
          </View>
        )}
      </View>
      <View style={itemStyles.content}>
        <Text style={itemStyles.name} numberOfLines={2}>{item.name}</Text>
        <Text style={itemStyles.qty}>Qty : {item.qty}</Text>
      </View>
      <Text style={itemStyles.price}>{item.price}</Text>
    </View>
  );
}

const itemStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  imageWrapper: {
    width: 60,
    height: 60,
    borderRadius: 10,
    backgroundColor: '#F0F4FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  image: { width: '85%', height: '85%' },
  imagePlaceholder: { alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' },
  content: { flex: 1, gap: 4 },
  name: { fontSize: 14, fontWeight: '600', color: '#1A1A2E', lineHeight: 20 },
  qty: { fontSize: 12, color: '#8A8AA0' },
  price: { fontSize: 15, fontWeight: '700', color: '#1A1A2E', marginLeft: 8 },
});

// ─── Delivery card ────────────────────────────────────────────────────────────
function DeliveryCard() {
  return (
    <View style={deliveryStyles.card}>
      <Text style={deliveryStyles.deliveryTo}>Delivery to:</Text>
      <View style={deliveryStyles.typeRow}>
        <View style={deliveryStyles.homeIcon}>
          <Ionicons name="navigate" size={16} color="#FFFFFF" />
        </View>
        <Text style={deliveryStyles.type}>{DELIVERY.type}</Text>
      </View>
      <Text style={deliveryStyles.address}>{DELIVERY.address}</Text>
      <Text style={deliveryStyles.phone}>{DELIVERY.phone}</Text>
      <TouchableOpacity activeOpacity={0.7}>
        <Text style={deliveryStyles.change}>Change</Text>
      </TouchableOpacity>
    </View>
  );
}

const deliveryStyles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    gap: 6,
  },
  deliveryTo: { fontSize: 16, fontWeight: '700', color: '#1A1A2E' },
  typeRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  homeIcon: {
    width: 28, height: 28, borderRadius: 8,
    backgroundColor: '#4D89FD',
    alignItems: 'center', justifyContent: 'center',
  },
  type: { fontSize: 15, fontWeight: '700', color: '#1A1A2E' },
  address: { fontSize: 13, color: '#6B7280', lineHeight: 20 },
  phone: { fontSize: 14, fontWeight: '600', color: '#1A1A2E' },
  change: { fontSize: 13, fontWeight: '600', color: '#4D89FD' },
});

// ─── Price summary ────────────────────────────────────────────────────────────
function PriceSummary({ itemCount, total }: { itemCount: number; total: number }) {
  return (
    <View style={priceStyles.card}>
      <Text style={priceStyles.title}>Price Details</Text>
      <View style={priceStyles.row}>
        <Text style={priceStyles.label}>Price ({itemCount} item{itemCount !== 1 ? 's' : ''})</Text>
        <Text style={priceStyles.value}>₹{total.toLocaleString('en-IN')}</Text>
      </View>
      <View style={priceStyles.row}>
        <Text style={priceStyles.label}>Discount</Text>
        <Text style={[priceStyles.value, priceStyles.discount]}>- ₹0</Text>
      </View>
      <View style={priceStyles.divider} />
      <View style={priceStyles.row}>
        <Text style={priceStyles.totalLabel}>Total</Text>
        <Text style={priceStyles.totalValue}>₹{total.toLocaleString('en-IN')}</Text>
      </View>
    </View>
  );
}

const priceStyles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginTop: 4,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  title: { fontSize: 17, fontWeight: '700', color: '#1A1A2E', marginBottom: 14 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  label: { fontSize: 14, color: '#6B7280' },
  value: { fontSize: 14, fontWeight: '600', color: '#1A1A2E' },
  discount: { color: '#4D89FD' },
  divider: { height: 1, backgroundColor: '#F0F0F7', marginVertical: 10 },
  totalLabel: { fontSize: 16, fontWeight: '700', color: '#1A1A2E' },
  totalValue: { fontSize: 18, fontWeight: '800', color: '#1A1A2E' },
});

// ─── Screen ───────────────────────────────────────────────────────────────────
export function CheckoutScreen() {
  const navigation = useNavigation();
  const { items, total } = useCart();

  const onBack = useCallback(() => navigation.goBack(), [navigation]);
  const onPlaceOrder = useCallback(() => {
    (navigation as any).navigate('Payment');
  }, [navigation]);

  const orderItems: OrderItemShape[] = useMemo(
    () =>
      items.map(i => ({
        id: i.id,
        name: i.name,
        qty: i.qty,
        price: `₹${i.price.toLocaleString('en-IN')}`,
      })),
    [items],
  );

  const renderItem = useCallback(
    ({ item }: { item: OrderItemShape }) => <OrderItem item={item} />,
    [],
  );

  const ListHeader = (
    <>
      <DeliveryCard />
      <Text style={styles.sectionTitle}>Order Summary</Text>
    </>
  );

  const ListFooter = <PriceSummary itemCount={orderItems.length} total={total} />;

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>

      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.7}>
          <Ionicons name="chevron-back" size={24} color="#1A1A2E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={styles.headerRight} />
      </View>

      {/* ── List ── */}
      <FlatList
        data={orderItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ListFooter}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        windowSize={6}
        initialNumToRender={8}
      />

      {/* ── Sticky Place Order button ── */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.placeOrderWrapper}
          onPress={onPlaceOrder}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={['#7CB8FF', '#4D89FD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.placeOrderBtn}
          >
            <Text style={styles.placeOrderText}>Place Order</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  // ── Header ────────────────────────────────────────────────────────────────
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: '#F5F6FA',   // no white bg, no border
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',             // dark, not blue
  },
  headerRight: { width: 40 },

  // ── List ──────────────────────────────────────────────────────────────────
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 12,
  },

  // ── Sticky footer ─────────────────────────────────────────────────────────
  footer: {
    paddingHorizontal: spacing.md,
    paddingTop: 10,
    paddingBottom: 8,
    backgroundColor: '#F5F6FA',
  },
  placeOrderWrapper: {
    borderRadius: 50,
    overflow: 'hidden',
    shadowColor: '#4D89FD',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  placeOrderBtn: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 50,
  },
  placeOrderText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
});