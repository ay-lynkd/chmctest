import React, { useState, useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Pressable, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import {
  NavHeaderWithActions,
  ConsultationTypeSelector,
  DateCard,
  TimeSlotButton,
  GradientButton,
} from '../components';
import type { ConsultationType } from '../components/ConsultationTypeSelector';
import { colors, spacing } from '../theme/constants';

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

export type DoctorBookingRouteParams = { doctorId?: string; doctorName?: string; specialty?: string };

type NavParams = { DoctorBooking: DoctorBookingRouteParams };

export function DoctorBookingScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<NavParams, 'DoctorBooking'>>();
  const [consultationType, setConsultationType] = useState<ConsultationType>('chat');
  const [selectedDateId, setSelectedDateId] = useState('9');
  const [selectedTime, setSelectedTime] = useState('12:00PM');
  const [notes, setNotes] = useState('');
  const [attachModalVisible, setAttachModalVisible] = useState(false);

  const onBack = useCallback(() => navigation.goBack(), [navigation]);

  const onProceedToPay = useCallback(() => {
    const tabNav = navigation.getParent()?.getParent();
    if (tabNav) {
      (tabNav as { navigate: (name: string, params?: object) => void }).navigate('Cart', {
        screen: 'Payment',
      });
    }
    navigation.goBack();
  }, [navigation]);

  const timeChunked = useMemo(() => {
    const rows: string[][] = [];
    for (let i = 0; i < TIME_SLOTS.length; i += 4) {
      rows.push(TIME_SLOTS.slice(i, i + 4));
    }
    return rows;
  }, []);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeaderWithActions
        title="Doctor Details"
        onBack={onBack}
        onHeartPress={() => {}}
        onSharePress={() => {}}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionTitle}>Select Consultation type</Text>
        <ConsultationTypeSelector
          value={consultationType}
          onChange={setConsultationType}
          price="INR 2000"
        />

        <View style={styles.dateHeader}>
          <Text style={styles.sectionTitle}>Pick Date</Text>
          <Pressable hitSlop={8}>
            <Ionicons name="calendar-outline" size={22} color={colors.textSecondary} />
          </Pressable>
        </View>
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
        </ScrollView>

        <Text style={styles.sectionTitle}>Pick Time</Text>
        <View style={styles.timeGrid}>
          {timeChunked.map((row, rowIdx) => (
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

        <Text style={styles.sectionTitle}>Notes to the doctor</Text>
        <View style={styles.notesWrap}>
          <TextInput
            style={styles.notesInput}
            placeholder="Write notes here"
            placeholderTextColor={colors.textMuted}
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
          />
          <Pressable
            style={styles.attachBtn}
            onPress={() => setAttachModalVisible(true)}
            hitSlop={8}
          >
            <Ionicons name="attach" size={22} color={colors.textMuted} />
          </Pressable>
        </View>

        <Modal visible={attachModalVisible} transparent animationType="fade">
          <Pressable style={styles.modalOverlay} onPress={() => setAttachModalVisible(false)}>
            <View style={styles.modalContent}>
              <Pressable
                style={styles.modalOption}
                onPress={() => setAttachModalVisible(false)}
                hitSlop={8}
              >
                <View style={styles.modalOptionIcon}>
                  <Ionicons name="images" size={24} color={colors.primary} />
                </View>
                <Text style={styles.modalOptionLabel}>Gallery</Text>
              </Pressable>
              <Pressable
                style={styles.modalOption}
                onPress={() => setAttachModalVisible(false)}
                hitSlop={8}
              >
                <View style={styles.modalOptionIcon}>
                  <Ionicons name="document-text" size={24} color={colors.primary} />
                </View>
                <Text style={styles.modalOptionLabel}>Document</Text>
              </Pressable>
            </View>
          </Pressable>
        </Modal>

        <GradientButton label="Proceed to Pay" onPress={onProceedToPay} />
        <View style={styles.footerSpacer} />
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
  dateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: spacing.sm,
  },
  timeGrid: { gap: spacing.sm },
  timeRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  notesWrap: {
    position: 'relative',
    marginBottom: spacing.sm,
  },
  notesInput: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
    paddingRight: 48,
    fontSize: 15,
    color: colors.text,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  attachBtn: {
    position: 'absolute',
    right: spacing.sm,
    top: spacing.sm,
    padding: spacing.xs,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modalContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.lg,
  },
  modalOption: {
    alignItems: 'center',
  },
  modalOptionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.surfaceCard,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  modalOptionLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text,
  },
  footerSpacer: { height: 40 },
});
