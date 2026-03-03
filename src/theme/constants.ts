/**
 * App theme — pixel-aligned with design.
 * Background #F8F8FA, cards #FFFFFF, surfaces #F0F0F0, blue #007AFF, green #4CAF50.
 */
export const colors = {
  /** Links, badge, chart, active tab */
  primary: '#007AFF',
  primaryDark: '#0056CC',
  /** Selected "Today" button, up trend */
  accent: '#4CAF50',
  accentDark: '#388E3C',
  /** Screen background */
  background: '#F8F8F8',
  /** Search bar, quick action circles, segment container */
  surface: '#F0F0F0',
  surfaceCard: '#FFFFFF',
  /** Primary text */
  text: '#333333',
  /** Secondary / meta text */
  textSecondary: '#888888',
  /** Placeholder, muted labels */
  textMuted: '#A0A0A0',
  border: '#E5E5E5',
  /** Down trend, emergency */
  error: '#FF3B30',
  /** Up trend */
  success: '#4CAF50',
  /** Wallet icon */
  purple: '#AF52DE',
  purpleLight: '#F3E5F5',
  /** Chart line and fill */
  chartLine: '#007AFF',
  chartFill: '#E3F2FD',
  /** Notification badge */
  badge: '#007AFF',
  /** Bed icon, chat action button */
  orange: '#FF9500',
  /** Doctors icon */
  yellow: '#FFCC00',
  /** Calendar: Past status badge (dark blue/grey) */
  statusPast: '#2C3A4B',
  /** Calendar: Cancelled status badge */
  statusCancelled: '#F97A7B',
  /** Calendar: filter tab active (teal/green) */
  filterActive: '#00C698',
  /** Signup: gradient button / cards */
  signupBlue: '#6B8EFF',
  signupBlueDark: '#4A6AF7',
  /** Signup: light blue card (splash, OTP secondary button border) */
  signupCardBlue: '#E8F0FE',
  /** Signup: wave / accent */
  signupAccent: '#5A52D5',
  /** User: category pill selected (green) */
  categorySelected: '#4CAF50',
  /** User: gradient card (turquoise to blue) */
  cardGradientStart: '#6DE1FF',
  cardGradientEnd: '#6A8BFF',
  /** User: discount badge */
  discountOrange: '#FF9800',
  /** Chat: incoming message bubble */
  chatBubbleIncoming: '#E8E8E8',
  /** Chat: outgoing message bubble */
  chatBubbleOutgoing: '#FFFFFF',
  /** Chat: call button (green) */
  chatCallGreen: '#34C759',
  /** Chat: video button (orange) */
  chatVideoOrange: '#FF9500',
  /** Chat: prescription/file card background */
  chatFileCard: '#E8F0FE',
  /** Prescription: discount amount (cyan/blue) */
  prescriptionDiscount: '#00A3E0',
  /** Search bar icons (navy) */
  searchIcon: '#1E2554',
  /** \"Show all\" links */
  showAll: '#4D89FD',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
} as const;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
} as const;

/** Card shadow — subtle elevation */
export const cardShadow = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.06,
  shadowRadius: 8,
  elevation: 3,
} as const;

export const typography = {
  title: { fontSize: 20, fontWeight: '700' as const },
  subtitle: { fontSize: 16, fontWeight: '600' as const },
  body: { fontSize: 14, fontWeight: '400' as const },
  caption: { fontSize: 12, fontWeight: '400' as const },
  small: { fontSize: 11, fontWeight: '400' as const },
} as const;
