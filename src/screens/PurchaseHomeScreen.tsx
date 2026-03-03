import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ListRenderItem,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SearchBar } from '../components';
import { colors, spacing } from '../theme/constants';

// ─── Types ────────────────────────────────────────────────────────────────────
type CategoryItem = { id: string; label: string; iconName: string; iconColor: string; bg: string };
type Product  = {
  id: string;
  name: string;
  quantity: string;
  price: string;
  originalPrice: string;
  discount: number;
  imageUri?: string;
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const CATEGORIES: CategoryItem[] = [
  { id: '1', label: 'Bandages', iconName: 'bandage-outline',    iconColor: '#F5A623', bg: '#FFF8EE' },
  { id: '2', label: 'Medicine', iconName: 'medkit',             iconColor: '#E74C3C', bg: '#FFF0EE' },
  { id: '3', label: 'Diabetes', iconName: 'water',              iconColor: '#E74C3C', bg: '#FFF0EE' },
  { id: '4', label: 'Skincare', iconName: 'color-fill-outline', iconColor: '#00BD89', bg: '#EDFAF5' },
];

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Himalaya Cystone',
    quantity: '40 Tablets',
    price: '₹300',
    originalPrice: '₹600',
    discount: 50,
    imageUri: 'https://www.himalayawellness.in/cdn/shop/products/Cystone-Tablets.jpg',
  },
  {
    id: '2',
    name: 'Himalaya Cystone Syrup',
    quantity: '40 Tablets',
    price: '₹300',
    originalPrice: '₹600',
    discount: 50,
    imageUri: 'https://www.himalayawellness.in/cdn/shop/products/Cystone-Syrup.jpg',
  },
  {
    id: '3',
    name: 'Aceclofenac & Paracetamol Tablets',
    quantity: '40 Tablets',
    price: '₹300',
    originalPrice: '₹600',
    discount: 50,
  },
  {
    id: '4',
    name: 'Reactin 50 Tablet',
    quantity: '40 Tablets',
    price: '₹300',
    originalPrice: '₹600',
    discount: 50,
  },
  {
    id: '5',
    name: 'Himalaya Cystone Syrup',
    quantity: '40 Tablets',
    price: '₹300',
    originalPrice: '₹600',
    discount: 50,
  },
  {
    id: '6',
    name: 'P-650 Tablets',
    quantity: '40 Tablets',
    price: '₹300',
    originalPrice: '₹600',
    discount: 50,
  },
];

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({ item, onPress }: { item: Product; onPress?: () => void }) {
  return (
    <TouchableOpacity style={productStyles.card} onPress={onPress} activeOpacity={0.9}>
      {/* Discount badge */}
      <View style={productStyles.badge}>
        <Text style={productStyles.badgeText}>{item.discount}%</Text>
      </View>

      {/* Product image */}
      <View style={productStyles.imageWrapper}>
        {item.imageUri ? (
          <Image
            source={{ uri: item.imageUri }}
            style={productStyles.image}
            resizeMode="contain"
          />
        ) : (
          <View style={productStyles.imagePlaceholder} />
        )}
      </View>

      {/* Info */}
      <Text style={productStyles.name} numberOfLines={2}>{item.name}</Text>
      <Text style={productStyles.quantity}>{item.quantity}</Text>

      {/* Price row */}
      <View style={productStyles.priceRow}>
        <Text style={productStyles.price}>{item.price}</Text>
        <Text style={productStyles.originalPrice}>{item.originalPrice}</Text>
      </View>
    </TouchableOpacity>
  );
}

const productStyles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    margin: 5,
    flex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  badge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#F5A623',
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
    zIndex: 1,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  imageWrapper: {
    width: '100%',
    height: 130,
    borderRadius: 10,
    backgroundColor: '#F0F1F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    overflow: 'hidden',
  },
  image: {
    width: '80%',
    height: '80%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#ECEEF2',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A2E',
    marginBottom: 3,
    lineHeight: 20,
  },
  quantity: {
    fontSize: 12,
    color: '#8A8AA0',
    marginBottom: 8,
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
});

