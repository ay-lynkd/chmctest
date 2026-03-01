import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, Pressable, SectionList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { NavHeader } from '../../components';
import { colors, spacing, borderRadius, cardShadow } from '../../theme/constants';

type NotificationFilter = 'all' | 'chat' | 'calls' | 'video';

const FILTERS: { id: NotificationFilter; label: string; icon: string }[] = [
  { id: 'all', label: 'All', icon: 'notifications' },
  { id: 'chat', label: 'Chat', icon: 'chatbubble' },
  { id: 'calls', label: 'Calls', icon: 'call' },
  { id: 'video', label: 'Video Call', icon: 'videocam' },
];

type NotificationItem = {
  id: string;
  initial: string;
  color: string;
  title: string;
  sub: string;
};

const NOTIFICATIONS_TODAY: NotificationItem[] = [
  { id: '1', initial: 'R', color: colors.chatVideoOrange, title: 'Reminder for Video Call Consultation', sub: '@ 12:00 PM Today' },
  { id: '2', initial: 'R', color: colors.primary, title: 'Reminder for Voice Call Consultation', sub: '@ 12:00 PM Today' },
  { id: '3', initial: 'H', color: colors.purple, title: 'Service Booked', sub: 'Harshitha booked the video call service' },
  { id: '4', initial: 'P', color: colors.accent, title: 'Payment Received', sub: '₹3000 received from the Karthik' },
];

const NOTIFICATIONS_YESTERDAY: NotificationItem[] = NOTIFICATIONS_TODAY.map((n, i) => ({
  ...n,
  id: `y${i}`,
  sub: n.sub.replace('Today', 'Yesterday'),
}));

const SECTIONS = [
  { title: 'Today', data: NOTIFICATIONS_TODAY },
  { title: 'Yesterday', data: NOTIFICATIONS_YESTERDAY },
];

export function NotificationScreen() {
  const navigation = useNavigation();
  const [filter, setFilter] = useState<NotificationFilter>('all');

  const onBack = useCallback(() => navigation.goBack(), [navigation]);

  const renderFilterPills = useCallback(
    () => (
      <View style={styles.filtersRow}>
        {FILTERS.map((f) => (
          <Pressable
            key={f.id}
            style={[styles.filterPill, filter === f.id && styles.filterPillActive]}
            onPress={() => setFilter(f.id)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={`Filter by ${f.label}`}
            accessibilityState={{ selected: filter === f.id }}
          >
            <Ionicons
              name={f.icon as 'notifications'}
              size={18}
              color={filter === f.id ? '#FFFFFF' : colors.textSecondary}
            />
            <Text style={[styles.filterLabel, filter === f.id && styles.filterLabelActive]} maxFontSizeMultiplier={1.3}>
              {f.label}
            </Text>
          </Pressable>
        ))}
      </View>
    ),
    [filter]
  );

  const renderItem = useCallback(
    ({ item }: { item: NotificationItem }) => (
      <View style={styles.notifCard} accessibilityLabel={`${item.title}. ${item.sub}`}>
        <View style={[styles.avatar, { backgroundColor: item.color }]}>
          <Text style={styles.avatarText}>{item.initial}</Text>
        </View>
        <View style={styles.notifContent}>
          <Text style={styles.notifTitle} maxFontSizeMultiplier={1.3}>{item.title}</Text>
          <Text style={styles.notifSub} maxFontSizeMultiplier={1.3}>{item.sub}</Text>
        </View>
      </View>
    ),
    []
  );

  const renderSectionHeader = useCallback(
    ({ section }: { section: { title: string } }) => (
      <Text style={styles.sectionTitle}>{section.title}</Text>
    ),
    []
  );

  const keyExtractor = useCallback((item: NotificationItem) => item.id, []);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Notification" onBack={onBack} />
      <SectionList
        sections={SECTIONS}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={keyExtractor}
        ListHeaderComponent={renderFilterPills}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  filtersRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  filterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
  },
  filterPillActive: {
    backgroundColor: colors.primary,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  filterLabelActive: {
    color: '#FFFFFF',
  },
  listContent: { paddingBottom: spacing.xl },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
    paddingHorizontal: spacing.md,
  },
  notifCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    marginHorizontal: spacing.md,
    ...cardShadow,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  notifContent: { flex: 1, minWidth: 0 },
  notifTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  notifSub: {
    fontSize: 13,
    color: colors.textSecondary,
  },
});
