import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/constants';

export type CategoryPillProps = {
  label: string;
  icon: React.ReactNode;
  selected?: boolean;
  onPress?: () => void;
};

export function CategoryPill({ label, icon, selected, onPress }: CategoryPillProps) {
  const Wrapper = onPress ? TouchableOpacity : View;
  const wrapperProps = onPress
    ? { activeOpacity: 0.75, onPress }
    : {};

  return (
    <Wrapper style={styles.wrapper} {...wrapperProps}>
      <View style={[styles.iconCircle, selected && styles.iconCircleSelected]}>
        {icon}
      </View>
      <Text
        style={[styles.label, selected && styles.labelSelected]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '25%',          // 4-column grid
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  iconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    // card shadow to lift icons off background
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  iconCircleSelected: {
    backgroundColor: colors.categorySelected ?? '#D1FAE5',
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1A1A2E',
    textAlign: 'center',
  },
  labelSelected: {
    fontWeight: '700',
    color: colors.primary,
  },
});
