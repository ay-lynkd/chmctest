import React, { useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { NavHeader } from '../../components';
import { colors, spacing, borderRadius, cardShadow } from '../../theme/constants';

const RECORDS = [
  { id: '1', title: 'General Check Up', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit' },
  { id: '2', title: 'Sugar Check Up', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit' },
  { id: '3', title: 'Surgery Operation', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit' },
];

const HEALTH_RECORD_ITEM_HEIGHT = 120;
const HEALTH_RECORD_ITEM_MARGIN = 16;

export function HealthRecordsScreen() {
  const navigation = useNavigation();

  const onBack = useCallback(() => navigation.goBack(), [navigation]);

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: HEALTH_RECORD_ITEM_HEIGHT + HEALTH_RECORD_ITEM_MARGIN,
      offset: (HEALTH_RECORD_ITEM_HEIGHT + HEALTH_RECORD_ITEM_MARGIN) * index,
      index,
    }),
    []
  );

  const renderItem = useCallback(
    ({ item }: { item: (typeof RECORDS)[0] }) => (
      <View style={styles.card}>
        <View style={styles.imagePlaceholder} />
        <View style={styles.content}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
          <Pressable style={styles.downloadBtn} hitSlop={8}>
            <LinearGradient
              colors={[colors.signupBlue, colors.signupBlueDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.downloadBtnGradient}
            >
              <Text style={styles.downloadBtnText}>Download</Text>
            </LinearGradient>
          </Pressable>
        </View>
      </View>
    ),
    []
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Health Records" onBack={onBack} />
      <FlatList
        data={RECORDS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        getItemLayout={getItemLayout}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  listContent: { padding: spacing.md, paddingBottom: spacing.xl },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    marginBottom: spacing.md,
    ...cardShadow,
  },
  imagePlaceholder: {
    width: 100,
    height: 100,
    backgroundColor: colors.surface,
  },
  content: {
    flex: 1,
    padding: spacing.md,
    minWidth: 0,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  downloadBtn: {
    alignSelf: 'flex-start',
    borderRadius: borderRadius.sm,
    overflow: 'hidden',
  },
  downloadBtnGradient: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  downloadBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
