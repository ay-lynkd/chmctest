import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { NavHeader, SearchBar, GradientButton, CheckboxWithText } from '../../../../components';
import { colors, spacing, borderRadius } from '../../../../theme/constants';

const INITIAL_LOCATIONS = [
  { id: '1', label: 'Bengaluru' },
  { id: '2', label: 'Mysore' },
  { id: '3', label: 'Andhra Pradesh' },
  { id: '4', label: 'Chennai' },
  { id: '5', label: 'Telangana' },
  { id: '6', label: 'Delhi' },
];

const TERMS_TEXT =
  'You agree to provide correct information and use the service only for booking and consulting with doctors. The app only connects patients and doctors — medical advice is the responsibility of the doctor.';

export function ServiceAvailabilityScreen() {
  const navigation = useNavigation();
  const [search, setSearch] = useState('Bengaluru');
  const [locations, setLocations] = useState(INITIAL_LOCATIONS);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const removeLocation = useCallback((id: string) => {
    setLocations((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const handleSubmit = useCallback(() => {
    const nextErrors: Record<string, string> = {};
    if (!termsAccepted) {
      nextErrors.terms = 'You must accept the terms to continue';
    }
    if (locations.length === 0) {
      nextErrors.locations = 'Select at least one service area';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'VendorMain' }],
      }),
    );
  }, [termsAccepted, navigation, locations]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Service Availability" onBack={() => navigation.goBack()} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search location..."
          style={{ marginVertical: 0, marginBottom: 16 }}
        />

        <View style={styles.chipGrid}>
          {locations.map((loc) => (
            <Pressable
              key={loc.id}
              style={styles.chip}
              onPress={() => removeLocation(loc.id)}
            >
              <Ionicons name="close" size={16} color="#1A1A2E" />
              <Text style={styles.chipText}>{loc.label}</Text>
            </Pressable>
          ))}
        </View>
        {errors.locations ? (
          <Text style={{ fontSize: 12, color: colors.error, marginTop: spacing.xs }}>
            {errors.locations}
          </Text>
        ) : null}

        <View style={styles.spacer} />

        <Text style={styles.termsHeading}>Terms and Conditions</Text>
        <CheckboxWithText
          checked={termsAccepted}
          onToggle={() => setTermsAccepted((v) => !v)}
          text={TERMS_TEXT}
        />
        {errors.terms ? (
          <Text style={{ fontSize: 12, color: colors.error, marginTop: spacing.xs }}>
            {errors.terms}
          </Text>
        ) : null}
      </ScrollView>
      <View style={styles.footer}>
        <GradientButton label="Submit" onPress={handleSubmit} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: spacing.xl },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.full,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#E8ECF0',
  },
  chipText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1A1A2E',
  },
  spacer: { height: 200 },
  termsHeading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: spacing.sm,
  },
  footer: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
    backgroundColor: colors.background,
  },
});
