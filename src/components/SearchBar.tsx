import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../theme/constants';

export type SearchBarProps = Pick<
  TextInputProps,
  'value' | 'onChangeText' | 'placeholder' | 'onFocus' | 'onBlur'
> & {
  onVoicePress?: () => void;
};

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search here...',
  onVoicePress,
  onFocus,
  onBlur,
}: SearchBarProps) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search"
        size={20}
        color={colors.textSecondary}
        style={styles.searchIcon}
      />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        onFocus={onFocus}
        onBlur={onBlur}
        returnKeyType="search"
      />
      <TouchableOpacity
        onPress={onVoicePress}
        style={styles.voiceButton}
        activeOpacity={0.7}
      >
        <Ionicons name="mic-outline" size={22} color={colors.textSecondary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    marginVertical: spacing.sm,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    paddingVertical: 4,
  },
  voiceButton: {
    padding: spacing.xs,
  },
});
