import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography, cardShadow } from '../theme/constants';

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
      <View style={styles.avatarWrapper}>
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
      <Text style={styles.demographics}>
        Age: {age} | Gender: {gender}
      </Text>
      <Text style={styles.patientId}>Patient ID : {patientId}</Text>
      <View style={styles.actions}>
        <Pressable
          style={[styles.actionBtn, styles.chatBtn]}
          onPress={onChatPress}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Ionicons name="chatbubble" size={22} color="#FFFFFF" />
        </Pressable>
        <Pressable
          style={[styles.actionBtn, styles.callBtn]}
          onPress={onCallPress}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Ionicons name="call" size={22} color="#FFFFFF" />
        </Pressable>
        <Pressable
          style={[styles.actionBtn, styles.videoBtn]}
          onPress={onVideoPress}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Ionicons name="videocam" size={22} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    alignItems: 'center',
    ...cardShadow,
  },
  avatarWrapper: {
    marginBottom: spacing.md,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
  },
  avatarPlaceholder: {
    width: 88,
    height: 88,
    borderRadius: 44,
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
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
    textAlign: 'center',
  },
  demographics: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 2,
    textAlign: 'center',
  },
  patientId: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
  },
  actionBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatBtn: {
    backgroundColor: colors.primary,
  },
  callBtn: {
    backgroundColor: colors.success,
  },
  videoBtn: {
    backgroundColor: colors.orange,
  },
});
