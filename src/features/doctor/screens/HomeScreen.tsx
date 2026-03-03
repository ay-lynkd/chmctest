import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  ScreenContainer,
  Header,
  SearchBar,
  QuickActionsSection,
  TimeFilterSegments,
  SummaryCardsRow,
  AppointmentsChart,
  UpcomingAppointmentsSection,
} from '../../../components';
import type { TimeFilterOption } from '../../../components';
import { colors, spacing } from '../../../theme/constants';

const CHART_LABELS = ['Mon 10', 'Tues 11', 'Weds 12', 'Thurs 13', 'Fri 14', 'Sat 15'];
const CHART_DATA = [180, 220, 190, 210, 238, 200];

const MOCK_APPOINTMENTS = [
  {
    patientName: 'Ranveer Singh',
    condition: 'Fever and Cough & Body Pains',
    type: 'video' as const,
    dateTime: '25 Aug, 10:30 am',
    avatarUri: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    patientName: 'Keerthi Singh',
    condition: 'General Checkup',
    type: 'voice' as const,
    dateTime: '25 Aug, 11:00 am',
    avatarUri: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    patientName: 'Rakesh Kumar',
    condition: 'Follow-up',
    type: 'chat' as const,
    dateTime: '25 Aug, 2:00 pm',
    avatarUri: 'https://randomuser.me/api/portraits/men/67.jpg',
  },
  {
    patientName: 'Dumbledore',
    condition: 'Consultation',
    type: 'voice' as const,
    dateTime: '26 Aug, 9:00 am',
    avatarUri: 'https://randomuser.me/api/portraits/men/55.jpg',
  },
  {
    patientName: 'Uday',
    condition: 'Video Consultation',
    type: 'video' as const,
    dateTime: '26 Aug, 3:30 pm',
    avatarUri: 'https://randomuser.me/api/portraits/men/41.jpg',
  },
  {
    patientName: 'Sreekanth',
    condition: 'Chat Support',
    type: 'chat' as const,
    dateTime: '27 Aug, 11:00 am',
    avatarUri: 'https://randomuser.me/api/portraits/men/22.jpg',
  },
];

export function HomeScreen() {
  const [search, setSearch] = useState('');
  const [timeFilter, setTimeFilter] = useState<TimeFilterOption>('today');

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScreenContainer style={styles.container}>
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        >
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Header
              greeting="Morning, Miya"
              subtitle="Feeling Happy Today"
              notificationCount={10}
            />
            <SearchBar
              value={search}
              onChangeText={setSearch}
              placeholder="Search here..."
              style={{ marginVertical: 0 }}
            />
            <QuickActionsSection />
            <TimeFilterSegments value={timeFilter} onChange={setTimeFilter} />
            <SummaryCardsRow
              left={{
                title: 'Appointments',
                value: '238',
                trend: { label: '4.3% Down from yesterday', direction: 'down' },
                icon: (
                  <View style={[styles.cardIcon, { backgroundColor: '#E8F0FF' }]}>
                    <Ionicons name="calendar" size={22} color="#4C6EF5" />
                  </View>
                ),
              }}
              right={{
                title: 'Wallet Balance',
                value: '₹49,000',
                trend: { label: '4.3% Up from yesterday', direction: 'up' },
                icon: (
                  <View style={[styles.cardIcon, { backgroundColor: '#EDE0FF' }]}>
                    <Ionicons name="wallet" size={22} color="#9B59B6" />
                  </View>
                ),
              }}
            />
            <AppointmentsChart
              title="Today Appointments"
              labels={CHART_LABELS}
              data={CHART_DATA}
              highlightIndex={4}
              highlightLabel="238 Today Appointments"
            />
            <UpcomingAppointmentsSection appointments={MOCK_APPOINTMENTS} />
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
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.lg,
  },
  cardIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

