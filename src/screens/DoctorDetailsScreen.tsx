import React, { useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { NavHeaderWithActions, GradientButton } from '../components';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

const REVIEWS = [
  { id: '1', name: 'Karthik Kumar', rating: 4.5, text: 'Dr. Robert Johnson is the top most Cardiologist specialist in Nanyang Hospital at London. He is available for private consultation.', verified: true },
  { id: '2', name: 'Karthik Kumar', rating: 4.5, text: 'Dr. Robert Johnson is the top most Cardiologist specialist in Nanyang Hospital at London. He is available for private consultation.', verified: true },
];

export type DoctorDetailsRouteParams = { doctorId?: string; doctorName?: string; specialty?: string };

type NavParams = { DoctorDetails: DoctorDetailsRouteParams };

export function DoctorDetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<NavParams, 'DoctorDetails'>>();
  const params = route.params ?? {};
  const doctorName = params.doctorName ?? 'Dr. Robert Johnson';
  const specialty = params.specialty ?? 'Nutritionist';

  const onBack = useCallback(() => navigation.goBack(), [navigation]);
  const onBookAppointment = useCallback(() => {
    (navigation as { navigate: (name: string, p?: object) => void }).navigate('DoctorBooking', {
      doctorId: params.doctorId,
      doctorName,
      specialty,
    });
  }, [navigation, params.doctorId, doctorName, specialty]);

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
      >
        <View style={styles.profileRow}>
          <View style={styles.profileText}>
            <Text style={styles.doctorName}>{doctorName}</Text>
            <Text style={styles.specialty}>{specialty}</Text>
            <View style={styles.statsCard}>
              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>10y+</Text>
                  <Text style={styles.statLabel}>Experience</Text>
                </View>
                <View style={[styles.statItem, styles.statBorder]}>
                  <Text style={styles.statValue}>30k+</Text>
                  <Text style={styles.statLabel}>Patients</Text>
                </View>
                <View style={[styles.statItem, styles.statBorder]}>
                  <Text style={styles.statValue}>12k+</Text>
                  <Text style={styles.statLabel}>Reviews</Text>
                </View>
                <View style={[styles.statItem, styles.statBorder]}>
                  <Text style={styles.statValue}>4.9</Text>
                  <Text style={styles.statLabel}>Rating</Text>
                </View>
              </View>
            </View>
          </View>
          <View style={styles.doctorImageWrap}>
            <View style={styles.doctorImage} />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>About the doctor</Text>
          <Text style={styles.bodyText}>
            Dr. Robert Johnson is the top most Cardiologist specialist in Nanyang Hospital at London. He is available for private consultation.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Education</Text>
          <Text style={styles.bodyText}>
            M.Sc. - Food and Nutrition from ADR-Centric Juridical University.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Ratings & Reviews</Text>
          <View style={styles.ratingSummary}>
            <Text style={styles.ratingValue}>4.6</Text>
            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Ionicons key={i} name="star" size={18} color={colors.accent} />
              ))}
            </View>
            <Text style={styles.ratingCount}>Based on 18.1K Ratings</Text>
          </View>
          {REVIEWS.map((r) => (
            <View key={r.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <View style={styles.reviewAvatar} />
                <View style={styles.reviewMeta}>
                  <View style={styles.reviewNameRow}>
                    <Text style={styles.reviewName}>{r.name}</Text>
                    {r.verified && (
                      <Ionicons name="checkmark-circle" size={16} color={colors.accent} />
                    )}
                  </View>
                  <View style={styles.reviewStars}>
                    <Ionicons name="star" size={12} color={colors.yellow} />
                    <Ionicons name="star" size={12} color={colors.yellow} />
                    <Ionicons name="star" size={12} color={colors.yellow} />
                    <Ionicons name="star" size={12} color={colors.yellow} />
                    <Ionicons name="star-half" size={12} color={colors.yellow} />
                    <Text style={styles.reviewRating}>4.5</Text>
                  </View>
                </View>
              </View>
              <Text style={styles.reviewText}>{r.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.footerSpacer} />
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.bookBtn} onPress={onBookAppointment}>
          <LinearGradient
            colors={[colors.signupBlue, colors.signupBlueDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.bookBtnGradient}
          >
            <Text style={styles.bookBtnText}>Book Appointment</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: 100 },
  profileRow: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
    minHeight: 160,
  },
  profileText: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'flex-end',
  },
  doctorName: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  specialty: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  statsCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...cardShadow,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statBorder: {
    borderLeftWidth: 1,
    borderLeftColor: colors.border,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  statLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  doctorImageWrap: {
    position: 'absolute',
    right: 0,
    top: 0,
    width: 140,
    height: 180,
  },
  doctorImage: {
    width: '100%',
    height: '100%',
    borderRadius: borderRadius.lg,
    backgroundColor: colors.surface,
  },
  card: {
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...cardShadow,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  bodyText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 22,
  },
  ratingSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  ratingValue: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
  },
  starsRow: { flexDirection: 'row', gap: 2 },
  ratingCount: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
  },
  reviewCard: {
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  reviewHeader: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  reviewAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    marginRight: spacing.sm,
  },
  reviewMeta: { flex: 1 },
  reviewNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  reviewName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  reviewStars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: 4,
  },
  reviewRating: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 4,
  },
  reviewText: {
    fontSize: 13,
    color: colors.text,
    lineHeight: 20,
  },
  footerSpacer: { height: 24 },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.md,
    paddingBottom: 34,
    backgroundColor: colors.background,
  },
  bookBtn: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    ...cardShadow,
  },
  bookBtnGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
