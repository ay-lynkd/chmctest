import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NavHeader, LabeledInput, DocumentCard, GradientButton } from '../../components';
import { colors, spacing } from '../../theme/constants';

const DOCS = [
  { id: '1', title: 'Prescription_March..', date: '12 Mar 2025' },
  { id: '2', title: 'Prescription_March..', date: '12 Mar 2025' },
  { id: '3', title: 'Prescription_March..', date: '12 Mar 2025' },
];

export function PersonalInformationScreen() {
  const navigation = useNavigation();
  const [phone, setPhone] = useState('+91 8978567689');
  const [mail, setMail] = useState('Karthikkumar@gmail.com');
  const [location, setLocation] = useState('Bengaluru, India');

  const onBack = useCallback(() => navigation.goBack(), [navigation]);
  const onSave = useCallback(() => navigation.goBack(), [navigation]);
  const onCancel = useCallback(() => navigation.goBack(), [navigation]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Personal Information" onBack={onBack} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <LabeledInput label="Phone Number" value={phone} onChangeText={setPhone} />
        <LabeledInput label="Mail ID" value={mail} onChangeText={setMail} />
        <LabeledInput label="Location" value={location} onChangeText={setLocation} />

        <Text style={styles.sectionTitle}>Documents</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.docsRow}>
          {DOCS.map((d) => (
            <DocumentCard key={d.id} title={d.title} date={d.date} />
          ))}
        </ScrollView>

        <View style={styles.buttons}>
          <Pressable style={styles.cancelBtn} onPress={onCancel} hitSlop={8}>
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </Pressable>
          <View style={styles.saveBtnWrap}>
            <GradientButton label="Save Changes" onPress={onSave} />
          </View>
        </View>
        <View style={styles.footerSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: spacing.xl },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  docsRow: {
    flexDirection: 'row',
    paddingBottom: spacing.md,
  },
  buttons: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  saveBtnWrap: { flex: 1 },
  footerSpacer: { height: 40 },
});
