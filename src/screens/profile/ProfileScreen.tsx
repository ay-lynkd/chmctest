import React, { useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../../navigation/HomeStack';
import { Ionicons } from '@expo/vector-icons';
import { NavHeader, ProfileMenuItem } from '../../components';
import { useTheme } from '../../theme/ThemeContext';
import { colors, spacing } from '../../theme/constants';

export function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList, 'Profile'>>();
  const { isDark, setDark, colors: themeColors } = useTheme();

  const onBack = useCallback(() => navigation.goBack(), [navigation]);

  const navigate = useCallback(
    (screen: 'PersonalInformation' | 'HealthRecords' | 'ShippingAddress') => {
      navigation.navigate(screen);
    },
    [navigation]
  );

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: themeColors.background }]} edges={['top']}>
      <NavHeader title="Profile" onBack={onBack} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileSection}>
          <Pressable
            style={styles.avatarWrap}
            onPress={() => {}}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Edit profile photo"
          >
            <View style={styles.avatar} />
            <View style={styles.editIcon}>
              <Ionicons name="camera" size={14} color="#FFFFFF" />
            </View>
          </Pressable>
          <Text style={styles.userName}>Karthik Kumar</Text>
          <Text style={styles.userRole}>Patient</Text>
        </View>

        <Text style={styles.sectionTitle}>General Settings</Text>
        <View style={styles.card}>
          <ProfileMenuItem
            icon="person-outline"
            label="Personal Information"
            onPress={() => navigate('PersonalInformation')}
          />
          <ProfileMenuItem
            icon="globe-outline"
            label="Language"
            onPress={() => {}}
          />
          <ProfileMenuItem
            icon="document-text-outline"
            label="Health Records"
            onPress={() => navigate('HealthRecords')}
          />
        </View>

        <Text style={styles.sectionTitle}>Purchase</Text>
        <View style={styles.card}>
          <ProfileMenuItem
            icon="cube-outline"
            label="Shipping Address"
            onPress={() => navigate('ShippingAddress')}
          />
          <ProfileMenuItem
            icon="card-outline"
            label="Payment Method"
            onPress={() => {}}
          />
          <ProfileMenuItem
            icon="receipt-outline"
            label="Order History"
            onPress={() => {}}
          />
        </View>

        <Text style={styles.sectionTitle}>Account Management</Text>
        <View style={styles.card}>
          <ProfileMenuItem
            icon="moon-outline"
            label="Dark Theme"
            showChevron={false}
            showSwitch={true}
            switchValue={isDark}
            onSwitchChange={setDark}
          />
          <ProfileMenuItem
            icon="log-out-outline"
            label="Logout"
            onPress={() => {
              // Frontend-only logout: reset the root navigator back to Splash
              const tabsNav = navigation.getParent();
              const rootNav = tabsNav?.getParent();
              rootNav?.reset({
                index: 0,
                routes: [{ name: 'Splash' as never }],
              });
            }}
          />
        </View>

        <View style={styles.footerSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: spacing.xl },
  profileSection: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  avatarWrap: {
    position: 'relative',
    marginBottom: spacing.sm,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.surface,
  },
  editIcon: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  card: {
    backgroundColor: colors.surfaceCard,
    borderRadius: 12,
    paddingVertical: spacing.xs,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  footerSpacer: { height: 40 },
});
