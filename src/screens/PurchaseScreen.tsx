import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { SearchBar, CategoryPill, LabCard, ProductCard } from '../components';
import { colors, spacing } from '../theme/constants';

type PurchaseCategory = 'medicine' | 'doctor' | 'labs' | 'tests';

const CATEGORIES: { id: PurchaseCategory; label: string }[] = [
  { id: 'medicine', label: 'Medicine' },
  { id: 'doctor', label: 'Doctor' },
  { id: 'labs', label: 'Labs' },
  { id: 'tests', label: 'Tests' },
];

const MOCK_LABS = [
  { id: '1', name: 'Diagnocare Lab & Xray', service: 'Blood Test Services', rating: '4.8', hours: '10:30am - 5:30pm', location: 'Electronic City Phase 1, Bengaluru' },
  { id: '2', name: 'Livin Diagnostics', service: 'Pediatrician | Mercy Hospital', rating: '4.8', hours: '10:30am - 5:30pm', location: 'Electronic City Phase 2, Bengaluru' },
  { id: '3', name: 'Sai Apollo Diagnostic Center', service: 'Pediatrician | Mercy Hospital', rating: '4.8', hours: '10:30am - 5:30pm', location: 'Electronic City Phase 2, Bengaluru' },
];

const MOCK_PRODUCTS = [
  { id: '1', name: 'Himalaya Cystone', quantity: '40 Tablets', price: '₹300', originalPrice: '₹600', discount: 50, inCart: false },
  { id: '2', name: 'Himalaya Cystone Syrup', quantity: '40 Tablets', price: '₹300', originalPrice: '₹600', discount: 50, inCart: true, qty: 2 },
  { id: '3', name: 'Aceclofenac & Paracetamol', quantity: '40 Tablets', price: '₹300', originalPrice: '₹600', discount: 50, inCart: false },
  { id: '4', name: 'Reactin 50 Tablet', quantity: '40 Tablets', price: '₹300', originalPrice: '₹600', discount: 50, inCart: false },
  { id: '5', name: 'Himalaya Cystone Syrup', quantity: '40 Tablets', price: '₹300', originalPrice: '₹600', discount: 50, inCart: true, qty: 2 },
  { id: '6', name: 'P-650 Tablets', quantity: '40 Tablets', price: '₹300', originalPrice: '₹600', discount: 50, inCart: false },
];

const CART_BADGE = 10;

export function PurchaseScreen() {
  const navigation = useNavigation();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<PurchaseCategory>('medicine');
  const [productQtys, setProductQtys] = useState<Record<string, number>>({ '2': 2, '5': 2 });

  const onBack = () => navigation.goBack();

  const onLabPress = (labId: string, labName: string) => {
    (navigation as { navigate: (name: string, params: object) => void }).navigate('LabDetails', { labId, labName });
  };

  const onProductPress = (productId: string) => {
    (navigation as { navigate: (name: string, params: object) => void }).navigate('ProductView', { productId });
  };

  const isLabs = category === 'labs';
  const isMedicine = category === 'medicine';

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={onBack} hitSlop={12}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <View style={styles.searchWrap}>
          <SearchBar value={search} onChangeText={setSearch} placeholder="Search here..." />
        </View>
        <Pressable style={styles.cartBtn} hitSlop={8}>
          <Ionicons name="cart-outline" size={24} color={colors.text} />
          {CART_BADGE > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{CART_BADGE > 99 ? '99+' : CART_BADGE}</Text>
            </View>
          )}
        </Pressable>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.pills}
        style={styles.pillsScroll}
      >
        {CATEGORIES.map((c) => (
          <CategoryPill
            key={c.id}
            label={c.label}
            icon={
              c.id === 'medicine' ? (
                <Ionicons name="medkit" size={18} color={c.id === category ? '#FFF' : colors.textSecondary} />
              ) : c.id === 'labs' ? (
                <Ionicons name="flask" size={18} color={c.id === category ? '#FFF' : colors.textSecondary} />
              ) : c.id === 'doctor' ? (
                <Ionicons name="medical" size={18} color={c.id === category ? '#FFF' : colors.textSecondary} />
              ) : (
                <Ionicons name="flask-outline" size={18} color={c.id === category ? '#FFF' : colors.textSecondary} />
              )
            }
            selected={category === c.id}
            onPress={() => setCategory(c.id)}
          />
        ))}
      </ScrollView>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {isMedicine && (
          <>
            <Text style={styles.sectionTitle}>Popular Products</Text>
            <View style={styles.productGrid}>
              {MOCK_PRODUCTS.map((item) => (
                <View key={item.id} style={styles.productCell}>
                  <ProductCard
                    name={item.name}
                    quantity={item.quantity}
                    price={item.price}
                    originalPrice={item.originalPrice}
                    discountPercent={item.discount}
                    inCart={item.inCart}
                    quantityInCart={productQtys[item.id] ?? 1}
                    onPress={() => onProductPress(item.id)}
                    onAddToCart={() => setProductQtys((q) => ({ ...q, [item.id]: 1 }))}
                    onQuantityChange={(delta) =>
                      setProductQtys((q) => ({
                        ...q,
                        [item.id]: Math.max(0, (q[item.id] ?? 1) + delta),
                      }))
                    }
                  />
                </View>
              ))}
            </View>
          </>
        )}
        {isLabs && (
          <>
            <Text style={styles.sectionTitle}>Top Labs Centers</Text>
            {MOCK_LABS.map((item) => (
              <LabCard
                key={item.id}
                name={item.name}
                service={item.service}
                rating={item.rating}
                hours={item.hours}
                location={item.location}
                onPress={() => onLabPress(item.id, item.name)}
              />
            ))}
          </>
        )}
        {!isMedicine && !isLabs && (
          <Text style={styles.placeholder}>Select Medicine or Labs</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.surfaceCard,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: { padding: spacing.xs, marginRight: spacing.xs },
  searchWrap: { flex: 1, minWidth: 0 },
  cartBtn: { padding: spacing.sm, position: 'relative' },
  cartBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  cartBadgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  pillsScroll: { maxHeight: 48, backgroundColor: colors.surfaceCard },
  pills: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: spacing.xl },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.md,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -2,
  },
  productCell: {
    width: '50%',
    paddingHorizontal: 2,
    marginBottom: 0,
  },
  placeholder: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
