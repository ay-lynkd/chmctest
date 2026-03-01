import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import type { CalendarStackParamList } from '../navigation/CalendarStack';
import {
  ScreenContainer,
  SearchBar,
  CalendarSummaryRow,
  CalendarFilterTabs,
  CalendarAppointmentListItem,
} from '../components';
import type { CalendarFilterValue } from '../components';
import type { CalendarAppointmentListItemProps } from '../components';
import { CALENDAR_LIST_ITEM_HEIGHT } from '../components';
import { colors, spacing, borderRadius } from '../theme/constants';

const SUMMARY_CARDS = [
  {
    icon: <Ionicons name="calendar" size={24} color={colors.orange} />,
    label: 'Today',
    count: '238',
    backgroundColor: '#FFF8F0',
  },
  {
    icon: <Ionicons name="time" size={24} color={colors.orange} />,
    label: 'Upcoming',
    count: '08',
    backgroundColor: '#FFF0F5',
  },
  {
    icon: <Ionicons name="close-circle" size={24} color={colors.error} />,
    label: 'Cancelled',
    count: '20',
    backgroundColor: '#FFF0F0',
  },
  {
    icon: <Ionicons name="calendar" size={24} color={colors.orange} />,
    label: 'Total',
    count: '200',
    backgroundColor: colors.purpleLight,
  },
];

const MOCK_APPOINTMENTS_UPCOMING: CalendarAppointmentListItemProps[] = [
  {
    patientName: 'Ranveer Singh',
    condition: 'Fever and Cough & Body Pains',
    type: 'video',
    dateTime: '25 Aug, 10:30 am',
    status: 'upcoming',
  },
  {
    patientName: 'Keerthi Singh',
    condition: 'General Checkup',
    type: 'voice',
    dateTime: '25 Aug, 11:00 am',
    status: 'upcoming',
  },
  {
    patientName: 'Rakesh Kumar',
    condition: 'Follow-up',
    type: 'chat',
    dateTime: '25 Aug, 2:00 pm',
    status: 'upcoming',
  },
  {
    patientName: 'Dumbledore',
    condition: 'Consultation',
    type: 'voice',
    dateTime: '26 Aug, 9:00 am',
    status: 'upcoming',
  },
  {
    patientName: 'Uday',
    condition: 'Video Consultation',
    type: 'video',
    dateTime: '26 Aug, 3:30 pm',
    status: 'upcoming',
  },
  {
    patientName: 'Sreekanth',
    condition: 'Chat Support',
    type: 'chat',
    dateTime: '27 Aug, 11:00 am',
    status: 'upcoming',
  },
];

const MOCK_APPOINTMENTS_PAST: CalendarAppointmentListItemProps[] =
  MOCK_APPOINTMENTS_UPCOMING.map((a) => ({ ...a, status: 'past' as const }));

const MOCK_APPOINTMENTS_CANCELLED: CalendarAppointmentListItemProps[] =
  MOCK_APPOINTMENTS_UPCOMING.map((a) => ({ ...a, status: 'cancelled' as const }));

export function AppointmentsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<CalendarStackParamList, 'AppointmentsList'>>();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<CalendarFilterValue>('upcoming');

  const data = useMemo(() => {
    if (filter === 'past') return MOCK_APPOINTMENTS_PAST;
    if (filter === 'cancelled') return MOCK_APPOINTMENTS_CANCELLED;
    return MOCK_APPOINTMENTS_UPCOMING;
  }, [filter]);

  const keyExtractor = useCallback((item: CalendarAppointmentListItemProps, index: number) => {
    return `${item.patientName}-${item.dateTime}-${index}`;
  }, []);

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: CALENDAR_LIST_ITEM_HEIGHT + spacing.sm,
      offset: (CALENDAR_LIST_ITEM_HEIGHT + spacing.sm) * index,
      index,
    }),
    [],
  );

  const handleItemPress = useCallback(
    (item: CalendarAppointmentListItemProps) => {
      navigation.navigate('AppointmentDetails', {
        patientName: item.patientName,
        date: item.dateTime.split(',')[0] ?? '30 Aug, 2025',
        time: item.dateTime.split(',')[1]?.trim() ?? '10:30 AM',
        type: item.type === 'video' ? 'Video Call' : item.type === 'voice' ? 'Voice Call' : 'Chat',
        healthProblem: item.condition,
        doctorNotes: 'Follow-up on fever and cough symptoms..',
      });
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: CalendarAppointmentListItemProps }) => (
      <CalendarAppointmentListItem
        {...item}
        onCardPress={() => handleItemPress(item)}
        onActionPress={() => handleItemPress(item)}
      />
    ),
    [handleItemPress],
  );

  const listHeader = useMemo(
    () => (
      <>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search here..."
        />
        <CalendarSummaryRow cards={SUMMARY_CARDS} />
        <CalendarFilterTabs
          value={filter}
          onChange={setFilter}
          onFilterPress={() => {}}
        />
      </>
    ),
    [search, filter],
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScreenContainer style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Appointments</Text>
          <Pressable
            style={styles.headerIcon}
            hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
          >
            <Ionicons
              name="calendar-outline"
              size={24}
              color={colors.textSecondary}
            />
          </Pressable>
        </View>
        <FlatList
          data={data}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ListHeaderComponent={listHeader}
          getItemLayout={getItemLayout}
          windowSize={7}
          initialNumToRender={10}
          maxToRenderPerBatch={8}
          removeClippedSubviews={true}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
        />
      </ScreenContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingTop: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
    paddingHorizontal: 0,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
});
