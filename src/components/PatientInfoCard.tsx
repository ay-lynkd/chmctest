import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

export type PatientInfoCardProps = {
  patientName: string;
  age?: string;
  gender?: string;
  patientId?: string;
  avatarUri?: string | null;
  onChatPress?: () => void;
  onCallPress?: () => void;
  onVideoPress?: () => void;
};

export function PatientInfoCard({
  patientName,
  age = '32',
  gender = 'Male',
  patientId = '#PT10987',
  avatarUri = null,
  onChatPress,
  onCallPress,
  onVideoPress,
}: PatientInfoCardProps) {
  return (
    <View style={styles.card}>
      {/* Avatar with ring */}
      <View style={styles.avatarRing}>
        {avatarUri ? (
          <Image source={{ uri: avatarUri }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarLetter}>
              {patientName.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
      </View>

      <Text style={styles.name}>{patientName}</Text>

      <View style={styles.demoRow}>
        <Text style={styles.demographics}>Age: {age}</Text>
        <View style={styles.demoDivider} />
        <Text style={styles.demographics}>Gender : {gender}</Text>
      </View>

      <Text style={styles.patientId}>Patient ID : {patientId}</Text>

      <View style={styles.actions}>
        <Pressable
          style={[styles.actionBtn, styles.chatBtn]}
          onPress={onChatPress}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Ionicons name="chatbubble-ellipses" size={24} color="#FFFFFF" />
        </Pressable>
        <Pressable
          style={[styles.actionBtn, styles.callBtn]}
          onPress={onCallPress}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Ionicons name="call" size={24} color="#FFFFFF" />
        </Pressable>
        <Pressable
          style={[styles.actionBtn, styles.videoBtn]}
          onPress={onVideoPress}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Ionicons name="videocam" size={24} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F8F9FF',
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    alignItems: 'center',
    ...cardShadow,
  },
  avatarRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: '#E8EEFF',
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
    textAlign: 'center',
  },
  demoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 8,
  },
  demographics: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  demoDivider: {
    width: 1,
    height: 12,
    backgroundColor: colors.textSecondary,
    opacity: 0.4,
  },
  patientId: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
  },
  actionBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatBtn: { backgroundColor: colors.primary },
  callBtn: { backgroundColor: colors.success },
  videoBtn: { backgroundColor: colors.orange },
});