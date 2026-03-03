import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius } from '../theme/constants';

export type TimeFilterOption = 'today' | 'weekly' | 'monthly' | 'yearly';

const SEGMENTS: { key: TimeFilterOption; label: string }[] = [
  { key: 'today',   label: 'Today'   },
  { key: 'weekly',  label: 'Weekly'  },
  { key: 'monthly', label: 'Monthly' },
  { key: 'yearly',  label: 'Yearly'  },
];

export type TimeFilterSegmentsProps = {
  value: TimeFilterOption;
  onChange: (value: TimeFilterOption) => void;
  options?: { key: TimeFilterOption; label: string }[];
  activeColor?: string;
};

export function TimeFilterSegments({
  value,
  onChange,
  options = SEGMENTS,
}: TimeFilterSegmentsProps) {
  return (
    <View style={styles.container}>
      {options.map((opt) => {
        const isSelected = value === opt.key;
        return (
          <TouchableOpacity
            key={opt.key}
            style={styles.segmentWrap}
            onPress={() => onChange(opt.key)}
            activeOpacity={0.8}
          >
            {isSelected ? (
              <LinearGradient
                colors={['#1A9460', '#0D6B40']}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.segment}
              >
                <Text style={styles.segmentTextSelected}>{opt.label}</Text>
              </LinearGradient>
            ) : (
              <View style={styles.segmentInactive}>
                <Text style={styles.segmentText}>{opt.label}</Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: spacing.lg,
  },
  segmentWrap: {
    flex: 1,
  },
  segment: {
    paddingVertical: 12,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentInactive: {
    paddingVertical: 12,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  segmentText: {
    fontSize: 14,
    color: '#1A1A3E',
    fontWeight: '500',
  },
  segmentTextSelected: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});