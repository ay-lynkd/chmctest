import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { NavHeader, SearchBar } from '../components';
import { QuickActionButton } from '../components/QuickActionButton';
import { colors, spacing } from '../theme/constants';

const GRID_ITEMS = [
  { id: 'doctors', label: 'Doctors', icon: <Ionicons name="medical" size={28} color={colors.primary} /> },
  { id: 'medicine', label: 'Medicine', icon: <Ionicons name="medkit" size={28} color={colors.error} /> },
  { id: 'labs', label: 'Labs', icon: <Ionicons name="flask" size={28} color={colors.accent} /> },
  { id: 'tests', label: 'Tests', icon: <Ionicons name="flask-outline" size={28} color={colors.chartLine} /> },
  { id: 'dental', label: 'Dental', icon: <Ionicons name="body" size={28} color={colors.textSecondary} /> },
  { id: 'kidney', label: 'Kidney', icon: <Ionicons name="body" size={28} color={colors.textSecondary} /> },
  { id: 'heart', label: 'Heart', icon: <Ionicons name="heart" size={28} color={colors.error} /> },
  { id: 'stomach', label: 'Stomach', icon: <Ionicons name="body" size={28} color={colors.textSecondary} /> },
  { id: 'lung', label: 'Lung', icon: <Ionicons name="body" size={28} color={colors.textSecondary} /> },
  { id: 'brain', label: 'Brain', icon: <Ionicons name="body" size={28} color={colors.textSecondary} /> },
  { id: 'mental', label: 'Mental', icon: <Ionicons name="body" size={28} color={colors.textSecondary} /> },
  { id: 'liver', label: 'Liver', icon: <Ionicons name="body" size={28} color={colors.textSecondary} /> },
];

export function QuickActionScreen() {
  const navigation = useNavigation();
  const [search, setSearch] = React.useState('');

  const onBack = () => navigation.goBack();

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Quick Action" onBack={onBack} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <SearchBar value={search} onChangeText={setSearch} placeholder="Search here..." />
        <View style={styles.grid}>
          {GRID_ITEMS.map((item) => (
            <View key={item.id} style={styles.gridItem}>
              <QuickActionButton icon={item.icon} label={item.label} style={styles.gridButton} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: spacing.xl },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.sm,
  },
  gridItem: {
    width: '25%',
    padding: spacing.sm,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  gridButton: { marginRight: 0 },
});
