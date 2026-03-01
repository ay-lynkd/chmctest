import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { NavHeader, LabeledInput, GradientButton } from '../../components';
import { colors, spacing } from '../../theme/constants';

export function AddNewAddressScreen() {
  const navigation = useNavigation();
  const [building, setBuilding] = useState('');
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [altMobile, setAltMobile] = useState('');

  const onBack = useCallback(() => navigation.goBack(), [navigation]);
  const onSave = useCallback(() => navigation.goBack(), [navigation]);
  const onOpenMap = useCallback(() => {
    (navigation as { navigate: (name: string) => void }).navigate('AddNewAddressMap');
  }, [navigation]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Add New Address" onBack={onBack} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <LabeledInput
          label="Flat/House no./Building Name"
          placeholder=""
          value={building}
          onChangeText={setBuilding}
        />
        <LabeledInput
          label="Enter Full Name"
          placeholder=""
          value={fullName}
          onChangeText={setFullName}
        />
        <LabeledInput
          label="Mobile Number"
          placeholder=""
          value={mobile}
          onChangeText={setMobile}
        />
        <LabeledInput
          label="Alternate Mobile Number"
          placeholder=""
          value={altMobile}
          onChangeText={setAltMobile}
        />
        <Pressable style={styles.mapLink} onPress={onOpenMap} hitSlop={8}>
          <Ionicons name="location-outline" size={20} color={colors.primary} />
          <Text style={styles.mapLinkText}>Search by area / Set location on map</Text>
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
        </Pressable>
        <GradientButton label="Save Address" onPress={onSave} />
        <View style={styles.footerSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: spacing.xl },
  mapLink: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    marginBottom: spacing.sm,
  },
  mapLinkText: {
    flex: 1,
    marginLeft: spacing.sm,
    fontSize: 15,
    color: colors.primary,
    fontWeight: '500',
  },
  footerSpacer: { height: 40 },
});
