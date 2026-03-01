import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius } from '../theme/constants';

export type MessageBubbleProps = {
  text: string;
  isOutgoing: boolean;
};

export function MessageBubble({ text, isOutgoing }: MessageBubbleProps) {
  return (
    <View style={[styles.bubble, isOutgoing ? styles.outgoing : styles.incoming]}>
      <Text style={[styles.text, isOutgoing && styles.textOutgoing]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '80%',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: borderRadius.lg,
    marginVertical: 2,
  },
  incoming: {
    alignSelf: 'flex-start',
    backgroundColor: colors.chatBubbleIncoming,
  },
  outgoing: {
    alignSelf: 'flex-end',
    backgroundColor: colors.chatBubbleOutgoing,
    borderWidth: 1,
    borderColor: colors.border,
  },
  text: {
    fontSize: 15,
    color: colors.text,
  },
  textOutgoing: {
    color: colors.text,
  },
});
