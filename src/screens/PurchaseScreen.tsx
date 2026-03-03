import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ListRenderItem,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SearchBar, LabCard, ProductCard, DoctorCard } from '../components';
import { colors, spacing } from '../theme/constants';

// ─── Types ────────────────────────────────────────────────────────────────────
type PurchaseCategory = 'medicine' | 'doctor' | 'labs' | 'tests';

// ─── Filter tab config ────────────────────────────────────────────────────────
const CATEGORIES: { id: PurchaseCategory; label: string; emoji: string }[] = [
  { id: 'medicine', label: 'Medicine', emoji: '💊' },
  { id: 'doctor',   label: 'Doctor',   emoji: '👨‍⚕️' },
  { id: 'labs',     label: 'Labs',     emoji: '🔬' },
  { id: 'tests',    label: 'Tests',    emoji: '🧪' },
];

// ─── Mock data ────────────────────────────────────────────────────────────────
const MOCK_LABS = [
  {
    id: '1',
    name: 'Diagnocare Lab & Xray',
    service: 'Blood Test Services',
    rating: '4.8',
    hours: '10:30am - 5:30pm',
    location: 'Electronic City Phase 1, Bengaluru',
    imageUri: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&h=400&fit=crop',
  },
  {
    id: '2',
    name: 'Livin Diagnostics',
    service: 'Pediatrician | Mercy Hospital',
    rating: '4.8',
    hours: '10:30am - 5:30pm',
    location: 'Electronic City Phase 2, Bengaluru',
    imageUri: 'https://images.unsplash.com/photo-1551190822-a9ce113ac100?w=400&h=400&fit=crop',
  },
  {
    id: '3',
    name: 'Sai Apollo Diagnostic Center',
    service: 'Pediatrician | Mercy Hospital',
    rating: '4.8',
    hours: '10:30am - 5:30pm',
    location: 'Electronic City Phase 2, Bengaluru',
    imageUri: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&h=400&fit=crop',
  },
  {
    id: '4',
    name: 'Diagnocare Lab & Xray',
    service: 'Pediatrician | Mercy Hospital',
    rating: '4.8',
    hours: '10:30am - 5:30pm',
    location: 'Electronic City Phase 2, Bengaluru',
    imageUri: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=400&h=400&fit=crop',
  },
  {
    id: '5',
    name: 'Livin Diagnostics',
    service: 'Pediatrician | Mercy Hospital',
    rating: '4.8',
    hours: '10:30am - 5:30pm',
    location: 'Electronic City Phase 2, Bengaluru',
    imageUri: 'https://images.unsplash.com/photo-1551190822-a9ce113ac100?w=400&h=400&fit=crop',
  },
];

const MOCK_PRODUCTS = [
  { id: '1', name: 'Himalaya Cystone',           quantity: '40 Tablets', price: '₹300', originalPrice: '₹600', discount: 50, inCart: false },
  { id: '2', name: 'Himalaya Cystone Syrup',     quantity: '40 Tablets', price: '₹300', originalPrice: '₹600', discount: 50, inCart: true,  qty: 2 },
  { id: '3', name: 'Aceclofenac & Paracetamol',  quantity: '40 Tablets', price: '₹300', originalPrice: '₹600', discount: 50, inCart: false },
  { id: '4', name: 'Reactin 50 Tablet',          quantity: '40 Tablets', price: '₹300', originalPrice: '₹600', discount: 50, inCart: false },
  { id: '5', name: 'Himalaya Cystone Syrup',     quantity: '40 Tablets', price: '₹300', originalPrice: '₹600', discount: 50, inCart: true,  qty: 2 },
  { id: '6', name: 'P-650 Tablets',              quantity: '40 Tablets', price: '₹300', originalPrice: '₹600', discount: 50, inCart: false },
];

