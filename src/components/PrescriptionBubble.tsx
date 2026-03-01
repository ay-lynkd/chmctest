import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../theme/constants';

export type PrescriptionBubbleProps = {
  fileName: string;
  date: string;
  showViewButton?: boolean;
  isOutgoing?: boolean;
  onViewPrescription?: () => void;
};

export function PrescriptionBubble({
  fileName,
  date,
  showViewButton = false,
  isOutgoing = false,
  onViewPrescription,
}: PrescriptionBubbleProps) {
  return (
    <View style={[styles.card, isOutgoing && styles.cardOutgoing]}>
      <View style={styles.iconWrap}>
        <Ionicons name="document-text" size={40} color={colors.primary} />
      </View>
      <Text style={styles.fileName} numberOfLines={1}>{fileName}</Text>
      <Text style={styles.date}>{date}</Text>
      {showViewButton && (
        <Pressable
          style={styles.viewBtn}
          onPress={onViewPrescription}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Text style={styles.viewBtnText}>View Prescription</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignSelf: 'flex-start',
    maxWidth: '80%',
    backgroundColor: colors.chatFileCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginVertical: 2,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardOutgoing: {
    alignSelf: 'flex-end',
  },
  iconWrap: {
    marginBottom: spacing.sm,
  },
  fileName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  viewBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.primary,
    marginTop: spacing.sm,
  },
  viewBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
});
