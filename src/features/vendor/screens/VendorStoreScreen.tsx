import React, { useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Header, SearchBar, SectionHeader, ProductCard } from '../../../components';
import { VendorShopCard, VendorStoreTabs } from '../../../components';
import type { VendorStoreMainTab, VendorStoreStockTab } from '../../../components';
import { colors, spacing } from '../../../theme/constants';

type VendorProduct = {
  id: string;
  name: string;
  quantity: string;
  price: string;
  originalPrice: string;
  discountPercent: number;
  imageUri?: string;
};

const PRODUCTS: VendorProduct[] = [
  {
    id: '1',
    name: 'Himalaya Cystone',
    quantity: '40 Tablets',
    price: '₹300',
    originalPrice: '₹600',
    discountPercent: 50,
    imageUri: 'https://www.himalayawellness.in/cdn/shop/products/Cystone-Tablets.jpg',
  },
  {
    id: '2',
    name: 'Himalaya Cystone Syrup',
    quantity: '40 Tablets',
    price: '₹300',
    originalPrice: '₹600',
    discountPercent: 50,
    imageUri: 'https://www.himalayawellness.in/cdn/shop/products/Cystone-Syrup.jpg',
  },
  {
    id: '3',
    name: 'Aceclofenac & Paracetamol Tablets',
    quantity: '40 Tablets',
    price: '₹300',
    originalPrice: '₹600',
    discountPercent: 50,
    imageUri: 'https://images.unsplash.com/photo-1584306670957-acf935f5035f?w=400&h=400&fit=crop',
  },
  {
    id: '4',
    name: 'Reactin 50 Tablet',
    quantity: '40 Tablets',
    price: '₹300',
    originalPrice: '₹600',
    discountPercent: 50,
    imageUri: 'https://images.unsplash.com/photo-1584306670957-acf935f5035f?w=400&h=400&fit=crop',
  },
  {
    id: '5',
    name: 'Himalaya Cystone Syrup',
    quantity: '40 Tablets',
    price: '₹300',
    originalPrice: '₹600',
    discountPercent: 50,
    imageUri: 'https://www.himalayawellness.in/cdn/shop/products/Cystone-Syrup.jpg',
  },
  {
    id: '6',
    name: 'P-650 Tablets',
    quantity: '40 Tablets',
    price: '₹300',
    originalPrice: '₹600',
    discountPercent: 50,
    imageUri: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=400&fit=crop',
  },
];

export function VendorStoreScreen() {
  const navigation = useNavigation();
  const [search, setSearch] = useState('');
  const [mainTab, setMainTab] = useState<VendorStoreMainTab>('medicines');
  const [stockTab, setStockTab] = useState<VendorStoreStockTab>('inStock');

  const handleProductPress = useCallback(() => {
    (navigation as any).navigate('VendorEditProduct', { mode: 'edit' });
  }, [navigation]);

  const handleAddProduct = useCallback(() => {
    (navigation as any).navigate('VendorEditProduct', { mode: 'add' });
  }, [navigation]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Header
          greeting="Morning, Miya"
          subtitle="Feeling Happy Today"
          avatarUri="https://randomuser.me/api/portraits/men/32.jpg"
          notificationCount={10}
        />

        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search here..."
          style={{ marginVertical: 0, marginBottom: spacing.md }}
        />

        <SectionHeader title="Shop Details" />
        <VendorShopCard
          name="Apollo Pharmacy"
          address="Electronic City Phase 2, Bengaluru..."
          hours="09:00 am - 10:00 pm"
          logoUri="https://www.apollopharmacy.in/images/apollo-logo.png"
          galleryUris={[
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1582719478250-cc6c1f3a01f1?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1582719478171-2f2dfc389364?w=400&h=300&fit=crop',
          ]}
        />

        <VendorStoreTabs
          mainTab={mainTab}
          onMainTabChange={setMainTab}
          stockTab={stockTab}
          onStockTabChange={setStockTab}
          onAddProduct={handleAddProduct}
        />

        <View style={styles.grid}>
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              quantity={product.quantity}
              price={product.price}
              originalPrice={product.originalPrice}
              discountPercent={product.discountPercent}
              imageUri={product.imageUri}
              onPress={handleProductPress}
              showAddButton={false}
              style={styles.productCard}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    paddingTop: spacing.md,
  },
  productCard: {
    width: '47.5%',
  },
});


