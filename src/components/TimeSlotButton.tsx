import React from 'react';
import { Text, StyleSheet, Pressable } from 'react-native';
import { colors, spacing, borderRadius } from '../theme/constants';

export type TimeSlotButtonProps = {
  label: string;
  selected: boolean;
  onPress?: () => void;
};

export function TimeSlotButton({ label, selected, onPress }: TimeSlotButtonProps) {
  return (
    <Pressable
      style={[styles.btn, selected && styles.btnSelected]}
      onPress={onPress}
      hitSlop={{ top: 4, bottom: 4, left: 6, right: 6 }}
    >
      <Text style={[styles.text, selected && styles.textSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 90,
  },
  btnSelected: {
    backgroundColor: colors.primary,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  textSelected: {
    color: '#FFFFFF',
  },
});