const MOCK_DOCTORS = [
  {
    id: '1',
    name: 'Jennifer Miller',
    specialty: 'Pediatrician',
    hospital: 'Mercy Hospital',
    rating: '4.8',
    hours: '10:30am – 5:30pm',
    avatarUri: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: '2',
    name: 'Jennifer Miller',
    specialty: 'Pediatrician',
    hospital: 'Mercy Hospital',
    rating: '4.8',
    hours: '10:30am – 5:30pm',
    avatarUri: 'https://randomuser.me/api/portraits/men/45.jpg',
  },
  {
    id: '3',
    name: 'Jennifer Miller',
    specialty: 'Pediatrician',
    hospital: 'Mercy Hospital',
    rating: '4.8',
    hours: '10:30am – 5:30pm',
    avatarUri: 'https://randomuser.me/api/portraits/men/67.jpg',
  },
];

const CART_BADGE = 10;

// ─── Screen ───────────────────────────────────────────────────────────────────
export function PurchaseScreen() {
  const navigation = useNavigation();
  const route = useRoute() as { params?: { category?: PurchaseCategory; specialty?: string } };
  const initialCategory = route.params?.category;

  const [search, setSearch]       = useState('');
  const [category, setCategory]   = useState<PurchaseCategory>(initialCategory ?? 'medicine');
  const [productQtys, setProductQtys] = useState<Record<string, number>>({ '2': 2, '5': 2 });

  const onLabPress = useCallback((labId: string, labName: string) => {
    (navigation as any).navigate('LabDetails', { labId, labName });
  }, [navigation]);

  const onProductPress = useCallback((productId: string) => {
    (navigation as any).navigate('ProductView', { productId });
  }, [navigation]);

  const isMedicine = category === 'medicine';
  const isLabs     = category === 'labs';
  const isDoctor   = category === 'doctor';

  const filteredProducts = useMemo(() => {
    if (!search.trim()) return MOCK_PRODUCTS;
    const q = search.toLowerCase();
    return MOCK_PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) || p.quantity.toLowerCase().includes(q),
    );
  }, [search]);

  const filteredLabs = useMemo(() => {
    if (!search.trim()) return MOCK_LABS;
    const q = search.toLowerCase();
    return MOCK_LABS.filter(l =>
      l.name.toLowerCase().includes(q) ||
      l.service.toLowerCase().includes(q) ||
      l.location.toLowerCase().includes(q),
    );
  }, [search]);

  const filteredDoctors = useMemo(() => {
    const specialtyFilter = route.params?.specialty?.toLowerCase().trim();
    const base = specialtyFilter
      ? MOCK_DOCTORS.filter(d =>
          d.specialty.toLowerCase().includes(specialtyFilter),
        )
      : MOCK_DOCTORS;

    if (!search.trim()) return base;
    const q = search.toLowerCase();
    return base.filter(
      d =>
        d.name.toLowerCase().includes(q) ||
        d.specialty.toLowerCase().includes(q) ||
        d.hospital.toLowerCase().includes(q),
    );
  }, [route.params?.specialty, search]);

  const renderProductItem: ListRenderItem<(typeof MOCK_PRODUCTS)[number]> =
    useCallback(
      ({ item }) => (
        <View style={styles.productCell}>
          <ProductCard
            name={item.name}
            quantity={item.quantity}
            price={item.price}
            originalPrice={item.originalPrice}
            discountPercent={item.discount}
            inCart={item.inCart}
            quantityInCart={productQtys[item.id] ?? 1}
            onPress={() => onProductPress(item.id)}
            onAddToCart={() =>
              setProductQtys((q) => ({ ...q, [item.id]: 1 }))
            }
            onQuantityChange={(delta) =>
              setProductQtys((q) => ({
                ...q,
                [item.id]: Math.max(0, (q[item.id] ?? 1) + delta),
              }))
            }
          />
        </View>
      ),
      [onProductPress, productQtys],
    );

  const renderLabItem: ListRenderItem<(typeof MOCK_LABS)[number]> = useCallback(
    ({ item }) => (
      <LabCard
        name={item.name}
        service={item.service}
        rating={item.rating}
        hours={item.hours}
        location={item.location}
        imageUri={item.imageUri}
        onPress={() => onLabPress(item.id, item.name)}
      />
    ),
    [onLabPress],
  );

  const renderDoctorItem: ListRenderItem<(typeof MOCK_DOCTORS)[number]> =
    useCallback(
      ({ item }) => (
        <DoctorCard
          name={item.name}
          specialty={item.specialty}
          hospital={item.hospital}
          rating={item.rating}
          hours={item.hours}
          avatarUri={item.avatarUri}
          onBook={() =>
            (navigation as any).navigate('DoctorDetails', {
              doctorId: item.id,
              doctorName: item.name,
              specialty: item.specialty,
            })
          }
          onView={() =>
            (navigation as any).navigate('DoctorDetails', {
              doctorId: item.id,
              doctorName: item.name,
              specialty: item.specialty,
            })
          }
        />
      ),
      [navigation],
    );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>

      {/* ── Header: back + search + cart ── */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>

        <View style={styles.searchWrapper}>
          <SearchBar
            value={search}
            onChangeText={setSearch}
            placeholder="Search here..."
            style={{ marginVertical: 0 }}
          />
        </View>

        <TouchableOpacity
          style={styles.cartBtn}
          activeOpacity={0.8}
          onPress={() => {
            const parent = navigation.getParent() as any;
            parent?.navigate('Cart', { screen: 'Cart' });
          }}
        >
          <Ionicons name="cart-outline" size={24} color={colors.text} />
          {CART_BADGE > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>
                {CART_BADGE > 99 ? '99+' : CART_BADGE}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* ── Category filter tabs — horizontal pill tabs ── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsContainer}
        style={styles.tabsScroll}
      >
        {CATEGORIES.map((tab) => {
          const isActive = category === tab.id;
          if (isActive) {
            return (
              <TouchableOpacity
                key={tab.id}
                style={styles.tabWrapper}
                onPress={() => setCategory(tab.id)}
                activeOpacity={0.85}
              >
                <LinearGradient
                  colors={['#00573F', '#00BD89']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.tabGradient}
                >
                  <Text style={styles.tabEmojiActive}>{tab.emoji}</Text>
                  <Text style={styles.tabLabelActive}>{tab.label}</Text>
                </LinearGradient>
              </TouchableOpacity>
            );
          }
          return (
            <TouchableOpacity
              key={tab.id}
              style={styles.tab}
              onPress={() => setCategory(tab.id)}
              activeOpacity={0.8}
            >
              <Text style={styles.tabEmoji}>{tab.emoji}</Text>
              <Text style={styles.tabLabel}>{tab.label}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* ── Content ── */}
      {isMedicine && (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id}
          renderItem={renderProductItem}
          numColumns={2}
          columnWrapperStyle={styles.productGrid}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={
            <Text style={styles.sectionTitle}>Popular Products</Text>
          }
        />
      )}

      {isLabs && (
        <FlatList
          data={filteredLabs}
          keyExtractor={(item) => item.id}
          renderItem={renderLabItem}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={
            <Text style={styles.sectionTitle}>Top Labs Centers</Text>
          }
        />
      )}

      {isDoctor && (
        <FlatList
          data={filteredDoctors}
          keyExtractor={(item) => item.id}
          renderItem={renderDoctorItem}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={
            <Text style={styles.sectionTitle}>Top Doctors</Text>
          }
        />
      )}

      {!isMedicine && !isLabs && !isDoctor && (
        <View style={styles.scrollContent}>
          <Text style={styles.placeholder}>Coming soon</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // ── Header ────────────────────────────────────────────────────────────────
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    gap: 8,
    // no border, no white bg — matches screen background
  },
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchWrapper: {
    flex: 1,
  },
  cartBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  cartBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#4D89FD',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: '#FFF',
  },
  cartBadgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '800',
  },

  // ── Category pills ────────────────────────────────────────────────────────
  tabsScroll: {
    flexGrow: 0,
    marginBottom: 4,
  },
  tabsContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: 10,
  },
  tabWrapper: {
    borderRadius: 50,
    overflow: 'hidden',
  },
  tabGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 50,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  tabEmoji: { fontSize: 16 },
  tabEmojiActive: { fontSize: 16 },
  tabLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  tabLabelActive: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  // ── Content ───────────────────────────────────────────────────────────────
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.md,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  productCell: {
    width: '50%',
    paddingHorizontal: 4,
    marginBottom: 8,
  },
  placeholder: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});