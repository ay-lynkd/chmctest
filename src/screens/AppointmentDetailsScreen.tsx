import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { PatientInfoCard, DetailCard, HealthRecordItem } from '../components';
import { colors, spacing, typography } from '../theme/constants';

export type AppointmentDetailsRouteParams = {
  patientName: string;
  patientId?: string;
  age?: string;
  gender?: string;
  date?: string;
  time?: string;
  type?: string;
  healthProblem?: string;
  doctorNotes?: string;
  avatarUri?: string | null;
};

export function AppointmentDetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<{ AppointmentDetails: AppointmentDetailsRouteParams }, 'AppointmentDetails'>>();
  const routeParams = route.params ?? {};
  const params: AppointmentDetailsRouteParams = {
    patientName: routeParams?.patientName ?? 'Ranveer Singh',
    patientId: routeParams?.patientId ?? '#PT10987',
    age: routeParams?.age ?? '32',
    gender: routeParams?.gender ?? 'Male',
    date: routeParams?.date ?? '30 Aug, 2025',
    time: routeParams?.time ?? '10:30 AM',
    type: routeParams?.type ?? 'Chat',
    avatarUri: routeParams?.avatarUri ?? null,
    healthProblem:
      routeParams?.healthProblem ?? 'Getting Heavy Fever from last night',
    doctorNotes:
      routeParams?.doctorNotes ?? 'Follow-up on fever and cough symptoms..',
  };

  const healthRecords = [
    { filename: 'Reports.PDF', date: '12 Mar 2025', type: 'pdf' as const },
    { filename: 'Reports.PDF', date: '12 Mar 2025', type: 'pdf' as const },
    { filename: 'Xray.png', date: '12 Mar 2025', type: 'image' as const },
  ];

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.navBar}>
        <Pressable
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.navTitle}>Appointment Details</Text>
        <View style={styles.navRight} />
      </View>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <PatientInfoCard
          patientName={params.patientName}
          age={params.age}
          gender={params.gender}
          patientId={params.patientId}
          avatarUri={params.avatarUri}
          onChatPress={() => {}}
          onCallPress={() => {}}
          onVideoPress={() => {}}
        />
        <DetailCard title="Appointment Info">
          <View style={styles.infoRowWrap}>
            <View style={styles.infoRow}>
              <Ionicons name="calendar-outline" size={18} color={colors.chartLine} />
              <Text style={styles.infoText}>Date: {params.date}</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="time-outline" size={18} color={colors.chartLine} />
              <Text style={styles.infoText}>Time: {params.time}</Text>
            </View>
          </View>
          <View style={[styles.infoRow, { marginTop: 8 }]}>
            <Ionicons name="chatbubble-outline" size={18} color={colors.chartLine} />
            <Text style={styles.infoText}>Type: {params.type}</Text>
          </View>
        </DetailCard>
        <DetailCard title="Health Problem">
          <Text style={styles.bodyText}>{params.healthProblem}</Text>
        </DetailCard>
        <DetailCard title="Doctor Notes">
          <Text style={styles.bodyText}>{params.doctorNotes}</Text>
        </DetailCard>
        <DetailCard title="Health Records">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.recordsScroll}
          >
            {healthRecords.map((rec, i) => (
              <HealthRecordItem
                key={`${rec.filename}-${i}`}
                filename={rec.filename}
                date={rec.date}
                type={rec.type}
              />
            ))}
          </ScrollView>
        </DetailCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surfaceCard,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: {
    padding: spacing.xs,
    minWidth: 44,
  },
  navTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  navRight: {
    minWidth: 44,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  infoRowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  bodyText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  recordsScroll: {
    paddingRight: spacing.md,
  },
});
