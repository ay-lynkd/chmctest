import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, typography, cardShadow } from '../theme/constants';

export type UploadCardProps = {
  title: string;
  onUpload: () => void;
};

export function UploadCard({ title, onUpload }: UploadCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Pressable
        onPress={onUpload}
        style={({ pressed }) => [styles.btnWrap, pressed && { opacity: 0.85 }]}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
      >
        <LinearGradient
          colors={[colors.signupBlue, colors.signupBlueDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.btn}
        >
          <Text style={styles.btnLabel}>Upload</Text>
        </LinearGradient>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginHorizontal: spacing.xs,
    minWidth: 0,
    ...cardShadow,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.md,
  },
  btnWrap: {
    alignSelf: 'flex-start',
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  btn: {
    paddingVertical: 10,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
  },
  btnLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
