import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, Pressable, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import type { SignupStackParamList } from '../../../../navigation/SignupStack';
import { colors, spacing, borderRadius } from '../../../../theme/constants';

export function UploadProfilePicScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<SignupStackParamList>>();
  const [showSheet, setShowSheet] = useState(false);
  const [imageUri, setImageUri] = useState<string | null>(null);

  const handleUpload = useCallback(() => {
    setShowSheet(true);
  }, []);

  const pickFromLibrary = useCallback(async () => {
    setShowSheet(false);
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });
    if (!result.canceled && result.assets?.[0]?.uri) {
      setImageUri(result.assets[0].uri);
    }
  }, []);

  const takePhoto = useCallback(async () => {
    setShowSheet(false);
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.8,
    });
    if (!result.canceled && result.assets?.[0]?.uri) {
      setImageUri(result.assets[0].uri);
    }
  }, []);

  const handleContinue = useCallback(() => {
    navigation.navigate('PatientDetails', { role: 'patient' });
  }, [navigation]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.roleTitle}>Patient</Text>
        <View style={styles.subtitleRow}>
          <Text style={styles.subtitle}>Already have an account? </Text>
          <Pressable>
            <Text style={styles.signInLink}>Sign In</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.avatarCircle}>
          {imageUri ? (
            <Image
              source={{ uri: imageUri }}
              style={styles.avatarImage}
              contentFit="cover"
            />
          ) : (
            <Ionicons name="image-outline" size={80} color={colors.signupBlue} />
          )}
        </View>
        <Pressable style={styles.uploadBtn} onPress={handleUpload}>
          <Text style={styles.uploadBtnText}>Upload Profile Pic</Text>
        </Pressable>
        <Pressable style={styles.skipBtn} onPress={handleContinue}>
          <Text style={styles.skipText}>Skip for now</Text>
        </Pressable>
      </View>

      {/* Bottom Sheet Modal */}
      <Modal visible={showSheet} transparent animationType="slide">
        <Pressable style={styles.overlay} onPress={() => setShowSheet(false)} />
        <View style={styles.sheet}>
          <View style={styles.sheetHandle}>
            <Pressable onPress={() => setShowSheet(false)}>
              <Ionicons name="close" size={22} color="#1A1A2E" />
            </Pressable>
          </View>
          <Text style={styles.sheetTitle}>Add picture</Text>
          <Pressable style={styles.sheetOption} onPress={pickFromLibrary}>
            <Text style={styles.sheetOptionText}>Choose from Camera Roll</Text>
          </Pressable>
          <View style={styles.sheetDivider} />
          <Pressable style={styles.sheetOption} onPress={takePhoto}>
            <Text style={styles.sheetOptionText}>Take Photo</Text>
          </Pressable>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  roleTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1A1A2E',
    marginBottom: 4,
  },
  subtitleRow: { flexDirection: 'row' },
  subtitle: { fontSize: 14, color: '#8A8AA0' },
  signInLink: { fontSize: 14, fontWeight: '600', color: colors.signupBlue },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 90,
  },
  uploadBtn: {
    backgroundColor: colors.signupBlue,
    borderRadius: borderRadius.full,
    paddingHorizontal: 32,
    paddingVertical: 14,
  },
  uploadBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  skipBtn: {
    marginTop: spacing.sm,
  },
  skipText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: spacing.lg,
    paddingBottom: 40,
    paddingTop: 16,
  },
  sheetHandle: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 12,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 16,
  },
  sheetOption: {
    paddingVertical: 16,
  },
  sheetOptionText: {
    fontSize: 16,
    color: '#1A1A2E',
    fontWeight: '500',
  },
  sheetDivider: {
    height: 1,
    backgroundColor: '#E8ECF0',
  },
});
