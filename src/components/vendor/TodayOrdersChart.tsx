import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, {
  Path,
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Line,
  Text as SvgText,
  Rect,
} from 'react-native-svg';
import { cardShadow } from '../../theme/constants';

const CW = 340;
const CH = 175;
const CPL = 6;
const CPR = 6;
const CPT = 8;
const CPB = 16;

const RAW_Y = [
  0.55, 0.50, 0.58, 0.52, 0.60, 0.68, 0.72, 0.70,
  0.75, 0.82, 0.80, 0.88, 0.92, 0.90, 0.83, 0.76,
  0.68, 0.54, 0.46, 0.39, 0.34, 0.31, 0.29, 0.27,
  0.29, 0.35, 0.43, 0.51, 0.62, 0.60, 0.54, 0.49,
  0.47, 0.45, 0.44, 0.46, 0.48, 0.46, 0.44, 0.42,
  0.41, 0.41, 0.41, 0.41, 0.41, 0.41, 0.41, 0.41,
];

const COL_X = Array.from({ length: 6 }, (_, i) =>
  CPL + (i / 5) * (CW - CPL - CPR),
);
const HIGHLIGHT_COL = 4;
const HIGHLIGHT_X = COL_X[HIGHLIGHT_COL];

function buildPoints() {
  const n = RAW_Y.length;
  const W = CW - CPL - CPR;
  const H = CH - CPT - CPB;
  return RAW_Y.map((v, i) => ({
    x: CPL + (i / (n - 1)) * W,
    y: CPT + H - v * H,
  }));
}

function toCubicBezier(pts: { x: number; y: number }[]) {
  if (pts.length < 2) return '';
  let d = `M${pts[0].x.toFixed(2)},${pts[0].y.toFixed(2)}`;
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i - 1], c = pts[i];
    const mx = (p.x + c.x) / 2;
    d += ` C${mx.toFixed(2)},${p.y.toFixed(2)} ${mx.toFixed(2)},${c.y.toFixed(2)} ${c.x.toFixed(2)},${c.y.toFixed(2)}`;
  }
  return d;
}

const ALL_PTS = buildPoints();
const SOLID_PTS = ALL_PTS.filter(p => p.x <= HIGHLIGHT_X + 0.5);
const DASHED_PTS = ALL_PTS.filter(p => p.x >= HIGHLIGHT_X - 0.5);

const SOLID_PATH = toCubicBezier(SOLID_PTS);
const DASHED_PATH = toCubicBezier(DASHED_PTS);

const AREA_PATH =
  SOLID_PATH +
  ` L${SOLID_PTS[SOLID_PTS.length - 1].x.toFixed(2)},${(CH - CPB).toFixed(2)}` +
  ` L${SOLID_PTS[0].x.toFixed(2)},${(CH - CPB).toFixed(2)} Z`;

const TT_W = 162;
const TT_H = 34;
const TT_X = HIGHLIGHT_X - TT_W - 10;
const TT_Y = CPT + (CH - CPT - CPB) * 0.20;

const X_LABELS = [
  { day: 'Mon', date: '10' },
  { day: 'Tues', date: '11' },
  { day: 'Weds', date: '12' },
  { day: 'Thurs', date: '13' },
  { day: 'Fri', date: '14' },
  { day: 'Sat', date: '15' },
];

export function TodayOrdersChart() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Today Orders</Text>

      <View style={styles.labelsRow}>
        {X_LABELS.map((lbl, i) => {
          const active = i === HIGHLIGHT_COL;
          return (
            <View key={i} style={styles.col}>
              <Text style={[styles.dayName, active && styles.dayNameActive]}>{lbl.day}</Text>
              <Text style={[styles.dateNum, active && styles.dateNumActive]}>{lbl.date}</Text>
              <View style={active ? styles.dot : styles.dotEmpty} />
            </View>
          );
        })}
      </View>

      <Svg width={CW} height={CH} style={{ alignSelf: 'center' }}>
        <Defs>
          <SvgLinearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="#5B8FF9" stopOpacity="0.48" />
            <Stop offset="100%" stopColor="#5B8FF9" stopOpacity="0.02" />
          </SvgLinearGradient>
        </Defs>

        {COL_X.map((x, i) => (
          <Line key={i} x1={x} y1={CPT} x2={x} y2={CH - CPB}
            stroke="#C8CDD8" strokeWidth="1" strokeDasharray="4,5" />
        ))}

        <Path d={AREA_PATH} fill="url(#areaFill)" />
        <Path d={SOLID_PATH} fill="none" stroke="#5B8FF9" strokeWidth="2.5"
          strokeLinejoin="round" strokeLinecap="round" />
        <Path d={DASHED_PATH} fill="none" stroke="#5B8FF9" strokeWidth="2.5"
          strokeDasharray="7,6" strokeLinejoin="round" strokeLinecap="round" />

        <Line x1={HIGHLIGHT_X} y1={CPT} x2={HIGHLIGHT_X} y2={CH - CPB}
          stroke="#5B8FF9" strokeWidth="1.5" />

        <Rect x={TT_X + 1} y={TT_Y + 2} width={TT_W} height={TT_H}
          rx="12" ry="12" fill="rgba(0,0,0,0.06)" />
        <Rect x={TT_X} y={TT_Y} width={TT_W} height={TT_H}
          rx="12" ry="12" fill="#FFFFFF" />
        <SvgText x={TT_X + 14} y={TT_Y + 22} fontSize="15" fontWeight="700" fill="#5B8FF9">238</SvgText>
        <SvgText x={TT_X + 50} y={TT_Y + 22} fontSize="13" fill="#374151">Today Appointments</SvgText>
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingTop: 18,
    paddingHorizontal: 10,
    paddingBottom: 10,
    marginBottom: 20,
    ...cardShadow,
  },
  title: { fontSize: 18, fontWeight: '800', color: '#111827', marginBottom: 14, paddingHorizontal: 4 },
  labelsRow: { flexDirection: 'row', paddingHorizontal: CPL, marginBottom: 2 },
  col: { flex: 1, alignItems: 'center' },
  dayName: { fontSize: 11, color: '#9CA3AF', fontWeight: '400' },
  dayNameActive: { color: '#374151', fontWeight: '600' },
  dateNum: { fontSize: 13, color: '#374151', fontWeight: '700', marginTop: 1, marginBottom: 4 },
  dateNumActive: { color: '#111827', fontWeight: '800' },
  dot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: '#5B8FF9' },
  dotEmpty: { width: 7, height: 7 },
});
