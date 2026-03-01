import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Circle } from 'react-native-svg';
import { colors, spacing, typography, cardShadow } from '../theme/constants';

export type AppointmentsChartProps = {
  title?: string;
  /** Labels for X axis (e.g. ['Mon 10', 'Tues 11', ...]) */
  labels: string[];
  /** Y values (same length as labels). Chart will scale to max. */
  data: number[];
  /** Highlight index (e.g. today) */
  highlightIndex?: number;
  /** Label for highlighted point (e.g. "238 Today Appointments") */
  highlightLabel?: string;
};

const CHART_HEIGHT = 160;
const PADDING = { top: 8, right: 8, bottom: 24, left: 8 };

export function AppointmentsChart({
  title = 'Today Appointments',
  labels,
  data,
  highlightIndex = 4,
  highlightLabel = '238 Today Appointments',
}: AppointmentsChartProps) {
  const width = 320;
  const chartWidth = width - PADDING.left - PADDING.right;
  const chartHeight = CHART_HEIGHT - PADDING.top - PADDING.bottom;
  const maxY = Math.max(...data, 1);
  const points = data.map((y, i) => {
    const x = PADDING.left + (i / (data.length - 1 || 1)) * chartWidth;
    const yNorm = PADDING.top + chartHeight - (y / maxY) * chartHeight;
    return `${x},${yNorm}`;
  });
  const linePath = `M ${points.join(' L ')}`;
  const areaPath = `${linePath} L ${PADDING.left + chartWidth},${PADDING.top + chartHeight} L ${PADDING.left},${PADDING.top + chartHeight} Z`;

  return (
    <View style={[styles.container, { width }]}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.chartWrapper}>
        <Svg width={width} height={CHART_HEIGHT}>
          <Defs>
            <LinearGradient
              id="chartFill"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <Stop offset="0" stopColor={colors.chartLine} stopOpacity={0.3} />
              <Stop offset="1" stopColor={colors.chartFill} stopOpacity={0} />
            </LinearGradient>
          </Defs>
          <Path d={areaPath} fill="url(#chartFill)" />
          <Path
            d={linePath}
            fill="none"
            stroke={colors.chartLine}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {typeof highlightIndex === 'number' &&
            data[highlightIndex] !== undefined && (
              <>
                <Path
                  d={`M ${PADDING.left + (highlightIndex / (data.length - 1 || 1)) * chartWidth},${PADDING.top + chartHeight} V ${PADDING.top + chartHeight - (data[highlightIndex] / maxY) * chartHeight}`}
                  stroke={colors.chartLine}
                  strokeWidth={2}
                  strokeDasharray="4,2"
                />
                <Circle
                  cx={PADDING.left + (highlightIndex / (data.length - 1 || 1)) * chartWidth}
                  cy={PADDING.top + chartHeight - (data[highlightIndex] / maxY) * chartHeight}
                  r={6}
                  fill={colors.chartLine}
                  stroke="#fff"
                  strokeWidth={2}
                />
              </>
            )}
        </Svg>
        {highlightLabel && (
          <View
            style={[
              styles.highlightLabel,
              {
                left:
                  PADDING.left +
                  (highlightIndex / (data.length - 1 || 1)) * chartWidth -
                  60,
              },
            ]}
          >
            <Text style={styles.highlightLabelText}>{highlightLabel}</Text>
          </View>
        )}
      </View>
      <View style={styles.labelsRow}>
        {labels.map((label, i) => (
          <Text key={i} style={styles.label} numberOfLines={1}>
            {label}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
    alignSelf: 'center',
    backgroundColor: colors.surfaceCard,
    borderRadius: 16,
    padding: spacing.md,
    ...cardShadow,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.md,
  },
  chartWrapper: {
    position: 'relative',
    height: CHART_HEIGHT,
  },
  highlightLabel: {
    position: 'absolute',
    top: 0,
    backgroundColor: colors.surface,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    ...cardShadow,
  },
  highlightLabelText: {
    fontSize: 12,
    color: colors.text,
    fontWeight: '600',
  },
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: PADDING.left,
    marginTop: -4,
  },
  label: {
    fontSize: 11,
    color: colors.textMuted,
    flex: 1,
    textAlign: 'center',
  },
});
