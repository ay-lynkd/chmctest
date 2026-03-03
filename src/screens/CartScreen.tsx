import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ListRenderItem,
  TouchableOpacity,
  Image,
  Animated,
  PanResponder,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing } from '../theme/constants';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SWIPE_THRESHOLD = 80; // px to reveal actions

// ─── Types ────────────────────────────────────────────────────────────────────
type CartTab = 'ecommerce' | 'appointments';

type Product = {
  id: string;
  name: string;
  price: string;
  originalPrice: string;
  rating: string;
  reviewCount: string;
  quantity: number;
  imageUri?: string;
};

type Appointment = {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  mode: string;
  avatarUri?: string;
};

// ─── Mock data ────────────────────────────────────────────────────────────────
const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Himalaya Cystone – Himalaya Wellness',
    price: '₹300',
    originalPrice: '₹600',
    rating: '4.5',
    reviewCount: '2,495',
    quantity: 2,
    imageUri: 'https://www.himalayawellness.in/cdn/shop/products/Cystone-Tablets.jpg',
  },
  {
    id: '2',
    name: 'Himalaya Cystone – Himalaya Wellness',
    price: '₹300',
    originalPrice: '₹600',
    rating: '4.5',
    reviewCount: '2,495',
    quantity: 2,
    imageUri: 'https://www.himalayawellness.in/cdn/shop/products/Cystone-Syrup.jpg',
  },
  {
    id: '3',
    name: 'Himalaya Cystone – Himalaya Wellness',
    price: '₹300',
    originalPrice: '₹600',
    rating: '4.5',
    reviewCount: '2,495',
    quantity: 2,
  },
  {
    id: '4',
    name: 'Himalaya Cystone – Himalaya Wellness',
    price: '₹300',
    originalPrice: '₹600',
    rating: '4.5',
    reviewCount: '2,495',
    quantity: 2,
  },
];

const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'a1',
    doctorName: 'Dr. Robert Johnson',
    specialty: 'Dentist',
    date: '29 Aug, 2025',
    time: '10:30 AM',
    mode: 'Zoom',
    avatarUri: 'https://randomuser.me/api/portraits/men/50.jpg',
  },
  {
    id: 'a2',
    doctorName: 'Dr. Robert Johnson',
    specialty: 'Dentist',
    date: '29 Aug, 2025',
    time: '10:30 AM',
    mode: 'Zoom',
    avatarUri: 'https://randomuser.me/api/portraits/men/50.jpg',
  },
];

// ─── Stars ────────────────────────────────────────────────────────────────────
function Stars({ rating }: { rating: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Ionicons
          key={i}
          name={i <= Math.floor(rating) ? 'star' : rating >= i - 0.5 ? 'star-half' : 'star-outline'}
          size={13}
          color="#F5A623"
        />
      ))}
    </View>
  );
}

