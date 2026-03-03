import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { SearchBar } from '../components';
import { colors, spacing } from '../theme/constants';

// ─── Types ────────────────────────────────────────────────────────────────────
type FilterValue = "today" | "tomorrow" | "cancelled" | "rescheduled";

type Appointment = {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  platform: string;
  badge?: string;
  avatarUri?: string;
  status: FilterValue;
};

// ─── Mock data ────────────────────────────────────────────────────────────────
const APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    doctorName: 'Dr. Robert Johnson',
    specialty: 'Dentist',
    date: '29 Aug, 2025',
    time: '10:30 AM',
    platform: 'Zoom',
    badge: "In 10 Min's",
    avatarUri: 'https://randomuser.me/api/portraits/men/50.jpg',
    status: 'today',
  },
  {
    id: '2',
    doctorName: 'Dr. Robert Johnson',
    specialty: 'Dentist',
    date: '29 Aug, 2025',
    time: '10:30 AM',
    platform: 'Zoom',
    badge: "In 10 Min's",
    avatarUri: 'https://randomuser.me/api/portraits/men/50.jpg',
    status: 'today',
  },
  {
    id: '3',
    doctorName: 'Dr. Robert Johnson',
    specialty: 'Dentist',
    date: '29 Aug, 2025',
    time: '10:30 AM',
    platform: 'Zoom',
    badge: "In 10 Min's",
    avatarUri: 'https://randomuser.me/api/portraits/men/50.jpg',
    status: 'today',
  },
  {
    id: '4',
    doctorName: 'Dr. Sarah Wilson',
    specialty: 'Cardiologist',
    date: '30 Aug, 2025',
    time: '11:00 AM',
    platform: 'Zoom',
    avatarUri: 'https://randomuser.me/api/portraits/women/32.jpg',
    status: 'tomorrow',
  },
  {
    id: '5',
    doctorName: 'Dr. James Lee',
    specialty: 'Neurologist',
    date: '28 Aug, 2025',
    time: '09:00 AM',
    platform: 'Zoom',
    avatarUri: 'https://randomuser.me/api/portraits/men/22.jpg',
    status: 'cancelled',
  },
  {
    id: '6',
    doctorName: 'Dr. Priya Patel',
    specialty: 'Pediatrician',
    date: '27 Aug, 2025',
    time: '03:00 PM',
    platform: 'Zoom',
    avatarUri: 'https://randomuser.me/api/portraits/women/44.jpg',
    status: 'rescheduled',
  },
];

// ─── Filter tabs config ───────────────────────────────────────────────────────
const FILTER_TABS: { id: FilterValue; label: string }[] = [
  { id: 'today',       label: "Today's"     },
  { id: 'tomorrow',    label: 'Tomorrow'    },
  { id: 'cancelled',   label: 'Cancelled'   },
  { id: 'rescheduled', label: 'Re-scheduled'},
];

// ─── Appointment Card ─────────────────────────────────────────────────────────
function AppointmentCard({
  item,
  onReschedule,
  onCancel,
  onPress,
}: {
  item: Appointment;
  onReschedule?: () => void;
  onCancel?: () => void;
  onPress?: () => void;
}) {
  return (
    <Pressable style={cardStyles.card} onPress={onPress}>
      {/* Top row: avatar + name/specialty + badge */}
      <View style={cardStyles.topRow}>
        <View style={cardStyles.avatarWrapper}>
          {item.avatarUri ? (
            <Image
              source={{ uri: item.avatarUri }}
              style={cardStyles.avatar}
              resizeMode="cover"
            />
          ) : (
            <View style={cardStyles.avatarPlaceholder}>
              <Ionicons name="person" size={24} color="#B0B8CC" />
            </View>
          )}
        </View>

        <View style={cardStyles.nameBlock}>
          <Text style={cardStyles.doctorName}>{item.doctorName}</Text>
          <Text style={cardStyles.specialty}>{item.specialty}</Text>
        </View>

        {item.badge && (
          <View style={cardStyles.badge}>
            <Text style={cardStyles.badgeText}>{item.badge}</Text>
          </View>
        )}
      </View>

      {/* Divider */}
      <View style={cardStyles.divider} />

      {/* Date / Time / Platform row */}
      <View style={cardStyles.infoRow}>
        <View style={cardStyles.infoItem}>
          <Ionicons name="calendar-outline" size={16} color="#8A8AA0" />
          <Text style={cardStyles.infoText}>{item.date}</Text>
        </View>
        <View style={cardStyles.infoItem}>
          <Ionicons name="time-outline" size={16} color="#8A8AA0" />
          <Text style={cardStyles.infoText}>{item.time}</Text>
        </View>
        <View style={cardStyles.infoItem}>
          <Ionicons name="videocam-outline" size={16} color="#8A8AA0" />
          <Text style={cardStyles.infoText}>{item.platform}</Text>
        </View>
      </View>

      {/* Action buttons */}
      <View style={cardStyles.actions}>
        <TouchableOpacity
          style={cardStyles.rescheduleBtn}
          onPress={onReschedule}
          activeOpacity={0.85}
        >
          <Text style={cardStyles.rescheduleBtnText}>Reschedule</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={cardStyles.cancelBtn}
          onPress={onCancel}
          activeOpacity={0.85}
        >
          <Text style={cardStyles.cancelBtnText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </Pressable>
  );
}

const cardStyles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarWrapper: {
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    marginRight: 12,
    backgroundColor: '#E8EDF5',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameBlock: {
    flex: 1,
    gap: 3,
  },
  doctorName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A2E',
    letterSpacing: -0.2,
  },
  specialty: {
    fontSize: 13,
    color: '#8A8AA0',
    fontWeight: '400',
  },
  badge: {
    borderWidth: 1.5,
    borderColor: '#00573F',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#00573F',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F7',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  infoText: {
    fontSize: 13,
    color: '#4B5563',
    fontWeight: '400',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  rescheduleBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 50,
    backgroundColor: '#DCE8FF',
    alignItems: 'center',
  },
  rescheduleBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4D89FD',
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
  },
});

