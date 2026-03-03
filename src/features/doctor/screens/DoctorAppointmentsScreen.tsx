import React, { useMemo, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ListRenderItem,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import {
  SearchBar,
  CalendarSummaryRow,
  CalendarFilterTabs,
  CalendarAppointmentListItem,
} from '../../../components';
import type {
  CalendarFilterValue,
  CalendarAppointmentStatus,
} from '../../../components';
import { colors, spacing } from '../../../theme/constants';

type AppointmentType = 'video' | 'voice' | 'chat';

type DoctorAppointment = {
  id: string;
  patientName: string;
  condition: string;
  type: AppointmentType;
  dateTime: string;
  status: CalendarAppointmentStatus;
  avatarUri?: string | null;
};

const APPOINTMENTS: DoctorAppointment[] = [
  {
    id: '1',
    patientName: 'Ranveer Singh',
    condition: 'Fever and Cough & Body Pains',
    type: 'video',
    dateTime: '25 Aug, 10:30 am',
    status: 'upcoming',
    avatarUri: 'https://randomuser.me/api/portraits/men/52.jpg',
  },
  {
    id: '2',
    patientName: 'Keerthi Singh',
    condition: 'Voice Call',
    type: 'voice',
    dateTime: '25 Aug, 11:00 am',
    status: 'upcoming',
    avatarUri: 'https://randomuser.me/api/portraits/women/32.jpg',
  },
  {
    id: '3',
    patientName: 'Rakesh Kumar',
    condition: 'Follow-up consultation',
    type: 'chat',
    dateTime: '25 Aug, 10:30 am',
    status: 'upcoming',
    avatarUri: 'https://randomuser.me/api/portraits/men/40.jpg',
  },
  {
    id: '4',
    patientName: 'Dumbledore',
    condition: 'Video consultation',
    type: 'video',
    dateTime: '24 Aug, 04:30 pm',
    status: 'past',
    avatarUri: 'https://randomuser.me/api/portraits/men/60.jpg',
  },
  {
    id: '5',
    patientName: 'Uday',
    condition: 'General checkup',
    type: 'voice',
    dateTime: '24 Aug, 09:30 am',
    status: 'past',
    avatarUri: 'https://randomuser.me/api/portraits/men/70.jpg',
  },
  {
    id: '6',
    patientName: 'Sreekanth',
    condition: 'Chat consultation',
    type: 'chat',
    dateTime: '23 Aug, 02:00 pm',
    status: 'cancelled',
    avatarUri: 'https://randomuser.me/api/portraits/men/80.jpg',
  },
  {
    id: '7',
    patientName: 'Ananya Rao',
    condition: 'Skin allergy checkup',
    type: 'video',
    dateTime: '26 Aug, 09:00 am',
    status: 'upcoming',
    avatarUri: 'https://randomuser.me/api/portraits/women/45.jpg',
  },
  {
    id: '8',
    patientName: 'Vikram Singh',
    condition: 'Back pain consultation',
    type: 'voice',
    dateTime: '26 Aug, 11:30 am',
    status: 'upcoming',
    avatarUri: 'https://randomuser.me/api/portraits/men/33.jpg',
  },
  {
    id: '9',
    patientName: 'Meera Patel',
    condition: 'Diet follow-up',
    type: 'chat',
    dateTime: '26 Aug, 04:15 pm',
    status: 'upcoming',
    avatarUri: 'https://randomuser.me/api/portraits/women/52.jpg',
  },
];

export function DoctorAppointmentsScreen() {
  const navigation = useNavigation();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<CalendarFilterValue>('upcoming');

  const filteredAppointments = useMemo(() => {
    const byStatus = APPOINTMENTS.filter((a) => a.status === filter);
    if (!search.trim()) return byStatus;
    const term = search.toLowerCase();
    return byStatus.filter(
      (a) =>
        a.patientName.toLowerCase().includes(term) ||
        a.condition.toLowerCase().includes(term),
    );
  }, [filter, search]);

  const onItemPress = useCallback(
    (item: DoctorAppointment) => {
      (navigation as any).navigate('AppointmentDetails', {
        patientName: item.patientName,
        date: item.dateTime.split(',')[0],
        time: item.dateTime.split(',')[1]?.trim(),
        type:
          item.type === 'video'
            ? 'Video Call'
            : item.type === 'voice'
              ? 'Voice Call'
              : 'Chat',
        avatarUri: item.avatarUri ?? null,
      });
    },
    [navigation],
  );

  const keyExtractor = useCallback((item: DoctorAppointment) => item.id, []);

  const renderItem: ListRenderItem<DoctorAppointment> = useCallback(
    ({ item }) => (
      <CalendarAppointmentListItem
        patientName={item.patientName}
        condition={item.condition}
        type={item.type}
        dateTime={item.dateTime}
        status={item.status}
        avatarUri={item.avatarUri}
        onCardPress={() => onItemPress(item)}
        onActionPress={() => onItemPress(item)}
      />
    ),
    [onItemPress],
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Appointments</Text>
        <View style={styles.headerRight}>
          <View style={styles.iconCircle}>
            <Ionicons
              name="calendar-outline"
              size={18}
              color={colors.searchIcon}
            />
          </View>
        </View>
      </View>

      <SearchBar
        value={search}
        onChangeText={setSearch}
        placeholder="Search here..."
        style={{ marginVertical: 0, marginHorizontal: spacing.md }}
      />

      <View style={styles.content}>
        <View style={styles.summaryRow}>
          <CalendarSummaryRow
            cards={[
              {
                icon: <Ionicons name="calendar" size={22} color="#FF6B4A" />,
                label: 'Today',
                count: '238',
                backgroundColor: '#FFF5F3',
              },
              {
                icon: <Ionicons name="time" size={22} color="#FF9500" />,
                label: 'Upcoming',
                count: '08',
                backgroundColor: '#FFF7E8',
              },
              {
                icon: <Ionicons name="close-circle" size={22} color="#FF3B30" />,
                label: 'Cancelled',
                count: '20',
                backgroundColor: '#FFECEC',
              },
              {
                icon: <Ionicons name="calendar-number" size={22} color="#FF6B4A" />,
                label: 'Total',
                count: '200',
                backgroundColor: '#FFF9F1',
              },
            ]}
          />
        </View>

        <CalendarFilterTabs
          value={filter}
          onChange={setFilter}
          onFilterPress={() => {}}
        />

        <FlatList
          data={filteredAppointments}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.text,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceCard,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  summaryRow: {
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
});

