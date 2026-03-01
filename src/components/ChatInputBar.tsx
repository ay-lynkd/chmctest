import React from 'react';
import { View, TextInput, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../theme/constants';

export type ChatInputBarProps = {
  value: string;
  onChangeText: (t: string) => void;
  onSend: () => void;
  onAttach?: () => void;
  onVoice?: () => void;
  placeholder?: string;
};

export function ChatInputBar({
  value,
  onChangeText,
  onSend,
  onAttach,
  onVoice,
  placeholder = 'Message',
}: ChatInputBarProps) {
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.attachBtn}
        onPress={onAttach}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
      >
        <Ionicons name="attach" size={22} color="#FFFFFF" />
      </Pressable>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        multiline
        maxLength={2000}
      />
      <Pressable style={styles.voiceBtn} onPress={onVoice} hitSlop={8}>
        <Ionicons name="mic-outline" size={22} color={colors.textSecondary} />
      </Pressable>
      <Pressable
        style={styles.sendBtn}
        onPress={onSend}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
      >
        <Ionicons name="send" size={20} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
    backgroundColor: colors.surfaceCard,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  attachBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 100,
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    fontSize: 15,
    color: colors.text,
    marginRight: spacing.sm,
  },
  voiceBtn: {
    padding: spacing.sm,
    marginRight: spacing.xs,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
