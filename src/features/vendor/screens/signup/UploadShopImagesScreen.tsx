import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { SignupStackParamList } from '../../../../navigation/SignupStack';
import { NavHeader, GradientButton } from '../../../../components';
import { colors, spacing, borderRadius, cardShadow } from '../../../../theme/constants';

function ImageUploadCard({ label, onUpload }: { label: string; onUpload: () => void }) {
  return (
    <View style={cardStyles.card}>
      <Text style={cardStyles.label}>{label}</Text>
      <Pressable style={cardStyles.uploadBtn} onPress={onUpload}>
        <Text style={cardStyles.uploadBtnText}>Upload</Text>
      </Pressable>
    </View>
  );
}

const cardStyles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    paddingVertical: 28,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    ...cardShadow,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A2E',
    textAlign: 'center',
  },
  uploadBtn: {
    backgroundColor: colors.signupBlue,
    borderRadius: borderRadius.sm,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  uploadBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export function UploadShopImagesScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<SignupStackParamList>>();
  const [images, setImages] = useState<{ label: string; uploaded: boolean }[]>([
    { label: 'Image 1', uploaded: false },
    { label: 'Image 2', uploaded: false },
    { label: 'Image 3', uploaded: false },
  ]);

  const handleUploadAt = useCallback((index: number) => {
    setImages((prev) =>
      prev.map((img, i) => (i === index ? { ...img, uploaded: true } : img)),
    );
  }, []);

  const handleNext = useCallback(() => {
    const anyUploaded = images.some((img) => img.uploaded);
    if (!anyUploaded) {
      return;
    }
    navigation.navigate('VendorKYC', { role: 'vendor' });
  }, [navigation, images]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Upload Shop Images" onBack={() => navigation.goBack()} />
      <View style={styles.content}>
        <View style={styles.row}>
          {images.map((img, index) => (
            <ImageUploadCard
              key={img.label}
              label={img.uploaded ? `${img.label} (Uploaded)` : img.label}
              onUpload={() => handleUploadAt(index)}
            />
          ))}
        </View>
      </View>
      <View style={styles.footer}>
        <GradientButton label="Next" onPress={handleNext} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  footer: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
    backgroundColor: colors.background,
  },
});
