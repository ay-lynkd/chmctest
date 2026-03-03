import React from 'react';
import { View, StyleSheet, Text, Pressable } from 'react-native';
import { LabeledInput } from '../LabeledInput';
import type { LabeledInputProps } from '../LabeledInput';
import { VendorProductImagesStrip } from './VendorProductImagesStrip';
import { spacing, colors, borderRadius } from '../../theme/constants';

export type VendorProductFormValues = {
  name: string;
  description: string;
  nutrition: string;
  seller: string;
  amount: string;
  minAmount: string;
  suggestedAmount: string;
   category: string;
   subCategory: string;
};

export type VendorProductFormProps = {
  values: VendorProductFormValues;
  onChange: (values: VendorProductFormValues) => void;
  onAddImage?: () => void;
  onAddFromCamera?: () => void;
  imageUris?: string[];
};

export function VendorProductForm({
  values,
  onChange,
  onAddImage,
  onAddFromCamera,
  imageUris,
}: VendorProductFormProps) {
  const handleChange =
    (key: keyof VendorProductFormValues): LabeledInputProps['onChangeText'] =>
    text =>
      onChange({ ...values, [key]: text });

  const category = values.category || 'medicine';

  const MAIN_CATEGORIES = [
    { id: 'medicine', label: 'Medicines' },
    { id: 'diagnostics', label: 'Diagnostics' },
    { id: 'services', label: 'Services' },
    { id: 'wellness', label: 'Wellness & Spa' },
    { id: 'equipment', label: 'Equipment' },
  ] as const;

  const SUBCATEGORIES: Record<string, { id: string; label: string }[]> = {
    medicine: [
      { id: 'tablets', label: 'Tablets & Capsules' },
      { id: 'syrup', label: 'Syrups & Drops' },
      { id: 'topicals', label: 'Creams & Ointments' },
      { id: 'injections', label: 'Injections' },
      { id: 'otc', label: 'OTC & Wellness' },
    ],
    diagnostics: [
      { id: 'blood-test', label: 'Blood Tests' },
      { id: 'imaging', label: 'X‑ray / MRI / CT' },
      { id: 'home-sample', label: 'Home Sample Collection' },
    ],
    services: [
      { id: 'doctor-consult', label: 'Doctor Consultation' },
      { id: 'nursing', label: 'Home Nursing' },
      { id: 'physio', label: 'Physiotherapy' },
    ],
    wellness: [
      { id: 'spa', label: 'Spa & Massage' },
      { id: 'yoga', label: 'Yoga & Therapy' },
      { id: 'nutrition', label: 'Nutrition Plans' },
    ],
    equipment: [
      { id: 'monitoring', label: 'Monitoring Devices' },
      { id: 'supports', label: 'Supports & Braces' },
      { id: 'mobility', label: 'Mobility Aids' },
    ],
  };

  const activeSubcategories = SUBCATEGORIES[category] ?? [];

  return (
    <View style={styles.container}>
      <LabeledInput
        label="Product Name"
        placeholder="Himalaya Cystone – Himalaya Wellness"
        value={values.name}
        onChangeText={handleChange('name')}
      />

      <LabeledInput
        label="Description"
        placeholder="Enter description"
        value={values.description}
        onChangeText={handleChange('description')}
        multiline
      />

      <LabeledInput
        label="Nutritional facts"
        placeholder="Enter nutritional information"
        value={values.nutrition}
        onChangeText={handleChange('nutrition')}
        multiline
      />

      <LabeledInput
        label="Seller Details"
        placeholder="Himalaya Store"
        value={values.seller}
        onChangeText={handleChange('seller')}
      />

      {/* Category chips */}
      <View style={styles.categorySection}>
        <Text style={styles.sectionLabel}>Category</Text>
        <View style={styles.chipsRow}>
          {MAIN_CATEGORIES.map((cat) => {
            const selected = category === cat.id;
            return (
              <Pressable
                key={cat.id}
                style={[
                  styles.chip,
                  selected && styles.chipSelected,
                ]}
                onPress={() =>
                  onChange({
                    ...values,
                    category: cat.id,
                    subCategory: '',
                  })
                }
              >
                <Text
                  style={[
                    styles.chipLabel,
                    selected && styles.chipLabelSelected,
                  ]}
                >
                  {cat.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Sub-category chips */}
      {activeSubcategories.length > 0 && (
        <View style={styles.categorySection}>
          <Text style={styles.sectionLabel}>Sub‑category</Text>
          <View style={styles.chipsRow}>
            {activeSubcategories.map((sub) => {
              const selected = values.subCategory === sub.id;
              return (
                <Pressable
                  key={sub.id}
                  style={[
                    styles.chip,
                    selected && styles.chipSelected,
                  ]}
                  onPress={() =>
                    onChange({
                      ...values,
                      subCategory: sub.id,
                    })
                  }
                >
                  <Text
                    style={[
                      styles.chipLabel,
                      selected && styles.chipLabelSelected,
                    ]}
                  >
                    {sub.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      )}

      <View style={styles.imagesSection}>
        <VendorProductImagesStrip
          onAddImage={onAddImage}
          onAddFromCamera={onAddFromCamera}
          imageUris={imageUris}
        />
      </View>

      <View style={styles.pricingGroup}>
        <LabeledInput
          label="Amount"
          placeholder="₹300"
          value={values.amount}
          onChangeText={handleChange('amount')}
        />
        <LabeledInput
          label="Minimum amount"
          placeholder="₹250"
          value={values.minAmount}
          onChangeText={handleChange('minAmount')}
        />
        <LabeledInput
          label="Suggested amount"
          placeholder="₹280"
          value={values.suggestedAmount}
          onChangeText={handleChange('suggestedAmount')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: spacing.lg,
  },
  categorySection: {
    marginTop: spacing.md,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceCard,
  },
  chipSelected: {
    backgroundColor: colors.categorySelected,
    borderColor: colors.categorySelected,
  },
  chipLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  chipLabelSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  imagesSection: {
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  pricingGroup: {
    marginTop: spacing.sm,
  },
});

