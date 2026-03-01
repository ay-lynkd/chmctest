import React, { useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

const HERO_HEIGHT = 220;
const STATS_CARD_OVERLAP = 24;

const LAB_SERVICES = [
  { id: '1', label: 'Blood Test', icon: 'water' as const },
  { id: '2', label: 'Health Checkup', icon: 'heart' as const },
  { id: '3', label: 'MRI Scan', icon: 'scan-outline' as const },
  { id: '4', label: 'Thyroid', icon: 'body' as const },
  { id: '5', label: 'Urine Test', icon: 'flask' as const },
  { id: '6', label: 'ECG (Electrocardiogram)', icon: 'pulse' as const },
  { id: '7', label: '2D Echo', icon: 'easel-outline' as const },
];

const REVIEWS = [
  { id: '1', name: 'Karthik Kumar', rating: 4.5, text: 'Dr. Robert Johnson is the top most Cardiologist specialist in Nanyang Hospital at London. She is available for private consultation.', verified: true },
  { id: '2', name: 'Karthik Kumar', rating: 4.5, text: 'Dr. Robert Johnson is the top most Cardiologist specialist in Nanyang Hospital at London. She is available for private consultation.', verified: true },
];

export type LabDetailsRouteParams = { labId?: string; labName?: string };

type NavParams = { LabDetails: LabDetailsRouteParams };

export function LabDetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<NavParams, 'LabDetails'>>();
  const params = route.params ?? {};
  const labName = params.labName ?? 'Diagnocare Lab & Xray';
  const serviceSubtitle = 'Blood Test Services';

  const onBack = useCallback(() => navigation.goBack(), [navigation]);

  const onBookService = useCallback(() => {
    (navigation as { navigate: (name: string, p?: object) => void }).navigate('BookingForm', {});
  }, [navigation]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroWrap}>
          <View style={styles.heroImageWrap}>
            <View style={styles.heroImagePlaceholder} />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.7)']}
              style={StyleSheet.absoluteFill}
            />
          </View>
          <View style={styles.headerOverlay}>
            <Pressable style={styles.headerBtn} onPress={onBack} hitSlop={12}>
              <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
            </Pressable>
            <Text style={styles.headerTitle}>Lab Details</Text>
            <View style={styles.headerRight}>
              <Pressable style={styles.headerBtn} hitSlop={8}>
                <Ionicons name="heart-outline" size={24} color="#FFFFFF" />
              </Pressable>
              <Pressable style={styles.headerBtn} hitSlop={8}>
                <Ionicons name="share-outline" size={24} color="#FFFFFF" />
              </Pressable>
            </View>
          </View>
          <View style={styles.heroTextWrap}>
            <Text style={styles.heroTitle}>{labName}</Text>
            <Text style={styles.heroSubtitle}>{serviceSubtitle}</Text>
          </View>

          <View style={styles.statsCard}>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>10y+</Text>
                <Text style={styles.statLabel}>Experience</Text>
              </View>
              <View style={[styles.statItem, styles.statBorder]}>
                <Text style={styles.statValue}>10</Text>
                <Text style={styles.statLabel}>Labs</Text>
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

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>About the lab</Text>
          <Text style={styles.aboutText}>
            Our lab offers a wide range of diagnostic services with state-of-the-art automatic analyzers and skilled staff. We provide a comprehensive test menu for accurate and timely results.
          </Text>

          <Text style={styles.sectionTitle}>Services</Text>
          <View style={styles.servicesGrid}>
            {LAB_SERVICES.map((s) => (
              <View key={s.id} style={styles.serviceChip}>
                <Ionicons name={s.icon} size={20} color={colors.primary} />
                <Text style={styles.serviceChipLabel} numberOfLines={1}>{s.label}</Text>
              </View>
            ))}
          </View>
          <Pressable style={styles.viewAllBtn} hitSlop={8}>
            <Text style={styles.viewAllText}>View all</Text>
          </Pressable>

          <Text style={styles.sectionTitle}>Location</Text>
          <View style={styles.mapPlaceholder} />

          <Text style={styles.sectionTitle}>Ratings & Reviews</Text>
          <View style={styles.ratingSummary}>
            <Text style={styles.ratingValue}>4.6</Text>
            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Ionicons key={i} name="star" size={16} color={colors.accent} />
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
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Ionicons key={i} name="star" size={12} color={colors.yellow} />
                    ))}
                  </View>
                </View>
              </View>
              <Text style={styles.reviewText}>{r.text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.bookBtn} onPress={onBookService}>
          <LinearGradient
            colors={[colors.signupBlue, colors.signupBlueDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.bookBtnGradient}
          >
            <Text style={styles.bookBtnText}>Book Service</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 100 },
  heroWrap: {
    height: HERO_HEIGHT + STATS_CARD_OVERLAP,
    marginBottom: STATS_CARD_OVERLAP,
  },
  heroImageWrap: {
    ...StyleSheet.absoluteFillObject,
    height: HERO_HEIGHT,
  },
  heroImagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.textSecondary,
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: spacing.sm,
  },
  headerBtn: { padding: spacing.xs },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerRight: { flexDirection: 'row', gap: 4 },
  heroTextWrap: {
    position: 'absolute',
    bottom: STATS_CARD_OVERLAP + 40,
    left: spacing.md,
    right: spacing.md,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
  },
  statsCard: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.95)',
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
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  aboutText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 22,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  serviceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  serviceChipLabel: {
    fontSize: 12,
    color: colors.text,
    maxWidth: 120,
  },
  viewAllBtn: {
    alignSelf: 'center',
    marginTop: spacing.sm,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
  },
  mapPlaceholder: {
    height: 140,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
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
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...cardShadow,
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
  reviewMeta: { flex: 1, minWidth: 0 },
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
  reviewStars: { flexDirection: 'row', gap: 2, marginTop: 2 },
  reviewText: {
    fontSize: 13,
    color: colors.text,
    lineHeight: 20,
  },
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
