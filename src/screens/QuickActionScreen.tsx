import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NavHeader, SearchBar } from '../components';
import { colors, spacing } from '../theme/constants';

// ─── Icon mapping ─────────────────────────────────────────────────────────────
// Emoji closely matches the illustrated icons in the Figma design.
// When you have real SVG/PNG assets, replace `emoji` with an <Image> source.
const GRID_ITEMS = [
  { id: 'doctors',  label: 'Doctors',  emoji: '👨‍⚕️', bg: '#EEF3FF' },
  { id: 'medicine', label: 'Medicine', emoji: '💊',   bg: '#FFF0F0' },
  { id: 'labs',     label: 'Labs',     emoji: '🔬',   bg: '#F0F8FF' },
  { id: 'tests',    label: 'Tests',    emoji: '🧪',   bg: '#F0FFF4' },
  { id: 'dental',   label: 'Dental',   emoji: '🦷',   bg: '#FFF5F5' },
  { id: 'kidney',   label: 'Kidney',   emoji: '🫘',   bg: '#FFF0F5' },
  { id: 'heart',    label: 'Heart',    emoji: '❤️',   bg: '#FFF0F0' },
  { id: 'stomach',  label: 'Stomach',  emoji: '🫃',   bg: '#FFF5F0' },
  { id: 'lung',     label: 'Lung',     emoji: '🫁',   bg: '#F5F0FF' },
  { id: 'brain',    label: 'Brain',    emoji: '🧠',   bg: '#FFF5FF' },
  { id: 'mental',   label: 'Mental',   emoji: '🧘',   bg: '#F0FFF5' },
  { id: 'liver',    label: 'Liver',    emoji: '🫀',   bg: '#FFF0F5' },
];

// ─── Single grid cell ─────────────────────────────────────────────────────────
function GridItem({
  emoji,
  label,
  bg,
  onPress,
}: {
  emoji: string;
  label: string;
  bg: string;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.gridItem}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={[styles.iconCircle, { backgroundColor: bg }]}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────
export function QuickActionScreen() {
  const navigation = useNavigation();
  const [search, setSearch] = React.useState('');

  const filtered = GRID_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Quick Action" onBack={() => navigation.goBack()} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search here..."
          style={{ marginVertical: 0 }}
        />

        {/* 4-column grid */}
        <View style={styles.grid}>
          {filtered.map((item) => (
            <GridItem
              key={item.id}
              emoji={item.emoji}
              label={item.label}
              bg={item.bg}
              onPress={() => {
                const root = navigation.getParent() as any;
                if (item.id === 'medicine') {
                  root?.navigate('Purchase', {
                    screen: 'Purchase',
                    params: { category: 'medicine' },
                  });
                } else if (item.id === 'labs') {
                  root?.navigate('Purchase', {
                    screen: 'Purchase',
                    params: { category: 'labs' },
                  });
                } else if (item.id === 'tests') {
                  root?.navigate('Purchase', {
                    screen: 'Purchase',
                    params: { category: 'tests' },
                  });
                } else {
                  // All specialty quick actions route to doctors tab with a specialty hint
                  root?.navigate('Purchase', {
                    screen: 'Purchase',
                    params: { category: 'doctor', specialty: item.label.toLowerCase() },
                  });
                }
              }}
            />
          ))}
        </View>

        {filtered.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No results found</Text>
            <Text style={styles.emptySubtitle}>
              Try a different keyword or browse all quick actions.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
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

  // ── Grid ──────────────────────────────────────────────────────────────────
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.md,
  },

  // ── Cell ──────────────────────────────────────────────────────────────────
  gridItem: {
    width: '25%',                  // 4 columns
    alignItems: 'center',
    marginBottom: 28,
    paddingHorizontal: 4,
  },
  iconCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    // subtle shadow to lift circles off background
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  emoji: {
    fontSize: 32,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1A1A2E',
    textAlign: 'center',
  },
});