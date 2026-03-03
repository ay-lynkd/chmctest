import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, borderRadius } from '../theme/constants';

export type MessageBubbleProps = {
  text: string;
  isOutgoing: boolean;
};

export function MessageBubble({ text, isOutgoing }: MessageBubbleProps) {
  return (
    <View
      style={[
        styles.bubble,
        isOutgoing ? styles.outgoing : styles.incoming,
      ]}
    >
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: '75%',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 22,
    marginVertical: 2,
  },
  incoming: {
    alignSelf: 'flex-start',
    backgroundColor: colors.chatBubbleIncoming,
  },
  outgoing: {
    alignSelf: 'flex-end',
    backgroundColor: colors.chatBubbleOutgoing,
  },
  text: {
    fontSize: 15,
    color: colors.text,
    lineHeight: 20,
  },
});