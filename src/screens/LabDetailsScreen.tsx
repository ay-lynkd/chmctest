import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HERO_HEIGHT = 260;

const LAB_SERVICES = [
  { id: '1', label: 'Blood Test', color: '#E8D4FF' },
  { id: '2', label: 'Health Checkup', color: '#FFD4D4' },
  { id: '3', label: 'MRI Scan', color: '#D4E8FF' },
  { id: '4', label: 'Thyroid', color: '#FFD4E8' },
  { id: '5', label: 'Urine Test', color: '#D4FFE8' },
  { id: '6', label: 'ECG (Electrocardiogram)', color: '#D4E8FF' },
  { id: '7', label: '2D Echo', color: '#E8FFD4' },
];

const REVIEWS = [
  {
    id: '1',
    name: 'Karthik Kumar',
    rating: 4.5,
    avatarUri: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: 'Dr. Robert Johnson is the top most Cardiologist specialist in Nanyang Hospital at London. She is available for private consultation.',
    verified: true,
  },
  {
    id: '2',
    name: 'Karthik Kumar',
    rating: 4.5,
    avatarUri: 'https://randomuser.me/api/portraits/men/45.jpg',
    text: 'Dr. Robert Johnson is the top most Cardiologist specialist in Nanyang Hospital at London. She is available for private consultation.',
    verified: true,
  },
];

export type LabDetailsRouteParams = { labId?: string; labName?: string };

type NavParams = { LabDetails: LabDetailsRouteParams };

function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Ionicons
          key={i}
          name={i <= Math.floor(rating) ? 'star' : rating >= i - 0.5 ? 'star-half' : 'star-outline'}
          size={size}
          color="#F5A623"
        />
      ))}
    </View>
  );
}