// ─── Section Header ───────────────────────────────────────────────────────────
function SectionHeader({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <TouchableOpacity activeOpacity={0.7}>
        <Text style={styles.showAll}>Show all</Text>
      </TouchableOpacity>
    </View>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────
export function PurchaseHomeScreen() {
  const navigation = useNavigation();
  const [search, setSearch] = useState('');

  const renderProductItem: ListRenderItem<Product> = useCallback(
    ({ item }) => (
      <ProductCard
        item={item}
        onPress={() =>
          (navigation as any).navigate('Purchase', {
            screen: 'ProductView',
            params: { productId: item.id },
          })
        }
      />
    ),
    [navigation],
  );

  const ListHeader = (
    <>
      {/* ── Search ── */}
      <SearchBar
        value={search}
        onChangeText={setSearch}
        placeholder="Search here..."
      />

      {/* ── Promo Banner ── */}
      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.bannerWrapper}
        onPress={() =>
          (navigation as any).navigate('Purchase', { screen: 'Purchase' })
        }
      >
        <LinearGradient
          colors={['#00BD89', '#00E5A0']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.banner}
        >
          {/* Left text */}
          <View style={styles.bannerText}>
            <View style={styles.offerPill}>
              <Text style={styles.offerPillText}>Offer</Text>
            </View>
            <Text style={styles.bannerHeadline}>UPTO 80%</Text>
            <Text style={styles.bannerSub}>On Health Products</Text>
            <TouchableOpacity
              style={styles.shopBtn}
              activeOpacity={0.85}
              onPress={() =>
                (navigation as any).navigate('Purchase', { screen: 'Purchase' })
              }
            >
              <Text style={styles.shopBtnText}>Shop Now</Text>
            </TouchableOpacity>
          </View>

          {/* Right: doctor image */}
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }}
            style={styles.bannerImage}
            resizeMode="cover"
          />
        </LinearGradient>
      </TouchableOpacity>

      {/* ── Categories ── */}
      <SectionHeader title="Categories" />
      <View style={styles.categoriesRow}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={styles.categoryItem}
            activeOpacity={0.75}
            onPress={() =>
              (navigation as any).navigate('Purchase', {
                screen: 'Purchase',
                params: { category: 'medicine' },
              })
            }
          >
            <View style={[styles.categoryIcon, { backgroundColor: cat.bg }]}>
              <Ionicons name={cat.iconName as any} size={28} color={cat.iconColor} />
            </View>
            <Text style={styles.categoryLabel}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ── Popular Products ── */}
      <SectionHeader title="Popular Products" />
    </>
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>

      {/* ── Header: avatar + greeting + cart + bell ── */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => (navigation as any).navigate('Home', { screen: 'Profile' })}
        >
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/men/10.jpg' }}
            style={styles.avatar}
          />
        </TouchableOpacity>

        <View style={styles.greetingBlock}>
          <Text style={styles.greeting}>Morning, Miya</Text>
          <Text style={styles.subtitle}>Feeling Happy Today</Text>
        </View>

        {/* Cart icon */}
        <TouchableOpacity
          style={styles.iconBtn}
          activeOpacity={0.8}
          onPress={() =>
            (navigation.getParent() as any)?.navigate('Cart', { screen: 'Cart' })
          }
        >
          <Ionicons name="cart-outline" size={22} color={colors.text} />
          <View style={styles.iconBadge}>
            <Text style={styles.iconBadgeText}>10</Text>
          </View>
        </TouchableOpacity>

        {/* Bell icon */}
        <TouchableOpacity
          style={styles.iconBtn}
          activeOpacity={0.8}
          onPress={() => (navigation as any).navigate('Home', { screen: 'Notification' })}
        >
          <Ionicons name="notifications-outline" size={22} color={colors.text} />
          <View style={styles.iconBadge}>
            <Text style={styles.iconBadgeText}>10</Text>
          </View>
        </TouchableOpacity>
      </View>

      <FlatList
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={renderProductItem}
        numColumns={2}
        columnWrapperStyle={styles.productRow}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={ListHeader}
      />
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 10,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#DDD',
  },
  greetingBlock: {
    flex: 1,
    gap: 2,
  },
  greeting: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 12,
    color: '#8A8AA0',
  },
  iconBtn: {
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
  iconBadge: {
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
  iconBadgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '800',
  },

  // ── Scroll ────────────────────────────────────────────────────────────────
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },

  // ── Promo Banner ──────────────────────────────────────────────────────────
  bannerWrapper: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#00BD89',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-end',      // image sits at bottom
    minHeight: 160,
    borderRadius: 20,
    overflow: 'hidden',
  },
  bannerText: {
    flex: 1,
    padding: 20,
    paddingBottom: 22,
    gap: 4,
  },
  offerPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0,0,0,0.18)',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 6,
  },
  offerPillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  bannerHeadline: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  bannerSub: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '500',
    marginBottom: 14,
  },
  shopBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#00573F',
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  shopBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  bannerImage: {
    width: 140,
    height: 160,
    resizeMode: 'contain',       // show full body, not face-cropped
  },

  // ── Section Header ────────────────────────────────────────────────────────
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
    letterSpacing: -0.2,
  },
  showAll: {
    fontSize: 13,
    color: '#4D89FD',
    fontWeight: '600',
  },

  // ── Categories ────────────────────────────────────────────────────────────
  categoriesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  categoryItem: {
    alignItems: 'center',
    gap: 8,
  },
  categoryIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  categoryLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1A1A2E',
    textAlign: 'center',
  },

  // ── Product Grid ──────────────────────────────────────────────────────────
  productGrid: {
    gap: 0,
  },
  productRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
});