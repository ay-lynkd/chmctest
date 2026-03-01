import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IMAGE_SIZE = SCREEN_WIDTH - spacing.md * 2;

const DESCRIPTION =
  'Cystone Tablet supports urinary tract health and wellness. The ingredients of Cystone Tablet have diuretic, pH-normalizing, antimicrobial, anti-adherent, anti-inflammatory, spasmolytic, antioxidant, and tonic properties.';

const NUTRITIONAL =
  'Cystone Tablet is not known to have any significant adverse reaction or serious adverse event if taken per the prescribed dosage.';

const REVIEW = {
  name: 'Karthik Kumar',
  rating: 4.5,
  text: 'Dr. Robert Johnson is the top most Cardiologist specialist in Nanyang Hospital at London. She is available for private consultation.',
};

export function ProductViewScreen() {
  const navigation = useNavigation();
  const [quantity, setQuantity] = useState(2);

  const onBack = useCallback(() => navigation.goBack(), [navigation]);
  const onAddToCart = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={onBack} hitSlop={12}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Product View</Text>
        <Pressable style={styles.headerRight} hitSlop={8}>
          <Ionicons name="share-social" size={22} color={colors.text} />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.imageWrap}>
          <View style={styles.productImage} />
          <View style={styles.dots}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={16} color={colors.yellow} />
          <Ionicons name="star" size={16} color={colors.yellow} />
          <Ionicons name="star" size={16} color={colors.yellow} />
          <Ionicons name="star" size={16} color={colors.yellow} />
          <Ionicons name="star-half" size={16} color={colors.yellow} />
          <Text style={styles.ratingText}>4.5 (2,495 reviews)</Text>
        </View>

        <Text style={styles.productName}>Himalaya Cystone - Himalaya Wellness</Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>₹300</Text>
          <Text style={styles.originalPrice}>₹600</Text>
          <View style={styles.qtyWrap}>
            <Pressable
              style={styles.qtyBtn}
              onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              hitSlop={8}
            >
              <Text style={styles.qtyBtnText}>−</Text>
            </Pressable>
            <Text style={styles.qtyValue}>{quantity}</Text>
            <Pressable
              style={styles.qtyBtn}
              onPress={() => setQuantity((q) => q + 1)}
              hitSlop={8}
            >
              <Text style={styles.qtyBtnText}>+</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.taxNote}>Inclusive of all taxes. Shipping calculated at checkout.</Text>

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.bodyText}>{DESCRIPTION}</Text>

        <Text style={styles.sectionTitle}>Nutritional facts</Text>
        <Text style={styles.bodyText}>{NUTRITIONAL}</Text>

        <Text style={styles.sectionTitle}>Ratings & Reviews</Text>
        <View style={styles.ratingSummary}>
          <Text style={styles.ratingValue}>4.6</Text>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((i) => (
              <Ionicons key={i} name="star" size={20} color={colors.accent} />
            ))}
          </View>
          <Text style={styles.ratingCount}>Based on 18.1K Ratings</Text>
        </View>
        <View style={styles.reviewCard}>
          <View style={styles.reviewHeader}>
            <View style={styles.reviewAvatar} />
            <View style={styles.reviewMeta}>
              <View style={styles.reviewNameRow}>
                <Text style={styles.reviewName}>{REVIEW.name}</Text>
                <Ionicons name="checkmark-circle" size={16} color={colors.accent} />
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
          <Text style={styles.reviewText}>{REVIEW.text}</Text>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.addBtn} onPress={onAddToCart}>
          <LinearGradient
            colors={[colors.signupBlue, colors.signupBlueDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.addBtnGradient}
          >
            <Text style={styles.addBtnText}>Add to Cart</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surfaceCard,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: { padding: spacing.xs },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  headerRight: { padding: spacing.xs },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: spacing.xl },
  imageWrap: {
    marginBottom: spacing.md,
  },
  productImage: {
    width: '100%',
    height: IMAGE_SIZE * 0.9,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.surface,
    ...cardShadow,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  dotActive: {
    backgroundColor: colors.primary,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: spacing.sm,
  },
  ratingText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  productName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: 4,
  },
  price: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  originalPrice: {
    fontSize: 14,
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  qtyWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surfaceCard,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: { fontSize: 18, fontWeight: '600', color: colors.text },
  qtyValue: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    minWidth: 28,
    textAlign: 'center',
  },
  taxNote: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  bodyText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 22,
    marginBottom: spacing.sm,
  },
  ratingSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  ratingValue: {
    fontSize: 28,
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
  bottomSpacer: { height: 80 },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.md,
    paddingBottom: 34,
    backgroundColor: colors.background,
  },
  addBtn: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    ...cardShadow,
  },
  addBtnGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
