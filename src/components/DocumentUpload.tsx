import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../theme/constants';

export type DocumentUploadProps = {
  onUploadFromGallery?: () => void;
  onUploadDocument?: () => void;
};

export function DocumentUpload({ onUploadFromGallery, onUploadDocument }: DocumentUploadProps) {
  const [showOptions, setShowOptions] = useState(false);

  return (
    <>
      <Pressable
        style={styles.container}
        onPress={() => setShowOptions(true)}
        hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
      >
        <Text style={styles.placeholder}>Upload any Documents</Text>
        <Pressable
          style={styles.attachBtn}
          onPress={() => setShowOptions(true)}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Ionicons name="attach" size={22} color={colors.textMuted} />
        </Pressable>
      </Pressable>

      <Modal visible={showOptions} transparent animationType="fade">
        <Pressable style={styles.modalOverlay} onPress={() => setShowOptions(false)}>
          <View style={styles.modalContent}>
            <Pressable
              style={styles.optionBtn}
              onPress={() => {
                onUploadFromGallery?.();
                setShowOptions(false);
              }}
              hitSlop={8}
            >
              <View style={styles.optionIconWrap}>
                <Ionicons name="images" size={24} color={colors.primary} />
              </View>
              <Text style={styles.optionLabel}>Gallery</Text>
            </Pressable>
            <Pressable
              style={styles.optionBtn}
              onPress={() => {
                onUploadDocument?.();
                setShowOptions(false);
              }}
              hitSlop={8}
            >
              <View style={styles.optionIconWrap}>
                <Ionicons name="document-text" size={24} color={colors.primary} />
              </View>
              <Text style={styles.optionLabel}>Document</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
  },
  placeholder: {
    fontSize: 15,
    color: colors.textMuted,
  },
  attachBtn: {
    padding: spacing.xs,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modalContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.lg,
  },
  optionBtn: {
    alignItems: 'center',
  },
  optionIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  optionLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text,
  },
});
