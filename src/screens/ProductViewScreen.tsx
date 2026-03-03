import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing } from '../theme/constants';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ─── Static content ───────────────────────────────────────────────────────────
const DESCRIPTION =
  'Cystone Tablet supports urinary tract health and wellness. The ingredients of Cystone Tablet have diuretic, pH-normalizing, antimicrobial, anti-adherent, anti-inflammatory, spasmolytic, antioxidant, and tonic properties.';

const NUTRITIONAL =
  'Cystone Tablet is not known to have any significant adverse reaction or serious adverse event if taken per the prescribed dosage.';

const REVIEWS = [
  {
    id: '1',
    name: 'Karthik Kumar',
    rating: 4.5,
    avatarUri: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: 'Dr. Robert Johnson is the top most Cardiologist specialist in Nanyang Hospotalat London. She is available for private consultation.',
  },
  {
    id: '2',
    name: 'Karthik Kumar',
    rating: 4.5,
    avatarUri: 'https://randomuser.me/api/portraits/men/45.jpg',
    text: 'Dr. Robert Johnson is the top most Cardiologist specialist in Nanyang Hospotalat London. She is available for private consultation.',
  },
];

// ─── Star renderer ────────────────────────────────────────────────────────────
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

// ─── Screen ───────────────────────────────────────────────────────────────────
export function ProductViewScreen() {
  const navigation = useNavigation();
  const [quantity, setQuantity] = useState(2);
  const [activeSlide, setActiveSlide] = useState(0);

  const onBack = useCallback(() => navigation.goBack(), [navigation]);
  const onAddToCart = useCallback(() => {
    const root = (navigation as any).getParent?.();
    if (root) {
      root.navigate('Cart');
    }
  }, [navigation]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>

      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} onPress={onBack} activeOpacity={0.7}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Product View</Text>
        <TouchableOpacity style={styles.headerBtn} activeOpacity={0.7}>
          <Ionicons name="share-social-outline" size={22} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* ── Product image card ── */}
        <View style={styles.imageCard}>
          {/* Placeholder — replace with actual product image */}
          <View style={styles.imagePlaceholder}>
            <Ionicons name="medical-outline" size={80} color="#C0CDE0" />
          </View>
          {/* Slide dots */}
          <View style={styles.dots}>
            {[0, 1, 2, 3].map((i) => (
              <View
                key={i}
                style={[styles.dot, i === activeSlide && styles.dotActive]}
              />
            ))}
          </View>
        </View>

        {/* ── Rating row ── */}
        <View style={styles.ratingRow}>
          <Stars rating={4.5} size={16} />
          <Text style={styles.ratingText}>4.5 (2,495 reviews)</Text>
        </View>

        {/* ── Product name + qty stepper ── */}
        <View style={styles.nameRow}>
          <Text style={styles.productName} numberOfLines={2}>
            Himalaya Cystone – Himalaya Wellness
          </Text>
          {/* Qty stepper */}
          <View style={styles.qtyWrap}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              activeOpacity={0.7}
            >
              <Text style={styles.qtyBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.qtyValue}>{quantity}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQuantity((q) => q + 1)}
              activeOpacity={0.7}
            >
              <Text style={styles.qtyBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Price ── */}
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹300</Text>
          <Text style={styles.originalPrice}>₹600</Text>
        </View>
        <Text style={styles.taxNote}>
          Inclusive of all taxes. Shipping calculated at checkout.
        </Text>

        {/* ── Description ── */}
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.bodyText}>{DESCRIPTION}</Text>

        {/* ── Nutritional facts ── */}
        <Text style={styles.sectionTitle}>Nutritional facts</Text>
        <Text style={styles.bodyText}>{NUTRITIONAL}</Text>

        {/* ── Ratings & Reviews ── */}
        <Text style={styles.sectionTitle}>Ratings & Reviews</Text>

        {/* Summary row */}
        <View style={styles.ratingSummary}>
          <Text style={styles.ratingBig}>4.6</Text>
          <View style={styles.ratingSummaryRight}>
            <Stars rating={4.5} size={22} />
            <Text style={styles.ratingCount}>Based on 18.1K Ratings</Text>
          </View>
        </View>

        {/* Review cards */}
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
                  <Ionicons name="checkmark-circle" size={16} color="#00BD89" />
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

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* ── Add to Cart CTA ── */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.addBtnWrapper}
          onPress={onAddToCart}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={['#7CB8FF', '#4D89FD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.addBtn}
          >
            <Text style={styles.addBtnText}>Add to Cart</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  // ── Header ────────────────────────────────────────────────────────────────
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: '#F5F6FA',    // matches screen — no border line
  },
  headerBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
  },

  // ── Scroll ────────────────────────────────────────────────────────────────
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },

  // ── Image card ────────────────────────────────────────────────────────────
  imageCard: {
    backgroundColor: '#EEF3FF',    // soft blue-grey matching Figma
    borderRadius: 20,
    marginBottom: 16,
    paddingVertical: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 3,
  },
  imagePlaceholder: {
    width: SCREEN_WIDTH - 80,
    height: SCREEN_WIDTH - 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#C8D5E8',
  },
  dotActive: {
    width: 24,
    backgroundColor: '#4D89FD',
  },

  // ── Rating ────────────────────────────────────────────────────────────────
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  ratingText: {
    fontSize: 13,
    color: '#8A8AA0',
  },

  // ── Name + stepper ────────────────────────────────────────────────────────
  nameRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 8,
  },
  productName: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A2E',
    letterSpacing: -0.3,
    lineHeight: 28,
  },
  qtyWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#E0E5F0',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    marginTop: 4,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    fontSize: 20,
    fontWeight: '500',
    color: '#1A1A2E',
  },
  qtyValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A2E',
    minWidth: 28,
    textAlign: 'center',
  },

  // ── Price ─────────────────────────────────────────────────────────────────
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  price: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A2E',
  },
  originalPrice: {
    fontSize: 15,
    color: '#B0B0C0',
    textDecorationLine: 'line-through',
  },
  taxNote: {
    fontSize: 12,
    color: '#8A8AA0',
    marginBottom: 20,
  },

  // ── Sections ──────────────────────────────────────────────────────────────
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 8,
    marginTop: 4,
    letterSpacing: -0.2,
  },
  bodyText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 22,
    marginBottom: 16,
  },

  // ── Rating summary ────────────────────────────────────────────────────────
  ratingSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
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

  // ── Review card ───────────────────────────────────────────────────────────
  reviewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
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

  // ── Footer CTA ────────────────────────────────────────────────────────────
  footer: {
    paddingHorizontal: spacing.md,
    paddingBottom: 34,
    paddingTop: 12,
    backgroundColor: '#F5F6FA',
  },
  addBtnWrapper: {
    borderRadius: 50,
    overflow: 'hidden',
    shadowColor: '#4D89FD',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  addBtn: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
  },
  addBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
});