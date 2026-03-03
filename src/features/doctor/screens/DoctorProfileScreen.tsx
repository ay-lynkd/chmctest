import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { DocumentCard } from '../../../components';
import { colors, spacing, borderRadius, cardShadow } from '../../../theme/constants';

const SPECIALTIES = ['#Dentist', '#Pediatrician'];
const DOCUMENTS = [
  { id: '1', title: 'Prescription_March..', date: '12 Mar 2025' },
  { id: '2', title: 'Prescription_March..', date: '12 Mar 2025' },
  { id: '3', title: 'Prescription_March..', date: '12 Mar 2025' },
];

export function DoctorProfileScreen() {
  const navigation = useNavigation();

  const onBack = () => navigation.goBack();

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={onBack} hitSlop={12}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileSection}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar} />
          </View>
          <Text style={styles.name}>Dr. Chloe</Text>
          <View style={styles.onlineRow}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>• Online</Text>
          </View>
          <View style={styles.actionRow}>
            <Pressable style={[styles.actionBtn, styles.callBtn]} hitSlop={8}>
              <Ionicons name="call" size={22} color="#FFFFFF" />
            </Pressable>
            <Pressable style={[styles.actionBtn, styles.videoBtn]} hitSlop={8}>
              <Ionicons name="videocam" size={22} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.aboutText}>
            Dr. Robert Johnson is the top most Cardiologist specialist in Nanyang Hospital at London. She is available for private consultation.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Doctor Specialist</Text>
          <View style={styles.tagsRow}>
            {SPECIALTIES.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Documents</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.documentsScroll}
          >
            {DOCUMENTS.map((doc) => (
              <DocumentCard key={doc.id} title={doc.title} date={doc.date} />
            ))}
          </ScrollView>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Photos</Text>
          <View style={styles.photosGrid}>
            {[1, 2, 3, 4].map((i) => (
              <View key={i} style={styles.photoCell} />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surfaceCard,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: { padding: spacing.xs },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: spacing.xl },
  profileSection: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  avatarWrap: { marginBottom: spacing.sm },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.surface,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  onlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success,
    marginRight: 4,
  },
  onlineText: {
    fontSize: 14,
    color: colors.success,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  actionBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callBtn: { backgroundColor: colors.chatCallGreen },
  videoBtn: { backgroundColor: colors.chatVideoOrange },
  card: {
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...cardShadow,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  aboutText: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 22,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tag: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.chartFill,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
  documentsScroll: {
    paddingRight: spacing.md,
  },
  photosGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  photoCell: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
  },
});

