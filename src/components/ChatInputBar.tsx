import React from 'react';
import { View, TextInput, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../theme/constants';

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
      {/* Attach button */}
      <Pressable
        style={styles.attachBtn}
        onPress={onAttach}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
      >
        <Ionicons name="attach" size={22} color="#FFFFFF" />
      </Pressable>

      {/* Input + mic inside */}
      <View style={styles.inputWrap}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          multiline
          maxLength={2000}
        />
        <Pressable style={styles.micBtn} onPress={onVoice} hitSlop={8}>
          <Ionicons name="mic-outline" size={22} color={colors.textSecondary} />
        </Pressable>
      </View>

      {/* Send button */}
      <Pressable
        style={styles.sendBtn}
        onPress={onSend}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
      >
        <Ionicons name="send" size={18} color="#FFFFFF" />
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
    gap: 8,
  },
  attachBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 22,
    paddingHorizontal: spacing.md,
    minHeight: 44,
    maxHeight: 100,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    paddingVertical: 10,
  },
  micBtn: {
    paddingLeft: 8,
    paddingVertical: 4,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});