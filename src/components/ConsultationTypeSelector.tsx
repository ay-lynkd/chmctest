import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../theme/constants';

export type ConsultationType = 'chat' | 'call' | 'video';

export type ConsultationTypeSelectorProps = {
  value: ConsultationType;
  onChange: (v: ConsultationType) => void;
  price?: string;
};

export function ConsultationTypeSelector({
  value,
  onChange,
  price = 'INR 2000',
}: ConsultationTypeSelectorProps) {
  const options: { id: ConsultationType; label: string; icon: string; iconColor: string }[] = [
    { id: 'chat', label: 'Chat', icon: 'chatbubble-ellipses', iconColor: colors.primary },
    { id: 'call', label: 'Call', icon: 'call', iconColor: colors.chatCallGreen },
    { id: 'video', label: 'Video', icon: 'videocam', iconColor: colors.chatVideoOrange },
  ];

  return (
    <View style={styles.row}>
      {options.map((opt) => {
        const selected = value === opt.id;
        return (
          <Pressable
            key={opt.id}
            style={[styles.pill, selected && styles.pillSelected]}
            onPress={() => onChange(opt.id)}
            hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
          >
            <View style={[styles.iconWrap, selected && styles.iconWrapSelected]}>
              <Ionicons
                name={opt.icon as 'chatbubble-ellipses' | 'call' | 'videocam'}
                size={22}
                color={selected ? '#FFFFFF' : opt.iconColor}
              />
            </View>
            <Text style={[styles.price, selected && styles.priceSelected]}>{price}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  pill: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pillSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  iconWrapSelected: {
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  price: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  priceSelected: {
    color: '#FFFFFF',
  },
});
