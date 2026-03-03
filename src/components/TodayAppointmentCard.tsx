import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ImageSourcePropType,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { spacing, borderRadius } from '../theme/constants';

export type TodayAppointmentCardProps = {
  doctorName: string;
  specialty: string;
  dateTime: string;
  /** Transparent PNG cutout of the doctor */
  avatarSource?: ImageSourcePropType;
  /** Fallback remote URI when no local PNG is available */
  avatarUri?: string | null;
  onPress?: () => void;
};

export function TodayAppointmentCard({
  doctorName,
  specialty,
  dateTime,
  avatarSource,
  avatarUri,
  onPress,
}: TodayAppointmentCardProps) {
  const Wrapper = onPress ? TouchableOpacity : View;
  const wrapperProps = onPress ? { activeOpacity: 0.9, onPress } : {};

  const imageSource = avatarSource ?? (avatarUri ? { uri: avatarUri } : null);

  return (
    <Wrapper style={styles.wrapper} {...wrapperProps}>
      <LinearGradient
        // Teal-left → soft-yellow-green-right, matching the design
        colors={['#A8EDDC', '#D4EFA8']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        {/* ── Text block ─────────────────────────────────────── */}
        <View style={styles.textBlock}>
          <Text style={styles.doctorName}>{doctorName}</Text>
          <Text style={styles.specialty}>{specialty}</Text>

          <View style={styles.datePill}>
            <Ionicons name="calendar-outline" size={15} color="#1A5240" />
            <Text style={styles.dateTime}>{dateTime}</Text>
          </View>
        </View>

        {/* ── Doctor image, flush to right & bottom ──────────── */}
        {imageSource && (
          <Image
            source={imageSource}
            style={styles.doctorImage}
            resizeMode="cover"
          />
        )}
      </LinearGradient>
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#34D399',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 12,
    elevation: 5,
  },
  gradient: {
    flexDirection: 'row',
    alignItems: 'flex-end',       // image sits at the bottom
    minHeight: 140,
    borderRadius: 20,
    overflow: 'hidden',
  },

  // ── Text ──────────────────────────────────────────────────────────────────
  textBlock: {
    flex: 1,
    paddingLeft: 20,
    paddingTop: 20,
    paddingBottom: 20,
    paddingRight: 8,
    gap: 4,
  },
  doctorName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0D3B2E',
    letterSpacing: -0.4,
    marginBottom: 2,
  },
  specialty: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2D7A5E',
    marginBottom: 10,
  },
  datePill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.72)',
  },
  dateTime: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0D3B2E',
  },

  // ── Image ─────────────────────────────────────────────────────────────────
  doctorImage: {
    width: 120,
    height: 140,               // fills the full card height
    // no borderRadius — flush to the card edge via parent overflow:hidden
  },
});
