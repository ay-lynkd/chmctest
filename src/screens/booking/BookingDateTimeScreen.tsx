import React, { useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { NavHeader, GradientButton, DateCard, TimeSlotButton, DocumentUpload, ServiceTypeToggle } from '../../components';
import type { ServiceType } from '../../components/ServiceTypeToggle';
import { colors, spacing } from '../../theme/constants';

const DATES = [
  { id: '7', dayNum: '7', dayName: 'Sun' },
  { id: '8', dayNum: '8', dayName: 'Mon' },
  { id: '9', dayNum: '9', dayName: 'Tue' },
  { id: '10', dayNum: '10', dayName: 'Wed' },
  { id: '11', dayNum: '11', dayName: 'Thu' },
  { id: '12', dayNum: '12', dayName: 'Thu' },
];

const TIME_SLOTS = [
  '11:00AM', '12:00PM', '01:00PM', '02:00PM', '03:00PM', '04:00PM',
  '05:00PM', '06:00PM', '07:00PM', '08:00PM', '08:30PM', '09:00PM',
];

export function BookingDateTimeScreen() {
  const navigation = useNavigation();
  const [selectedDateId, setSelectedDateId] = React.useState('9');
  const [selectedTime, setSelectedTime] = React.useState('12:00PM');
  const [serviceType, setServiceType] = React.useState<ServiceType>('in_home');

  const onBack = () => navigation.goBack();

  const onProceedPay = useCallback(() => {
    const parent = navigation.getParent();
    const state = parent?.getState() as any;
    const hasCartTab = state?.routeNames?.includes?.('Cart');

    if (hasCartTab) {
      parent?.navigate('Cart', { screen: 'Payment' });
      return;
    }

    // Fallback: if we can't find a Cart tab yet, keep existing behaviour
    navigation.goBack();
  }, [navigation]);

  const timeSlotsChunked = useMemo(() => {
    const rows: string[][] = [];
    for (let i = 0; i < TIME_SLOTS.length; i += 3) {
      rows.push(TIME_SLOTS.slice(i, i + 3));
    }
    return rows;
  }, []);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Booking Service" onBack={onBack} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionTitle}>Pick Date</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.dateRow}
        >
          {DATES.map((d) => (
            <DateCard
              key={d.id}
              dayNum={d.dayNum}
              dayName={d.dayName}
              selected={selectedDateId === d.id}
              onPress={() => setSelectedDateId(d.id)}
            />
          ))}
          <View style={styles.calendarIconWrap}>
            <Ionicons name="calendar-outline" size={24} color={colors.textSecondary} />
          </View>
        </ScrollView>

        <Text style={styles.sectionTitle}>Pick Time</Text>
        <View style={styles.timeGrid}>
          {timeSlotsChunked.map((row, rowIdx) => (
            <View key={rowIdx} style={styles.timeRow}>
              {row.map((slot) => (
                <TimeSlotButton
                  key={slot}
                  label={slot}
                  selected={selectedTime === slot}
                  onPress={() => setSelectedTime(slot)}
                />
              ))}
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Documents</Text>
        <DocumentUpload />

        <Text style={styles.sectionTitle}>Choose Service</Text>
        <ServiceTypeToggle value={serviceType} onChange={setServiceType} />

        <GradientButton label="Proceed Pay" onPress={onProceedPay} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: spacing.xl },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: spacing.sm,
  },
  calendarIconWrap: {
    marginLeft: spacing.sm,
    padding: spacing.sm,
  },
  timeGrid: {
    gap: spacing.sm,
  },
  timeRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
});