export function LabDetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<NavParams, 'LabDetails'>>();
  const params = route.params ?? {};
  const labName = params.labName ?? 'Diagnocare\nLab & Xray';
  const serviceSubtitle = 'Blood Test Services';
  const [showAllServices, setShowAllServices] = useState(false);

  const onBack = useCallback(() => navigation.goBack(), [navigation]);

  const onBookService = useCallback(() => {
    (navigation as any).navigate('SelectServices');
  }, [navigation]);

  const visibleServices = showAllServices ? LAB_SERVICES : LAB_SERVICES.slice(0, 7);

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero image with overlay */}
        <View style={styles.heroWrap}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1631549916768-4a9e8722647a?w=800&h=600&fit=crop' }}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.15)', 'rgba(0,0,0,0.7)']}
            style={StyleSheet.absoluteFill}
          />

          {/* Header overlay */}
          <SafeAreaView style={styles.headerOverlay} edges={['top']}>
            <Pressable style={styles.headerBtn} onPress={onBack} hitSlop={12}>
              <Ionicons name="chevron-back" size={24} color="#FFFFFF" />
            </Pressable>
            <Text style={styles.headerTitle}>Lab Details</Text>
            <View style={styles.headerRight}>
              <Pressable style={styles.headerBtn} hitSlop={8}>
                <Ionicons name="heart-outline" size={22} color="#FFFFFF" />
              </Pressable>
              <Pressable style={styles.headerBtn} hitSlop={8}>
                <Ionicons name="share-outline" size={22} color="#FFFFFF" />
              </Pressable>
            </View>
          </SafeAreaView>

          {/* Hero text */}
          <View style={styles.heroTextWrap}>
            <Text style={styles.heroTitle}>{labName}</Text>
            <Text style={styles.heroSubtitle}>{serviceSubtitle}</Text>
          </View>
        </View>

        {/* Stats card */}
        <View style={styles.statsCard}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>10y+</Text>
              <Text style={styles.statLabel}>Experience</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>10</Text>
              <Text style={styles.statLabel}>Labs</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>12k+</Text>
              <Text style={styles.statLabel}>Reviews</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>4.9</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>About the lab</Text>
          <Text style={styles.aboutText}>
            Our lab services offerings encompass a wide range of investigations from routine tests to highly specialized ones. We have top of the line fully automatic analyzers and a team of highly skilled and trained technical staff to undertake these investigations. Krsnaa offers a comprehensive test menu covering the key disciplines of conventional lab services.
          </Text>

          <Text style={styles.sectionTitle}>Services</Text>
          <View style={styles.servicesGrid}>
            {visibleServices.map((s) => (
              <View key={s.id} style={styles.serviceChip}>
                <View style={[styles.serviceDot, { backgroundColor: s.color }]} />
                <Text style={styles.serviceChipLabel}>{s.label}</Text>
              </View>
            ))}
          </View>
          <Pressable
            style={styles.viewAllBtn}
            onPress={() => setShowAllServices(!showAllServices)}
            hitSlop={8}
          >
            <Text style={styles.viewAllText}>View all</Text>
          </Pressable>

          {/* Divider */}
          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Location</Text>
          <View style={styles.mapCard}>
            <Image
              source={{ uri: 'https://maps.googleapis.com/maps/api/staticmap?center=12.84,77.66&zoom=14&size=600x300&maptype=roadmap&key=placeholder' }}
              style={styles.mapImage}
              resizeMode="cover"
            />
            <View style={styles.mapPlaceholderOverlay}>
              <Ionicons name="location" size={36} color={colors.error} />
              <Text style={styles.mapPlaceholderText}>Map View</Text>
            </View>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Ratings & Reviews</Text>
          <View style={styles.ratingSummary}>
            <Text style={styles.ratingBig}>4.6</Text>
            <View style={styles.ratingSummaryRight}>
              <Stars rating={4.6} size={22} />
              <Text style={styles.ratingCount}>Based on 18.1K Ratings</Text>
            </View>
          </View>

          {REVIEWS.map((review) => (
            <View key={review.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                <Image
                  source={{ uri: review.avatarUri }}
                  style={styles.reviewAvatar}
                  resizeMode="cover"
                />
                <View style={styles.reviewMeta}>
                  <View style={styles.reviewNameRow}>
                    <Text style={styles.reviewName}>{review.name}</Text>
                    {review.verified && (
                      <Ionicons name="checkmark-circle" size={16} color="#00BD89" />
                    )}
                  </View>
                  <View style={styles.reviewStarsRow}>
                    <Stars rating={review.rating} size={13} />
                    <Text style={styles.reviewRatingText}>{review.rating}</Text>
                  </View>
                </View>
              </View>
              <Text style={styles.reviewText}>{review.text}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Book Service CTA */}
      <View style={styles.footer}>
        <Pressable style={styles.bookBtnWrapper} onPress={onBookService}>
          <LinearGradient
            colors={['#7CB8FF', '#4D89FD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.bookBtnGradient}
          >
            <Text style={styles.bookBtnText}>Book Service</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 40 },

  heroWrap: {
    height: HERO_HEIGHT,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  headerBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerRight: { flexDirection: 'row', gap: 4 },
  heroTextWrap: {
    position: 'absolute',
    bottom: 20,
    left: spacing.lg,
    right: spacing.lg,
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 32,
    letterSpacing: -0.3,
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
    fontWeight: '500',
  },

  statsCard: {
    marginHorizontal: spacing.lg,
    marginTop: -28,
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    paddingVertical: 16,
    paddingHorizontal: spacing.md,
    ...cardShadow,
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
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
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#E5E5E5',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A2E',
    letterSpacing: -0.3,
  },
  statLabel: {
    fontSize: 12,
    color: '#8A8AA0',
    marginTop: 2,
  },

  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: spacing.sm,
    marginTop: spacing.md,
    letterSpacing: -0.2,
  },
  aboutText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 24,
    textAlign: 'justify',
  },

  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  serviceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: '#E8ECF0',
  },
  serviceDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  serviceChipLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1A1A2E',
  },
  viewAllBtn: {
    alignSelf: 'center',
    marginTop: 16,
    borderWidth: 1.5,
    borderColor: '#E0E5F0',
    borderRadius: borderRadius.full,
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A2E',
  },

  divider: {
    height: 1,
    backgroundColor: '#E8ECF0',
    marginVertical: spacing.md,
  },

  mapCard: {
    height: 160,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: '#E8EDF5',
    position: 'relative',
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  mapPlaceholderOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(232,237,245,0.9)',
  },
  mapPlaceholderText: {
    fontSize: 14,
    color: '#8A8AA0',
    marginTop: 4,
    fontWeight: '500',
  },

  ratingSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: spacing.md,
  },
  ratingBig: {
    fontSize: 44,
    fontWeight: '800',
    color: '#1A1A2E',
    letterSpacing: -1,
  },
  ratingSummaryRight: {
    gap: 4,
  },
  ratingCount: {
    fontSize: 12,
    color: '#8A8AA0',
    marginTop: 4,
  },

  reviewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    padding: 14,
    marginBottom: 12,
    ...cardShadow,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
  reviewAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#E8EDF5',
  },
  reviewMeta: {
    flex: 1,
    gap: 4,
  },
  reviewNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  reviewName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  reviewStarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  reviewRatingText: {
    fontSize: 12,
    color: '#8A8AA0',
    marginLeft: 2,
  },
  reviewText: {
    fontSize: 13,
    color: '#4B5563',
    lineHeight: 20,
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.lg,
    paddingBottom: 34,
    paddingTop: 12,
    backgroundColor: 'transparent',
  },
  bookBtnWrapper: {
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    shadowColor: '#4D89FD',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  bookBtnGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.full,
  },
  bookBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
});
