import React, { useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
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

// ─── Quick Actions ────────────────────────────────────────────────────────────
// Fix: use correctly sized icons with colored backgrounds defined in QuickActionButton
const USER_QUICK_ACTIONS = [
  {
    id: 'doctors',
    label: 'Doctors',
    icon: <Ionicons name="medical" size={28} color={colors.primary} />,
  },
  {
    id: 'medicine',
    label: 'Medicine',
    icon: <Ionicons name="medkit" size={28} color={colors.error} />,
  },
  {
    id: 'labs',
    label: 'Labs',
    icon: <Ionicons name="flask" size={28} color="#22C55E" />,
  },
  {
    id: 'tests',
    label: 'Tests',
    icon: <Ionicons name="flask-outline" size={28} color="#38BDF8" />,
  },
];

// ─── Appointments ─────────────────────────────────────────────────────────────
const TODAY_APPOINTMENTS = [
  {
    id: '1',
    doctorName: 'Dr. Robert Johnson',
    specialty: 'Dentist',
    dateTime: '29 Aug, 10:30 AM',
    // Replace with your local require() once you have the PNG:
    // avatarSource: require('../assets/doctors/robert.png'),
    avatarUri: 'https://randomuser.me/api/portraits/men/50.jpg',
  },
];

// ─── Categories ───────────────────────────────────────────────────────────────
// Fix: use specific medical icons — Ionicons doesn't have organ icons so we
// use the best available alternatives with distinct colors
const CATEGORIES = [
  {
    id: 'dental',
    label: 'Dental',
    icon: <Ionicons name="happy-outline" size={24} color="#FF6B6B" />,
  },
  {
    id: 'kidney',
    label: 'Kidney',
    icon: <Ionicons name="water-outline" size={24} color="#A78BFA" />,
  },
  {
    id: 'heart',
    label: 'Heart',
    icon: <Ionicons name="heart" size={24} color="#F43F5E" />,
  },
  {
    id: 'stomach',
    label: 'Stomach',
    icon: <Ionicons name="nutrition-outline" size={24} color="#F97316" />,
  },
  {
    id: 'lung',
    label: 'Lung',
    icon: <Ionicons name="cloud-outline" size={24} color="#60A5FA" />,
  },
  {
    id: 'brain',
    label: 'Brain',
    icon: <Ionicons name="bulb-outline" size={24} color="#FBBF24" />,
  },
  {
    id: 'mental',
    label: 'Mental',
    icon: <Ionicons name="leaf-outline" size={24} color="#34D399" />,
  },
  {
    id: 'liver',
    label: 'Liver',
    icon: <Ionicons name="fitness-outline" size={24} color="#FB7185" />,
  },
];

// ─── Top Doctors ──────────────────────────────────────────────────────────────
const TOP_DOCTORS = [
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
];

// ─── Screen ───────────────────────────────────────────────────────────────────

export function UserHomeScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList, 'UserHome'>>();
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

  const onDoctorsQuickAction = useCallback(() => {
    const root = navigation.getParent() as any;
    root?.navigate('Purchase', {
      screen: 'Purchase',
      params: { category: 'doctor' },
    });
  }, [navigation]);

  const onMedicineQuickAction = useCallback(() => {
    const root = navigation.getParent() as any;
    root?.navigate('Purchase', {
      screen: 'Purchase',
      params: { category: 'medicine' },
    });
  }, [navigation]);

  const onLabsQuickAction = useCallback(() => {
    const root = navigation.getParent() as any;
    root?.navigate('Purchase', {
      screen: 'Purchase',
      params: { category: 'labs' },
    });
  }, [navigation]);

  const onTestsQuickAction = useCallback(() => {
    const root = navigation.getParent() as any;
    root?.navigate('Purchase', {
      screen: 'Purchase',
      params: { category: 'tests' },
    });
  }, [navigation]);

  const onDoctorView = useCallback(
    (doctorId: string, name: string, specialty: string) => {
      navigation.navigate('DoctorDetails', { doctorId, doctorName: name, specialty });
    },
    [navigation]
  );

  const quickActions = useMemo(
    () =>
      USER_QUICK_ACTIONS.map((item) => {
        if (item.id === 'doctors') {
          return { ...item, onPress: onDoctorsQuickAction };
        }
        if (item.id === 'medicine') {
          return { ...item, onPress: onMedicineQuickAction };
        }
        if (item.id === 'labs') {
          return { ...item, onPress: onLabsQuickAction };
        }
        if (item.id === 'tests') {
          return { ...item, onPress: onTestsQuickAction };
        }
        return item;
      }),
    [onDoctorsQuickAction, onMedicineQuickAction, onLabsQuickAction, onTestsQuickAction],
  );

  const onShowAllAppointments = useCallback(() => {
    const parent = navigation.getParent() as any;
    parent?.navigate('Calendar', { screen: 'AppointmentsList' });
  }, [navigation]);

  const onShowAllCategories = useCallback(() => {
    navigation.navigate('QuickAction');
  }, [navigation]);

  const onShowAllTopDoctors = useCallback(() => {
    navigation.navigate('Doctors');
  }, [navigation]);

  const onTodayAppointmentPress = useCallback(() => {
    const appointment = TODAY_APPOINTMENTS[0];
    const parent = navigation.getParent() as any;
    parent?.navigate('Calendar', {
      screen: 'AppointmentDetails',
      params: {
        patientName: 'Ranveer Singh',
        date: appointment.dateTime.split(',')[0],
        time: appointment.dateTime.split(',')[1]?.trim(),
        type: 'Chat',
      },
    });
  }, [navigation]);

  const onCategoryPress = useCallback(
    (categoryId: string, label: string) => {
      const root = navigation.getParent() as any;
      // For now all category pills route to the doctors tab with a specialty hint
      root?.navigate('Purchase', {
        screen: 'Purchase',
        params: { category: 'doctor', specialty: label.toLowerCase() },
      });
    },
    [navigation],
  );

  const filteredTopDoctors = useMemo(() => {
    if (!search.trim()) return TOP_DOCTORS;
    const q = search.toLowerCase();
    return TOP_DOCTORS.filter(
      d =>
        d.name.toLowerCase().includes(q) ||
        d.specialty.toLowerCase().includes(q) ||
        d.hospital.toLowerCase().includes(q),
    );
  }, [search]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScreenContainer style={styles.container}>
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header */}
            <Header
              greeting="Morning, Miya"
              subtitle="Feeling Happy Today"
              notificationCount={11}
              onAvatarPress={onAvatarPress}
              onNotificationPress={onNotificationPress}
            />

            {/* Search */}
            <SearchBar
              value={search}
              onChangeText={setSearch}
              placeholder="Search Doctors & More..."
              style={{ marginVertical: 0 }}
            />

            {/* Quick Actions */}
            <QuickActionsSection
              title="Quick Actions"
              showAllLabel="Show all"
              onShowAll={onShowAllQuickActions}
              actions={quickActions}
            />

            {/* Today's Appointments */}
            <SectionHeader
              title="Todays Appointments"
              showAllLabel="Show all"
              onShowAll={onShowAllAppointments}
            />
            {/* Fix: render as normal View children, not horizontal ScrollView
                so the card takes full width like the design */}
            <View style={styles.appointmentsContainer}>
              {TODAY_APPOINTMENTS.map((a) => (
                <TodayAppointmentCard
                  key={a.id}
                  doctorName={a.doctorName}
                  specialty={a.specialty}
                  dateTime={a.dateTime}
                  avatarUri={a.avatarUri}
                  onPress={onTodayAppointmentPress}
                />
              ))}
            </View>

            {/* Categories */}
            <SectionHeader
              title="Categories"
              showAllLabel="Show all"
              onShowAll={onShowAllCategories}
            />
            <View style={styles.categoriesGrid}>
              {CATEGORIES.map((c) => (
                <CategoryPill
                  key={c.id}
                  label={c.label}
                  icon={c.icon}
                  onPress={() => onCategoryPress(c.id, c.label)}
                />
              ))}
            </View>

            {/* Top Doctors */}
            <SectionHeader
              title="Top Doctors"
              showAllLabel="Show all"
              onShowAll={onShowAllTopDoctors}
            />
            {filteredTopDoctors.map((item) => (
              <DoctorCard
                key={item.id}
                name={item.name}
                specialty={item.specialty}
                hospital={item.hospital}
                rating={item.rating}
                hours={item.hours}
                avatarUri={item.avatarUri}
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
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: { flex: 1 },
  keyboardView: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
  // Full-width appointment cards, stacked vertically
  appointmentsContainer: {
    marginBottom: spacing.lg,
  },
  // 4-column grid, wraps to 2 rows for 8 items
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.lg,
  },
});