// ─── Screen ───────────────────────────────────────────────────────────────────
export function AppointmentsScreen() {
  const navigation = useNavigation();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterValue>('today');

  const filtered = useMemo(() => {
    const byTab = APPOINTMENTS.filter((a) => a.status === filter);
    if (!search.trim()) return byTab;
    return byTab.filter((a) =>
      a.doctorName.toLowerCase().includes(search.toLowerCase())
    );
  }, [filter, search]);

  const keyExtractor = useCallback((item: Appointment) => item.id, []);

  const renderItem = useCallback(
    ({ item }: { item: Appointment }) => (
      <AppointmentCard
        item={item}
        onReschedule={() => {
          (navigation as any).navigate('DoctorBooking', {
            doctorId: item.id,
            doctorName: item.doctorName,
            specialty: item.specialty,
          });
        }}
        onCancel={() => {
          // Frontend-only: in a real app, show a confirmation modal then call cancel API
        }}
        onPress={() => {
          const parent = navigation.getParent() as any;
          parent?.navigate('Calendar', {
            screen: 'AppointmentDetails',
            params: {
              patientName: 'Ranveer Singh',
              date: item.date,
              time: item.time,
              type: 'Chat',
              avatarUri: item.avatarUri ?? null,
            },
          });
        }}
      />
    ),
    [navigation],
  );

  const ListHeader = useMemo(
    () => (
      <>
        {/* Search */}
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search here..."
          style={{ marginVertical: 0 }}
        />

        {/* "Appointments" sub-title */}
        <Text style={styles.sectionTitle}>Appointments</Text>

        {/* Filter tabs — horizontal scrollable single line */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsRow}
          style={styles.tabsScroll}
        >
          {FILTER_TABS.map((tab) => {
            const isActive = filter === tab.id;
            if (isActive) {
              return (
                <TouchableOpacity
                  key={tab.id}
                  onPress={() => setFilter(tab.id)}
                  activeOpacity={0.8}
                  style={styles.tabWrapper}
                >
                  <LinearGradient
                    colors={['#00573F', '#00BD89']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={styles.tabActiveGradient}
                  >
                    <Text style={styles.tabLabelActive}>{tab.label}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              );
            }
            return (
              <TouchableOpacity
                key={tab.id}
                style={styles.tab}
                onPress={() => setFilter(tab.id)}
                activeOpacity={0.8}
              >
                <Text style={styles.tabLabel}>{tab.label}</Text>
              </TouchableOpacity>
            );
          })}

          {/* Calendar icon button */}
          <TouchableOpacity style={styles.calendarIconBtn} activeOpacity={0.8}>
            <Ionicons name="calendar-outline" size={20} color="#4D89FD" />
          </TouchableOpacity>
        </ScrollView>
      </>
    ),
    [search, filter]
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.container}>
        {/* Page title */}
        <Text style={styles.pageTitle}>Calendar</Text>

        <FlatList
          data={filtered}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ListHeaderComponent={ListHeader}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No appointments</Text>
              <Text style={styles.emptySubtitle}>
                You have no {filter} appointments matching your search.
              </Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },

  // Page title "Calendar"
  pageTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: spacing.sm,
    letterSpacing: -0.4,
  },

  // "Appointments" under search
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A2E',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
    letterSpacing: -0.3,
  },

  tabsScroll: {
    flexGrow: 0,
    marginBottom: spacing.md,
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingRight: spacing.md,   // trailing space after last tab
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  tabWrapper: {
    borderRadius: 50,
    overflow: 'hidden',
  },
  tabActiveGradient: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 50,
    alignItems: 'center',
  },
  tabActive: {
    backgroundColor: '#00BD89',
    borderColor: '#00BD89',
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6B7280',
  },
  tabLabelActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  calendarIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  listContent: {
    paddingBottom: spacing.xl,
  },
  emptyState: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A2E',
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
  },
});