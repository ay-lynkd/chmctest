import React, { useCallback } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../navigation/HomeStack';
import { Ionicons } from '@expo/vector-icons';
import {
  ScreenContainer,
  Header,
  SearchBar,
  QuickActionsSection,
  SectionHeader,
  TodayAppointmentCard,
  CategoryPill,
  DoctorCard,
} from '../components';
import { colors, spacing } from '../theme/constants';

const USER_QUICK_ACTIONS = [
  { id: 'doctors', label: 'Doctors', icon: <Ionicons name="medical" size={24} color={colors.primary} /> },
  { id: 'medicine', label: 'Medicine', icon: <Ionicons name="medkit" size={24} color={colors.error} /> },
  { id: 'labs', label: 'Labs', icon: <Ionicons name="flask" size={24} color={colors.accent} /> },
  { id: 'tests', label: 'Tests', icon: <Ionicons name="flask-outline" size={24} color={colors.chartLine} /> },
];

const TODAY_APPOINTMENTS = [
  { id: '1', doctorName: 'Dr. Robert Johnson', specialty: 'Dentist', dateTime: '29 Aug. 10:30 AM' },
];

const CATEGORIES = [
  { id: 'dental', label: 'Dental', icon: <Ionicons name="body" size={20} color={colors.textSecondary} /> },
  { id: 'kidney', label: 'Kidney', icon: <Ionicons name="body" size={20} color={colors.textSecondary} /> },
  { id: 'heart', label: 'Heart', icon: <Ionicons name="heart" size={20} color={colors.error} /> },
  { id: 'stomach', label: 'Stomach', icon: <Ionicons name="body" size={20} color={colors.textSecondary} /> },
  { id: 'lung', label: 'Lung', icon: <Ionicons name="body" size={20} color={colors.textSecondary} /> },
  { id: 'brain', label: 'Brain', icon: <Ionicons name="body" size={20} color={colors.textSecondary} /> },
  { id: 'mental', label: 'Mental', icon: <Ionicons name="body" size={20} color={colors.textSecondary} /> },
  { id: 'liver', label: 'Liver', icon: <Ionicons name="body" size={20} color={colors.textSecondary} /> },
];

const TOP_DOCTORS = [
  { id: '1', name: 'Jennifer Miller', specialty: 'Pediatrician', hospital: 'Mercy Hospital', rating: '4.8', hours: '10:30 am - 5:30 pm' },
  { id: '2', name: 'Jennifer Miller', specialty: 'Pediatrician', hospital: 'Mercy Hospital', rating: '4.8', hours: '10:30 am - 5:30 pm' },
  { id: '3', name: 'Jennifer Miller', specialty: 'Pediatrician', hospital: 'Mercy Hospital', rating: '4.8', hours: '10:30 am - 5:30 pm' },
];

export function UserHomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList, 'UserHome'>>();
  const [search, setSearch] = React.useState('');

  const onShowAllQuickActions = useCallback(() => {
    navigation.navigate('QuickAction');
  }, [navigation]);

  const onAvatarPress = useCallback(() => {
    navigation.navigate('Profile');
  }, [navigation]);

  const onNotificationPress = useCallback(() => {
    navigation.navigate('Notification');
  }, [navigation]);

  const onDoctorView = useCallback(
    (doctorId: string, name: string, specialty: string) => {
      navigation.navigate('DoctorDetails', {
        doctorId,
        doctorName: name,
        specialty,
      });
    },
    [navigation]
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScreenContainer style={styles.container}>
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={0}
        >
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Header
              greeting="Morning, Miya"
              subtitle="Feeling happy Today"
              notificationCount={11}
              onAvatarPress={onAvatarPress}
              onNotificationPress={onNotificationPress}
            />
            <SearchBar
              value={search}
              onChangeText={setSearch}
              placeholder="Search Doctors & More..."
            />
            <QuickActionsSection
              title="Quick Actions"
              showAllLabel="Show all"
              onShowAll={onShowAllQuickActions}
              actions={USER_QUICK_ACTIONS}
            />
            <SectionHeader title="Today's Appointments" showAllLabel="Show all" onShowAll={() => {}} />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.todayScroll}
            >
              {TODAY_APPOINTMENTS.map((a) => (
                <TodayAppointmentCard
                  key={a.id}
                  doctorName={a.doctorName}
                  specialty={a.specialty}
                  dateTime={a.dateTime}
                />
              ))}
            </ScrollView>
            <SectionHeader title="Categories" showAllLabel="Show all" onShowAll={() => {}} />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesScroll}
            >
              {CATEGORIES.map((c) => (
                <CategoryPill key={c.id} label={c.label} icon={c.icon} />
              ))}
            </ScrollView>
            <SectionHeader title="Top Doctors" showAllLabel="Show all" onShowAll={() => {}} />
            {TOP_DOCTORS.map((item) => (
              <DoctorCard
                key={item.id}
                name={item.name}
                specialty={item.specialty}
                hospital={item.hospital}
                rating={item.rating}
                hours={item.hours}
                onBook={() => onDoctorView(item.id, item.name, item.specialty)}
                onView={() => onDoctorView(item.id, item.name, item.specialty)}
              />
            ))}
          </ScrollView>
        </KeyboardAvoidingView>
      </ScreenContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1 },
  keyboardView: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: spacing.xl },
  todayScroll: { paddingBottom: spacing.md },
  categoriesScroll: { paddingBottom: spacing.lg },
});
