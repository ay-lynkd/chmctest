import React, { useRef, useCallback } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme/constants';

const OTP_LENGTH = 4;

export type OTPInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function OTPInput({ value, onChange }: OTPInputProps) {
  const refs = useRef<(TextInput | null)[]>([]);
  const digits = value.padEnd(OTP_LENGTH, ' ').split('').slice(0, OTP_LENGTH);

  const handleChange = useCallback(
    (digit: string, index: number) => {
      const onlyDigit = digit.replace(/\D/g, '').slice(-1);
      const next = value.split('');
      next[index] = onlyDigit;
      const newValue = next.join('').slice(0, OTP_LENGTH);
      onChange(newValue);
      if (onlyDigit && index < OTP_LENGTH - 1) {
        refs.current[index + 1]?.focus();
      }
    },
    [value, onChange],
  );

  const handleKeyPress = useCallback(
    (e: { nativeEvent: { key: string } }, index: number) => {
      if (e.nativeEvent.key === 'Backspace' && !digits[index] && index > 0) {
        refs.current[index - 1]?.focus();
        const next = value.split('');
        next[index - 1] = '';
        onChange(next.join('').slice(0, OTP_LENGTH));
      }
    },
    [value, digits, onChange],
  );

  return (
    <View style={styles.container}>
      {Array.from({ length: OTP_LENGTH }).map((_, i) => (
        <TextInput
          key={i}
          ref={(r) => { refs.current[i] = r; }}
          style={[
            styles.cell,
            digits[i] ? styles.cellFilled : undefined,
          ]}
          value={digits[i] === ' ' ? '' : digits[i]}
          onChangeText={(t) => handleChange(t, i)}
          onKeyPress={(e) => handleKeyPress(e, i)}
          keyboardType="number-pad"
          maxLength={1}
          selectTextOnFocus
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    marginVertical: spacing.lg,
  },
  cell: {
    width: 52,
    height: 52,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceCard,
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    padding: 0,
  },
  cellFilled: {
    borderColor: colors.text,
    borderWidth: 2,
  },
});
