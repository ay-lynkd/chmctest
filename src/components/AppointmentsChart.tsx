import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Svg, {
  Path,
  Defs,
  LinearGradient,
  Stop,
  Circle,
  Line,
} from 'react-native-svg';
import { colors, spacing, cardShadow, borderRadius } from '../theme/constants';

export type AppointmentsChartProps = {
  title?: string;
  labels: string[];
  data: number[];
  highlightIndex?: number;
  highlightLabel?: string;
};

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_PADDING = spacing.md * 2;
const CHART_W = SCREEN_WIDTH - CARD_PADDING - 32; // 32 = screen horizontal padding
const CHART_H = 140;
const PAD = { top: 16, right: 8, bottom: 8, left: 8 };

export function AppointmentsChart({
  title = 'Today Appointments',
  labels,
  data,
  highlightIndex = 4,
  highlightLabel = '238 Today Appointments',
}: AppointmentsChartProps) {
  const cw = CHART_W - PAD.left - PAD.right;
  const ch = CHART_H - PAD.top - PAD.bottom;
  const maxY = Math.max(...data, 1);

  const pts = data.map((y, i) => ({
    x: PAD.left + (i / (data.length - 1)) * cw,
    y: PAD.top + ch - (y / maxY) * ch,
  }));

  // Smooth bezier path
  function smoothD(points: { x: number; y: number }[]) {
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[Math.max(i - 1, 0)];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[Math.min(i + 2, points.length - 1)];
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
    }
    return d;
  }

  const linePath = smoothD(pts);
  const fillPath =
    linePath +
    ` L ${pts[pts.length - 1].x} ${PAD.top + ch}` +
    ` L ${pts[0].x} ${PAD.top + ch} Z`;

  const hx = pts[highlightIndex]?.x ?? 0;
  const hy = pts[highlightIndex]?.y ?? 0;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>

      {/* Day labels row on top */}
      <View style={styles.labelsRow}>
        {labels.map((label, i) => {
          const isActive = i === highlightIndex;
          const parts = label.split(' ');
          return (
            <View key={i} style={styles.labelCol}>
              <Text style={[styles.labelDay, isActive && styles.labelDayActive]}>
                {parts[0]}
              </Text>
              <Text style={[styles.labelDate, isActive && styles.labelDateActive]}>
                {parts[1]}
              </Text>
              {isActive && <View style={styles.activeDot} />}
            </View>
          );
        })}
      </View>

      {/* Chart */}
      <View style={styles.chartWrap}>
        <Svg width={CHART_W} height={CHART_H}>
          <Defs>
            <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor={colors.chartLine} stopOpacity="0.3" />
              <Stop offset="100%" stopColor={colors.chartLine} stopOpacity="0.02" />
            </LinearGradient>
          </Defs>

          {/* Dashed vertical grid lines */}
          {pts.map((p, i) => (
            <Line
              key={i}
              x1={p.x}
              y1={PAD.top}
              x2={p.x}
              y2={PAD.top + ch}
              stroke="#E0E4EE"
              strokeWidth={1}
              strokeDasharray="4 3"
            />
          ))}

          {/* Fill */}
          <Path d={fillPath} fill="url(#grad)" />

          {/* Line */}
          <Path
            d={linePath}
            fill="none"
            stroke={colors.chartLine}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Highlight vertical line (solid blue) */}
          <Line
            x1={hx}
            y1={hy + 8}
            x2={hx}
            y2={PAD.top + ch}
            stroke={colors.chartLine}
            strokeWidth={2}
          />

          {/* Highlight dot */}
          <Circle cx={hx} cy={hy} r={5} fill={colors.chartLine} stroke="#fff" strokeWidth={2} />
        </Svg>

        {/* Inline highlight label */}
        <View
          style={[
            styles.highlightLabel,
            { left: Math.min(hx - 10, CHART_W - 180), top: hy - 10 },
          ]}
        >
          <Text style={styles.highlightValue}>
            {data[highlightIndex]}
          </Text>
          <Text style={styles.highlightText}> Today Appointments</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...cardShadow,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.md,
  },
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: PAD.left,
    marginBottom: 4,
  },
  labelCol: {
    alignItems: 'center',
    flex: 1,
  },
  labelDay: {
    fontSize: 11,
    color: colors.textMuted,
    fontWeight: '500',
  },
  labelDayActive: {
    color: colors.text,
    fontWeight: '700',
  },
  labelDate: {
    fontSize: 11,
    color: colors.textMuted,
  },
  labelDateActive: {
    color: colors.text,
    fontWeight: '700',
  },
  activeDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.chartLine,
    marginTop: 2,
  },
  chartWrap: {
    position: 'relative',
    height: CHART_H,
  },
  highlightLabel: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceCard,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    ...cardShadow,
  },
  highlightValue: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.chartLine,
  },
  highlightText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.text,
  },
});
