import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../theme/constants';

export type ServiceType = 'in_lab' | 'in_home';

export type ServiceTypeToggleProps = {
  value: ServiceType;
  onChange: (v: ServiceType) => void;
};

export function ServiceTypeToggle({ value, onChange }: ServiceTypeToggleProps) {
  const inLab = value === 'in_lab';
  const inHome = value === 'in_home';

  return (
    <View style={styles.row}>
      <Pressable
        style={[styles.btn, inLab && styles.btnSelected]}
        onPress={() => onChange('in_lab')}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
      >
        <Ionicons name="flask" size={20} color={inLab ? '#FFFFFF' : colors.primary} />
        <Text style={[styles.label, inLab && styles.labelSelected]}>In Lab</Text>
      </Pressable>
      <Pressable
        style={[styles.btn, inHome && styles.btnSelected]}
        onPress={() => onChange('in_home')}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
      >
        <Ionicons name="home" size={20} color={inHome ? '#FFFFFF' : colors.primary} />
        <Text style={[styles.label, inHome && styles.labelSelected]}>In Home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  btn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.chartFill,
  },
  btnSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
  },
  labelSelected: {
    color: '#FFFFFF',
  },
});
