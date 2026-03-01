import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../theme/constants';

export type TabId = 'home' | 'purchase' | 'calendar' | 'chats' | 'cart';

export type TabItem = {
  id: TabId;
  label: string;
  icon: string;
  iconFilled: string;
};

const TABS: TabItem[] = [
  { id: 'home', label: 'Home', icon: 'home-outline', iconFilled: 'home' },
  { id: 'purchase', label: 'Purchase', icon: 'bag-outline', iconFilled: 'bag' },
  { id: 'calendar', label: 'Calendar', icon: 'calendar-outline', iconFilled: 'calendar' },
  { id: 'chats', label: 'Chat', icon: 'chatbubbles-outline', iconFilled: 'chatbubbles' },
  { id: 'cart', label: 'Cart', icon: 'cart-outline', iconFilled: 'cart' },
];

export type BottomTabBarProps = {
  activeTab: TabId;
  onTabPress: (tab: TabId) => void;
  tabs?: TabItem[];
};

export function BottomTabBar({
  activeTab,
  onTabPress,
  tabs = TABS,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 12) }]}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const iconName = isActive ? tab.iconFilled : tab.icon;
        return (
          <Pressable
            key={tab.id}
            style={styles.tab}
            onPress={() => onTabPress(tab.id)}
            accessibilityRole="tab"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: isActive }}
          >
            <Ionicons
              name={iconName as 'home' | 'home-outline' | 'bag' | 'bag-outline' | 'calendar' | 'calendar-outline' | 'chatbubbles' | 'chatbubbles-outline' | 'cart' | 'cart-outline'}
              size={24}
              color={isActive ? colors.primary : colors.textMuted}
            />
            <Text
              style={[
                styles.tabLabel,
                isActive && styles.tabLabelActive,
              ]}
              maxFontSizeMultiplier={1.3}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceCard,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 12,
    paddingHorizontal: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 4,
  },
  tabLabelActive: {
    color: colors.primary,
    fontWeight: '600',
  },
});