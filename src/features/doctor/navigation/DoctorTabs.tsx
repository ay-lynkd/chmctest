import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { BottomTabBar } from '../../../components';
import type { TabId } from '../../../components';
import { HomeScreen } from '../screens/HomeScreen';
import { DoctorWalletScreen } from '../screens/DoctorWalletScreen';
import { ChatsStack } from '../../shared/navigation/ChatsStack';
import { DoctorCalendarStack } from './DoctorCalendarStack';

export type DoctorTabParamList = {
  DoctorHome: undefined;
  DoctorCalendar: undefined;
  DoctorChats: undefined;
  DoctorWallet: undefined;
};

const DOCTOR_TABS: { id: TabId; label: string; icon: string; iconFilled: string }[] = [
  { id: 'home',    label: 'Home',    icon: 'home-outline',        iconFilled: 'home' },
  { id: 'calendar', label: 'Calendar', icon: 'calendar-outline',    iconFilled: 'calendar' },
  { id: 'chats',   label: 'Chats',   icon: 'chatbubbles-outline', iconFilled: 'chatbubbles' },
  // Reuse the existing `cart` TabId to represent Wallet for doctors
  { id: 'cart',    label: 'Wallet',  icon: 'wallet-outline',      iconFilled: 'wallet' },
];

const ROUTE_TO_TAB: Record<keyof DoctorTabParamList, TabId> = {
  DoctorHome: 'home',
  DoctorCalendar: 'calendar',
  DoctorChats: 'chats',
  DoctorWallet: 'cart',
};

const HIDE_TAB_BAR_ON: string[] = [
  'ChatRoom',
  'DoctorProfile',
  'Prescription',
  'AppointmentDetails',
];

function shouldHideTabBar(route: object): boolean {
  const focusedRoute = getFocusedRouteNameFromRoute(route as any);
  if (!focusedRoute) return false;
  return HIDE_TAB_BAR_ON.includes(focusedRoute);
}

const Tab = createBottomTabNavigator<DoctorTabParamList>();

export function DoctorTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => {
        const currentRoute = props.state.routes[props.state.index];
        const hide = shouldHideTabBar(currentRoute);
        if (hide) return null;

        const activeTab = ROUTE_TO_TAB[currentRoute?.name as keyof DoctorTabParamList] ?? 'home';

        return (
          <BottomTabBar
            activeTab={activeTab}
            tabs={DOCTOR_TABS}
            onTabPress={(tab) => {
              const routeName = (Object.keys(ROUTE_TO_TAB) as (keyof DoctorTabParamList)[]).find(
                (r) => ROUTE_TO_TAB[r] === tab,
              );
              if (routeName) props.navigation.navigate(routeName);
            }}
          />
        );
      }}
    >
      <Tab.Screen name="DoctorHome" component={HomeScreen} />
      <Tab.Screen name="DoctorCalendar" component={DoctorCalendarStack} />
      <Tab.Screen name="DoctorChats" component={ChatsStack} />
      <Tab.Screen name="DoctorWallet" component={DoctorWalletScreen} />
    </Tab.Navigator>
  );
}

