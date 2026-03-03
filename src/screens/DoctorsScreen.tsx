import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Image,
  FlatList,
  ListRenderItem,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { SearchBar, SectionHeader, DoctorCard } from '../components';
import { colors, spacing } from '../theme/constants';

// ─── Filter tabs ──────────────────────────────────────────────────────────────
const FILTER_TABS = [
  { id: 'medicine', label: 'Medicine', emoji: '💊' },
  { id: 'doctor',   label: 'Doctor',   emoji: '👨‍⚕️' },
  { id: 'labs',     label: 'Labs',     emoji: '🔬' },
  { id: 'tests',    label: 'Tests',    emoji: '🧪' },
];

// ─── Doctors data ─────────────────────────────────────────────────────────────
// Replace avatarUri values with your real image URLs or local assets
const DOCTORS = [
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
  {
    id: '4',
    name: 'Jennifer Miller',
    specialty: 'Pediatrician',
    hospital: 'Mercy Hospital',
    rating: '4.8',
    hours: '10:30am – 5:30pm',
    avatarUri: 'https://randomuser.me/api/portraits/men/50.jpg',
  },
  {
    id: '5',
    name: 'Jennifer Miller',
    specialty: 'Pediatrician',
    hospital: 'Mercy Hospital',
    rating: '4.8',
    hours: '10:30am – 5:30pm',
    avatarUri: 'https://randomuser.me/api/portraits/men/22.jpg',
  },
];

type Doctor = (typeof DOCTORS)[number];

// ─── Screen ───────────────────────────────────────────────────────────────────
export function DoctorsScreen() {
  const navigation = useNavigation();
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('doctor');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    // For now tabs are purely visual; when backend exists, each tab can map to a specialty/category
    const base = DOCTORS;
    if (!q) return base;
    return base.filter(
      d =>
        d.name.toLowerCase().includes(q) ||
        d.specialty.toLowerCase().includes(q) ||
        d.hospital.toLowerCase().includes(q),
    );
  }, [search]);

  const keyExtractor = useCallback((item: Doctor) => item.id, []);

  const renderItem: ListRenderItem<Doctor> = useCallback(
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

      {/* ── Custom header row: back + search + cart ── */}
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
            const root = navigation.getParent() as any;
            root?.navigate('Cart', { screen: 'Cart' });
          }}
        >
          <Ionicons name="cart-outline" size={24} color={colors.text} />
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>10</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* ── Filter tabs ── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsContainer}
        style={styles.tabsScroll}
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              style={[styles.tab, isActive && styles.tabActive]}
              onPress={() => setActiveTab(tab.id)}
              activeOpacity={0.8}
            >
              <Text style={styles.tabEmoji}>{tab.emoji}</Text>
              <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* ── Doctor list ── */}
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          data={filtered}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ListHeaderComponent={
            <SectionHeader title="Top Doctors" showAllLabel="" />
          }
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No doctors found</Text>
              <Text style={styles.emptySubtitle}>
                Try adjusting your search or filters.
              </Text>
            </View>
          }
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // ── Header row ────────────────────────────────────────────────────────────
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    gap: 8,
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
    width: 40,
    height: 40,
    borderRadius: 20,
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
    top: 4,
    right: 4,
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

  // ── Filter tabs ───────────────────────────────────────────────────────────
  tabsScroll: {
    flexGrow: 0,
  },
  tabsContainer: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    gap: 10,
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
  tabActive: {
    backgroundColor: '#2ECC8B',    // green active tab matching Figma
  },
  tabEmoji: {
    fontSize: 16,
  },
  tabLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  tabLabelActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  // ── List ──────────────────────────────────────────────────────────────────
  keyboardView: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  emptyState: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});