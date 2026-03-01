import React from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../theme/constants';

export type LabeledInputProps = {
  label: string;
  placeholder?: string;
  value: string;
  onChangeText: (t: string) => void;
  secureTextEntry?: boolean;
  rightIcon?: 'chevron-forward' | 'chevron-down' | 'none';
  onRightPress?: () => void;
  onPress?: () => void;
  editable?: boolean;
};

export function LabeledInput({
  label,
  placeholder = '',
  value,
  onChangeText,
  secureTextEntry = false,
  rightIcon = 'none',
  onRightPress,
  onPress,
  editable = true,
}: LabeledInputProps) {
  const isPicker = rightIcon === 'chevron-down';
  const inputEditable = editable && !isPicker;
  const iconName = rightIcon === 'chevron-forward' ? 'chevron-forward' : rightIcon === 'chevron-down' ? 'chevron-down' : undefined;

  const inputWrap = (
    <View style={styles.inputWrap}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        editable={inputEditable}
        pointerEvents={isPicker ? 'none' : 'auto'}
      />
      {iconName && (
        rightIcon === 'chevron-down' ? (
          <View style={styles.rightIcon}>
            <Ionicons name="chevron-down" size={20} color={colors.textMuted} />
          </View>
        ) : (
          <Pressable style={styles.rightIcon} onPress={onRightPress} hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </Pressable>
        )
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      {isPicker && onPress ? (
        <Pressable onPress={onPress} style={styles.inputWrapPressable}>
          {inputWrap}
        </Pressable>
      ) : (
        inputWrap
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
  },
  inputWrapPressable: {
    borderRadius: borderRadius.md,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 15,
    color: colors.text,
  },
  rightIcon: {
    padding: spacing.xs,
  },
});
