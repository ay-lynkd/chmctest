import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { NavHeader, VendorProductForm } from '../../../components';
import type { VendorProductFormValues } from '../../../components';
import { colors, spacing, borderRadius } from '../../../theme/constants';
import * as ImagePicker from 'expo-image-picker';

type VendorEditProductRouteParams = {
  mode?: 'add' | 'edit';
};

export function VendorEditProductScreen() {
  const navigation = useNavigation();
  const route = useRoute<
    RouteProp<{ VendorEditProduct: VendorEditProductRouteParams }, 'VendorEditProduct'>
  >();
  const isAddMode = route.params?.mode === 'add';

  const [formValues, setFormValues] = useState<VendorProductFormValues>(() =>
    isAddMode
      ? {
          name: '',
          description: '',
          nutrition: '',
          seller: '',
          amount: '',
          minAmount: '',
          suggestedAmount: '',
          category: 'medicine',
          subCategory: '',
        }
      : {
          name: 'Himalaya Cystone – Himalaya Wellness',
          description:
            'Cystone Tablet supports urinary tract health and wellness.\n\nThe ingredients of Cystone Tablet have diuretic, pH-normalizing, antimicrobial, anti-adherent, anti-inflammatory, spasmolytic, antioxidant, and tonic properties.',
          nutrition:
            'Cystone Tablet is not known to have any significant adverse reaction or serious adverse event if taken as per the prescribed dosage.',
          seller: 'Himalaya Store',
          amount: '₹300',
          minAmount: '₹250',
          suggestedAmount: '₹280',
          category: 'medicine',
          subCategory: 'tablets',
        },
  );

  const [imageUris, setImageUris] = useState<string[]>(
    isAddMode
      ? []
      : [
          'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1582719478171-2f2dfc389364?w=400&h=300&fit=crop',
        ],
  );

  const pickFromLibrary = useCallback(async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });
    if (!result.canceled && result.assets?.length) {
      const uri = result.assets[0].uri;
      setImageUris(prev => [...prev, uri]);
    }
  }, []);

  const pickFromCamera = useCallback(async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      quality: 0.8,
    });
    if (!result.canceled && result.assets?.length) {
      const uri = result.assets[0].uri;
      setImageUris(prev => [...prev, uri]);
    }
  }, []);

  const handleDelete = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleUpload = useCallback(() => {
    // For now, just go back; in a real app this would call an API to save changes.
    navigation.goBack();
  }, [navigation]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader
        title={isAddMode ? 'Add Product' : 'Edit Product'}
        onBack={() => navigation.goBack()}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <VendorProductForm
          values={formValues}
          onChange={setFormValues}
          onAddImage={pickFromLibrary}
          onAddFromCamera={pickFromCamera}
          imageUris={imageUris}
        />
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={[styles.footerButton, styles.uploadButton]}
          onPress={handleUpload}
        >
          <Text style={styles.uploadButtonText}>Upload to Store</Text>
        </Pressable>
        <Pressable
          style={[styles.footerButton, styles.deleteButton]}
          onPress={handleDelete}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  scroll: {
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
    paddingTop: spacing.sm,
    backgroundColor: colors.background,
  },
  footerButton: {
    flex: 1,
    height: 48,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadButton: {
    marginRight: spacing.sm,
    backgroundColor: '#4D89FD',
  },
  deleteButton: {
    marginLeft: spacing.sm,
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: '#F2D2D5',
  },
  uploadButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  deleteButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FF4B5C',
  },
});

