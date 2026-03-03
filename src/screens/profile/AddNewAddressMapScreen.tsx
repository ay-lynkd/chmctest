import React, { useCallback } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { NavHeader, SearchBar } from '../../components';
import { colors, spacing, borderRadius } from '../../theme/constants';

export function AddNewAddressMapScreen() {
  const navigation = useNavigation();
  const [search, setSearch] = React.useState('');

  const onBack = useCallback(() => navigation.goBack(), [navigation]);
  const onEnableLocation = useCallback(() => navigation.goBack(), [navigation]);
  const onSearchAnother = useCallback(() => {}, []);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Add New Address" onBack={onBack} />
      <View style={styles.searchWrap}>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search by area"
          style={{ marginVertical: 0 }}
        />
      </View>
      <View style={styles.mapPlaceholder}>
        <Ionicons name="map" size={80} color={colors.border} />
        <Text style={styles.mapHint}>Map illustration</Text>
      </View>
      <View style={styles.footer}>
        <Pressable style={styles.enableBtn} onPress={onEnableLocation}>
          <LinearGradient
            colors={[colors.signupBlue, colors.signupBlueDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.enableBtnGradient}
          >
            <Text style={styles.enableBtnText}>Enable Location</Text>
          </LinearGradient>
        </Pressable>
        <Pressable style={styles.searchAnotherBtn} onPress={onSearchAnother} hitSlop={8}>
          <Text style={styles.searchAnotherText}>Search Another Location</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  searchWrap: { paddingHorizontal: spacing.md, paddingBottom: spacing.sm },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: colors.surface,
    marginHorizontal: spacing.md,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapHint: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
  footer: {
    padding: spacing.md,
    paddingBottom: 34,
    gap: spacing.sm,
  },
  enableBtn: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
  },
  enableBtnGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  enableBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  searchAnotherBtn: {
    paddingVertical: 16,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
  },
  searchAnotherText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
});