// ─── Swipeable Cart Product Card ──────────────────────────────────────────────
function CartProductCard({
  item,
  onQuantityChange,
  onSave,
  onRemove,
}: {
  item: Product;
  onQuantityChange: (delta: number) => void;
  onSave?: () => void;
  onRemove?: () => void;
}) {
  const translateX = useRef(new Animated.Value(0)).current;
  const ACTION_WIDTH = 120; // width of Save + Remove buttons

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 5,
      onPanResponderMove: (_, g) => {
        // Only allow left swipe (negative dx)
        if (g.dx < 0) translateX.setValue(Math.max(g.dx, -ACTION_WIDTH));
      },
      onPanResponderRelease: (_, g) => {
        if (g.dx < -SWIPE_THRESHOLD) {
          Animated.spring(translateX, { toValue: -ACTION_WIDTH, useNativeDriver: true }).start();
        } else {
          Animated.spring(translateX, { toValue: 0, useNativeDriver: true }).start();
        }
      },
    })
  ).current;

  return (
    <View style={cardStyles.wrapper}>
      {/* Revealed actions behind the card */}
      <View style={cardStyles.actions}>
        <TouchableOpacity style={cardStyles.saveBtn} onPress={onSave} activeOpacity={0.85}>
          <Ionicons name="bookmark-outline" size={22} color="#FFFFFF" />
          <Text style={cardStyles.actionText}>Save</Text>
        </TouchableOpacity>
        <TouchableOpacity style={cardStyles.removeBtn} onPress={onRemove} activeOpacity={0.85}>
          <Ionicons name="trash-outline" size={22} color="#E74C3C" />
          <Text style={cardStyles.removeText}>Remove</Text>
        </TouchableOpacity>
      </View>

      {/* Swipeable card */}
      <Animated.View
        style={[cardStyles.card, { transform: [{ translateX }] }]}
        {...panResponder.panHandlers}
      >
        {/* Product image */}
        <View style={cardStyles.imageWrapper}>
          {item.imageUri ? (
            <Image source={{ uri: item.imageUri }} style={cardStyles.image} resizeMode="contain" />
          ) : (
            <View style={cardStyles.imagePlaceholder}>
              <Ionicons name="medical-outline" size={28} color="#C0CDE0" />
            </View>
          )}
        </View>

        {/* Info */}
        <View style={cardStyles.info}>
          <Text style={cardStyles.name} numberOfLines={2}>{item.name}</Text>

          <View style={cardStyles.priceRow}>
            <Text style={cardStyles.price}>{item.price}</Text>
            <Text style={cardStyles.originalPrice}>{item.originalPrice}</Text>
          </View>

          <View style={cardStyles.ratingRow}>
            <Stars rating={parseFloat(item.rating)} />
            <Text style={cardStyles.ratingText}>
              {item.rating} ({item.reviewCount} reviews)
            </Text>
          </View>

          {/* Qty stepper */}
          <View style={cardStyles.qtyRow}>
            <TouchableOpacity
              style={cardStyles.qtyBtn}
              onPress={() => onQuantityChange(-1)}
              activeOpacity={0.7}
            >
              <Text style={cardStyles.qtyBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={cardStyles.qtyValue}>{item.quantity}</Text>
            <TouchableOpacity
              style={cardStyles.qtyBtn}
              onPress={() => onQuantityChange(1)}
              activeOpacity={0.7}
            >
              <Text style={cardStyles.qtyBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const cardStyles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  // Hidden actions behind card
  actions: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 120,
    flexDirection: 'row',
  },
  saveBtn: {
    flex: 1,
    backgroundColor: '#4D89FD',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  removeBtn: {
    flex: 1,
    backgroundColor: '#FFF0EE',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  removeText: {
    color: '#E74C3C',
    fontSize: 12,
    fontWeight: '600',
  },
  // Main card
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  imageWrapper: {
    width: 90,
    height: 90,
    borderRadius: 12,
    backgroundColor: '#F0F4FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    overflow: 'hidden',
  },
  image: {
    width: '85%',
    height: '85%',
  },
  imagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  info: {
    flex: 1,
    gap: 5,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A2E',
    lineHeight: 20,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  originalPrice: {
    fontSize: 13,
    color: '#B0B0C0',
    textDecorationLine: 'line-through',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    flexWrap: 'wrap',
  },
  ratingText: {
    fontSize: 12,
    color: '#8A8AA0',
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#E0E5F0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1A1A2E',
    lineHeight: 22,
  },
  qtyValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A2E',
    minWidth: 32,
    textAlign: 'center',
  },
});

// ─── Appointment Cart Card ────────────────────────────────────────────────────
function AppointmentCartCard({ item }: { item: Appointment }) {
  return (
    <View style={apptStyles.card}>
      <View style={apptStyles.topRow}>
        <View style={apptStyles.avatarWrapper}>
          {item.avatarUri ? (
            <Image source={{ uri: item.avatarUri }} style={apptStyles.avatar} resizeMode="cover" />
          ) : (
            <View style={apptStyles.avatarPlaceholder}>
              <Ionicons name="person" size={20} color="#B0B8CC" />
            </View>
          )}
        </View>
        <View style={apptStyles.nameBlock}>
          <Text style={apptStyles.doctorName}>{item.doctorName}</Text>
          <Text style={apptStyles.specialty}>{item.specialty}</Text>
        </View>
        <View style={apptStyles.badge}>
          <Text style={apptStyles.badgeText}>In 10 Min's</Text>
        </View>
      </View>

      <View style={apptStyles.divider} />

      <View style={apptStyles.infoRow}>
        <View style={apptStyles.infoItem}>
          <Ionicons name="calendar-outline" size={15} color="#8A8AA0" />
          <Text style={apptStyles.infoText}>{item.date}</Text>
        </View>
        <View style={apptStyles.infoItem}>
          <Ionicons name="time-outline" size={15} color="#8A8AA0" />
          <Text style={apptStyles.infoText}>{item.time}</Text>
        </View>
        <View style={apptStyles.infoItem}>
          <Ionicons name="videocam-outline" size={15} color="#8A8AA0" />
          <Text style={apptStyles.infoText}>{item.mode}</Text>
        </View>
      </View>

      <View style={apptStyles.actions}>
        <TouchableOpacity style={apptStyles.rescheduleBtn} activeOpacity={0.85}>
          <Text style={apptStyles.rescheduleBtnText}>Reschedule</Text>
        </TouchableOpacity>
        <TouchableOpacity style={apptStyles.cancelBtn} activeOpacity={0.85}>
          <Text style={apptStyles.cancelBtnText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const apptStyles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  avatarWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    marginRight: 12,
    backgroundColor: '#E8EDF5',
  },
  avatar: { width: '100%', height: '100%' },
  avatarPlaceholder: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  nameBlock: { flex: 1, gap: 3 },
  doctorName: { fontSize: 16, fontWeight: '700', color: '#1A1A2E' },
  specialty: { fontSize: 13, color: '#8A8AA0' },
  badge: {
    borderWidth: 1.5,
    borderColor: '#00573F',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeText: { fontSize: 11, fontWeight: '600', color: '#00573F' },
  divider: { height: 1, backgroundColor: '#F0F0F7', marginBottom: 12 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 14, flexWrap: 'wrap' },
  infoItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  infoText: { fontSize: 12, color: '#4B5563' },
  actions: { flexDirection: 'row', gap: 10 },
  rescheduleBtn: {
    flex: 1, paddingVertical: 10, borderRadius: 50,
    backgroundColor: '#DCE8FF', alignItems: 'center',
  },
  rescheduleBtnText: { fontSize: 13, fontWeight: '600', color: '#4D89FD' },
  cancelBtn: {
    flex: 1, paddingVertical: 10, borderRadius: 50,
    backgroundColor: '#FFFFFF', alignItems: 'center',
    borderWidth: 1.5, borderColor: '#E5E7EB',
  },
  cancelBtnText: { fontSize: 13, fontWeight: '600', color: '#4B5563' },
});

// ─── Price Summary ────────────────────────────────────────────────────────────
function PriceSummary({ itemCount }: { itemCount: number }) {
  return (
    <View style={priceStyles.card}>
      <Text style={priceStyles.title}>Price Details</Text>
      <View style={priceStyles.row}>
        <Text style={priceStyles.label}>Price ({itemCount} item{itemCount !== 1 ? 's' : ''})</Text>
        <Text style={priceStyles.value}>₹1,60,999</Text>
      </View>
      <View style={priceStyles.row}>
        <Text style={priceStyles.label}>Discount</Text>
        <Text style={[priceStyles.value, priceStyles.discount]}>- ₹9,999</Text>
      </View>
      <View style={priceStyles.row}>
        <Text style={priceStyles.label}>Tax Included</Text>
        <Text style={priceStyles.value}>₹1,000</Text>
      </View>
      <View style={priceStyles.divider} />
      <View style={priceStyles.row}>
        <Text style={priceStyles.totalLabel}>Total</Text>
        <Text style={priceStyles.totalValue}>₹1,50,999</Text>
      </View>
    </View>
  );
}

const priceStyles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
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

// ─── Main Screen ──────────────────────────────────────────────────────────────
export function CartScreen() {
  const navigation = useNavigation();
  const [tab, setTab] = useState<CartTab>('ecommerce');
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [appointments, setAppointments] = useState(MOCK_APPOINTMENTS);

  const updateQty = useCallback((id: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) => p.id === id ? { ...p, quantity: Math.max(1, p.quantity + delta) } : p)
    );
  }, []);

  const itemCount =
    tab === 'ecommerce' ? products.length : appointments.length;

  const renderProductItem: ListRenderItem<Product> = useCallback(
    ({ item }) => (
      <CartProductCard
        item={item}
        onQuantityChange={(delta) => updateQty(item.id, delta)}
        onSave={() => {}}
        onRemove={() => {
          setProducts(prev => prev.filter(p => p.id !== item.id));
        }}
      />
    ),
    [updateQty],
  );

  const renderAppointmentItem: ListRenderItem<Appointment> = useCallback(
    ({ item }) => (
      <AppointmentCartCard
        id={item.id}
        doctorName={item.doctorName}
        specialty={item.specialty}
        date={item.date}
        time={item.time}
        mode={item.mode}
        onReschedule={() => {
          (navigation as any).navigate('DoctorBooking', {
            doctorId: item.id,
            doctorName: item.doctorName,
            specialty: item.specialty,
          });
        }}
        onCancel={() => {
          // Frontend-only cancel; remove from local list
          setAppointments(prev => prev.filter(a => a.id !== item.id));
        }}
      />
    ),
    [navigation],
  );

  const renderFooter = () => (
    <View>
      <PriceSummary itemCount={itemCount} />

      {/* Proceed to Checkout */}
      <TouchableOpacity
        style={styles.checkoutWrapper}
        activeOpacity={0.9}
        onPress={() => (navigation as any).navigate('Checkout')}
      >
        <LinearGradient
          colors={['#7CB8FF', '#4D89FD']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.checkoutBtn}
        >
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
        </LinearGradient>
      </TouchableOpacity>

      <View style={{ height: 32 }} />
    </View>
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>

      {/* ── Title ── */}
      <Text style={styles.pageTitle}>My Cart</Text>

      {/* ── Tabs ── */}
      <View style={styles.tabsWrapper}>
        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => setTab('ecommerce')}
          activeOpacity={0.8}
        >
          <Text style={[styles.tabText, tab === 'ecommerce' && styles.tabTextActive]}>
            E-Commerce
          </Text>
          {tab === 'ecommerce' && <View style={styles.tabUnderline} />}
        </TouchableOpacity>

        <View style={styles.tabDivider} />

        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => setTab('appointments')}
          activeOpacity={0.8}
        >
          <Text style={[styles.tabText, tab === 'appointments' && styles.tabTextActive]}>
            Appointments
          </Text>
          {tab === 'appointments' && <View style={styles.tabUnderline} />}
        </TouchableOpacity>
      </View>

      {/* ── Content ── */}
      {tab === 'ecommerce' ? (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={renderProductItem}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={products.length > 0 ? renderFooter : null}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>Your cart is empty</Text>
              <Text style={styles.emptySubtitle}>
                Add products from the Purchase tab to see them here.
              </Text>
            </View>
          }
        />
      ) : (
        <FlatList
          data={appointments}
          keyExtractor={(item) => item.id}
          renderItem={renderAppointmentItem}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={appointments.length > 0 ? renderFooter : null}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No appointments in cart</Text>
              <Text style={styles.emptySubtitle}>
                Book a consultation to see it in your cart.
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  pageTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A2E',
    textAlign: 'center',
    paddingVertical: 14,
    backgroundColor: '#F5F6FA',  // no white header, no border
  },

  // ── Tabs ──────────────────────────────────────────────────────────────────
  tabsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F6FA',
    marginBottom: 8,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#8A8AA0',
  },
  tabTextActive: {
    color: '#4D89FD',
    fontWeight: '700',
  },
  tabUnderline: {
    position: 'absolute',
    bottom: 0,
    left: '15%',
    right: '15%',
    height: 2.5,
    backgroundColor: '#4D89FD',
    borderRadius: 2,
  },
  tabDivider: {
    width: 1,
    height: 20,
    backgroundColor: '#E0E5F0',
  },

  // ── Scroll ────────────────────────────────────────────────────────────────
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },

  // ── Checkout btn ──────────────────────────────────────────────────────────
  checkoutWrapper: {
    borderRadius: 50,
    overflow: 'hidden',
    shadowColor: '#4D89FD',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
    marginBottom: 8,
  },
  checkoutBtn: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 50,
  },
  checkoutText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A2E',
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    paddingHorizontal: spacing.md,
  },
});