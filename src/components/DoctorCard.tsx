import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/constants';

export type DoctorCardProps = {
  name: string;
  specialty: string;
  hospital: string;
  rating: string;
  hours: string;
  avatarUri?: string | null;
  onBook?: () => void;
  onView?: () => void;
};

export const DoctorCard = React.memo(function DoctorCard({
  name,
  specialty,
  hospital,
  rating,
  hours,
  avatarUri = null,
  onBook,
  onView,
}: DoctorCardProps) {
  return (
    <View style={styles.card}>

      {/* Left: inset image with rounded corners */}
      <View style={styles.imageContainer}>
        {avatarUri ? (
          <Image
            source={{ uri: avatarUri }}
            style={styles.avatarImage}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Ionicons name="person" size={36} color="#B0B8CC" />
          </View>
        )}
      </View>

      {/* Right: name, meta, stats, buttons */}
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>{name}</Text>
        <Text style={styles.meta} numberOfLines={1}>
          {specialty} | {hospital}
        </Text>

        {/* Stats: "4.8 ⭐  🕐 10:30am – 5:30pm" */}
        <View style={styles.statsRow}>
          <Text style={styles.rating}>{rating}</Text>
          <Ionicons name="star" size={18} color="#F5A623" />
          <View style={styles.statsDivider} />
          <Ionicons name="time-outline" size={18} color="#9CA3AF" />
          <Text style={styles.hours}>{hours}</Text>
        </View>

        {/* Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.bookBtnWrapper}
            onPress={onBook}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['#7CB8FF', '#4D89FD']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.bookBtn}
            >
              <Text style={styles.bookBtnText}>Book Now</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.viewBtn}
            onPress={onView}
            activeOpacity={0.85}
          >
            <Text style={styles.viewBtnText}>View</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  // ── Card ──────────────────────────────────────────────────────────────────
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 14,
    padding: 12,                    // image is inset, not flush to edge
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },

  // ── Image ─────────────────────────────────────────────────────────────────
  imageContainer: {
    width: 110,
    height: 155,
    borderRadius: 14,               // rounded on all 4 corners
    overflow: 'hidden',
    backgroundColor: '#E8EDF5',
    marginRight: 14,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EDF0F7',
  },

  // ── Content ───────────────────────────────────────────────────────────────
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
    letterSpacing: -0.3,
  },
  meta: {
    fontSize: 13,
    color: '#8A8AA0',
    fontWeight: '400',
  },

  // ── Stats ─────────────────────────────────────────────────────────────────
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A2E',
    marginRight: 4,
  },
  statsDivider: {
    width: 12,                      // gap between star and clock
  },
  hours: {
    fontSize: 13,
    color: '#6B7280',
    marginLeft: 5,
    flexShrink: 1,
  },

  // ── Buttons ───────────────────────────────────────────────────────────────
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  bookBtnWrapper: {
    flex: 1,
    borderRadius: 50,
    overflow: 'hidden',             // clips LinearGradient to pill shape
  },
  bookBtn: {
    paddingVertical: 11,
    alignItems: 'center',
  },
  bookBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  viewBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 50,
    backgroundColor: '#DCE8FF',    // light periwinkle from Figma
    alignItems: 'center',
  },
  viewBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4D89FD',
  },
});
