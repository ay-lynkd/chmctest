import React, { useCallback, useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { NavHeader, SearchBar, ServiceCard } from '../components';
import { colors, spacing, borderRadius } from '../theme/constants';

const INITIAL_SERVICES = [
  {
    id: '1',
    title: 'Blood Test',
    description: 'Know as total blood test to your body',
    price: '₹300',
    originalPrice: '₹600',
    discount: 50,
    added: true,
    imageUri: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&h=300&fit=crop',
  },
  {
    id: '2',
    title: 'Thyroid Test',
    description: 'Know as all thyroid to your body and problems',
    price: '₹300',
    originalPrice: '₹600',
    discount: 50,
    added: true,
    imageUri: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=300&fit=crop',
  },
  {
    id: '3',
    title: 'Complete Body Test',
    description: 'Know as total blood test to your body',
    price: '₹300',
    originalPrice: '₹600',
    discount: 50,
    added: true,
    imageUri: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&h=300&fit=crop',
  },
  {
    id: '4',
    title: 'Liver Test',
    description: 'Know as all thyroid to your body and problems',
    price: '₹300',
    originalPrice: '₹600',
    discount: 50,
    added: false,
    imageUri: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=400&h=300&fit=crop',
  },
  {
    id: '5',
    title: 'Fasting Blood Test',
    description: 'Know as total blood test to your body',
    price: '₹300',
    originalPrice: '₹600',
    discount: 50,
    added: false,
    imageUri: 'https://images.unsplash.com/photo-1631549916768-4a9e8722647a?w=400&h=300&fit=crop',
  },
  {
    id: '6',
    title: 'Kidney Test',
    description: 'Know as all thyroid to your body and problems',
    price: '₹300',
    originalPrice: '₹600',
    discount: 50,
    added: false,
    imageUri: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop',
  },
];

const ITEM_HEIGHT = 300;
const ROW_HEIGHT = ITEM_HEIGHT;

export function SelectServicesScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [services, setServices] = useState(INITIAL_SERVICES);

  const onBack = () => navigation.goBack();

  const addedCount = useMemo(() => services.filter((s) => s.added).length, [services]);

  const toggleService = useCallback((id: string) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, added: !s.added } : s))
    );
  }, []);

  const onSelectDateTime = useCallback(() => {
    (navigation as any).navigate('BookingDateTime');
  }, [navigation]);

  const renderItem = useCallback(
    ({ item }: { item: (typeof services)[0] }) => (
      <ServiceCard
        title={item.title}
        description={item.description}
        price={item.price}
        originalPrice={item.originalPrice}
        discountPercent={item.discount}
        imageUri={item.imageUri}
        added={item.added}
        onAdd={() => toggleService(item.id)}
        onRemove={() => toggleService(item.id)}
      />
    ),
    [toggleService],
  );

  const filteredData = useMemo(
    () =>
      search.trim()
        ? services.filter((s) =>
            s.title.toLowerCase().includes(search.toLowerCase()),
          )
        : services,
    [services, search],
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Service" onBack={onBack} />
      <View style={styles.searchWrap}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search Services"
          style={{ marginVertical: 0 }}
        />
      </View>
      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        windowSize={5}
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        removeClippedSubviews
        getItemLayout={(_data, index) => ({
          length: ROW_HEIGHT,
          offset: Math.floor(index / 2) * ROW_HEIGHT,
          index,
        })}
        ListFooterComponent={<View style={styles.footerSpacer} />}
      />

      <View style={styles.bottomBar}>
        <LinearGradient
          colors={['#6B8EFF', '#4A6AF7']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.bottomBarGradient,
            { paddingBottom: Math.max(insets.bottom, spacing.md) },
          ]}
        >
          <Text style={styles.bottomBarText}>{addedCount} Services added</Text>
          <Pressable
            style={styles.selectDateBtn}
            onPress={onSelectDateTime}
            hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
          >
            <Text style={styles.selectDateBtnText}>Select Date & Time</Text>
            <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
          </Pressable>
        </LinearGradient>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  searchWrap: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  listContent: {
    paddingHorizontal: spacing.md - 4,
  },
  row: {
    justifyContent: 'space-between',
  },
  footerSpacer: { height: 100 },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    overflow: 'hidden',
  },
  bottomBarGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  bottomBarText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  selectDateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  selectDateBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
