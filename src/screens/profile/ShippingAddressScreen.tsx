import React, { useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { NavHeader, AddressCard } from '../../components';
import { colors, spacing } from '../../theme/constants';

const ADDRESSES = [
  {
    id: '1',
    name: 'Karthik Kumar',
    address: 'Tech city layout, electronic city phase 1, Wipro gate, 3rd building, 3rd floor, Bengaluru, Karnataka, 560100',
    phone: '9440898767',
  },
  {
    id: '2',
    name: 'Karthik',
    address: 'Tech city layout, electronic city phase 1, Wipro gate, 3rd building, 3rd floor, Bengaluru, Karnataka, 560100',
    phone: '9440898767',
  },
];

export function ShippingAddressScreen() {
  const navigation = useNavigation();

  const onBack = useCallback(() => navigation.goBack(), [navigation]);
  const onAddNew = useCallback(() => {
    (navigation as { navigate: (name: string) => void }).navigate('AddNewAddress');
  }, [navigation]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Shipping Address" onBack={onBack} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {ADDRESSES.map((addr) => (
          <AddressCard
            key={addr.id}
            name={addr.name}
            address={addr.address}
            phone={addr.phone}
          />
        ))}
        <View style={styles.footerSpacer} />
      </ScrollView>
      <View style={styles.footer}>
        <Pressable style={styles.addBtn} onPress={onAddNew}>
          <LinearGradient
            colors={[colors.signupBlue, colors.signupBlueDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.addBtnGradient}
          >
            <Text style={styles.addBtnText}>Add New Address</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: 100 },
  footerSpacer: { height: 24 },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.md,
    paddingBottom: 34,
    backgroundColor: colors.background,
  },
  addBtn: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  addBtnGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
