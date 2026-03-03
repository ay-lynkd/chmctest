import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { cardShadow } from '../../theme/constants';

export type TrendDir = 'up' | 'down';

export type VendorSummaryCardData = {
  title: string;
  value: string;
  trendPercent: string;
  trendSuffix: string;
  trendDir: TrendDir;
  icon: React.ReactNode;
  cardBg?: string;
};

function TrendArrow({ direction }: { direction: TrendDir }) {
  const color = direction === 'up' ? '#00BD89' : '#E53935';
  const d = direction === 'up'
    ? 'M1,9 Q4,3 10,3 M8,1 L10,3 L8,5'
    : 'M1,3 Q4,9 10,9 M8,7 L10,9 L8,11';
  return (
    <Svg width={16} height={14} viewBox="0 0 12 12" style={{ marginRight: 4 }}>
      <Path d={d} stroke={color} strokeWidth="1.6" fill="none"
        strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function VendorSummaryCard({ data }: { data: VendorSummaryCardData }) {
  const trendColor = data.trendDir === 'up' ? '#00BD89' : '#E53935';
  return (
    <View style={[styles.card, data.cardBg ? { backgroundColor: data.cardBg } : undefined]}>
      <View style={styles.header}>
        {data.icon}
        <Text style={styles.title} numberOfLines={1}>{data.title}</Text>
      </View>
      <Text style={styles.value}>{data.value}</Text>
      <View style={styles.trendRow}>
        <TrendArrow direction={data.trendDir} />
        <Text style={[styles.trendPct, { color: trendColor }]}>{data.trendPercent}</Text>
        <Text style={styles.trendSuffix}> {data.trendSuffix}</Text>
      </View>
    </View>
  );
}

export function VendorSummaryRow({ left, right }: { left: VendorSummaryCardData; right: VendorSummaryCardData }) {
  return (
    <View style={styles.row}>
      <VendorSummaryCard data={left} />
      <VendorSummaryCard data={right} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  card: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 18, padding: 16, ...cardShadow },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  title: { fontSize: 14, fontWeight: '600', color: '#1A1A2E', flexShrink: 1 },
  value: { fontSize: 28, fontWeight: '800', color: '#1A1A2E', marginBottom: 8, letterSpacing: -0.5 },
  trendRow: { flexDirection: 'row', alignItems: 'center' },
  trendPct: { fontSize: 12, fontWeight: '700' },
  trendSuffix: { fontSize: 12, color: '#6B7280' },
});
