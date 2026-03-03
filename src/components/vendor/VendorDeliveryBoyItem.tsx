import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { colors, spacing, borderRadius, cardShadow } from '../../theme/constants';

export type VendorDeliveryBoyItemProps = {
  name: string;
  phone: string;
  avatarUri?: string;
  onAssign?: () => void;
};

export function VendorDeliveryBoyItem({
  name,
  phone,
  avatarUri,
  onAssign,
}: VendorDeliveryBoyItemProps) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.avatarWrap}>
          {avatarUri ? (
            <Image source={{ uri: avatarUri }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder} />
          )}
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.phone}>{phone}</Text>
        </View>
        <Pressable
          onPress={onAssign}
          style={({ pressed }) => [
            styles.assignBtn,
            pressed && { opacity: 0.9 },
          ]}
        >
          <Text style={styles.assignLabel}>Assign</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.sm,
    ...cardShadow,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    marginRight: spacing.md,
    backgroundColor: '#F0F2F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#DDE2EE',
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  phone: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  assignBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  assignLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
});

