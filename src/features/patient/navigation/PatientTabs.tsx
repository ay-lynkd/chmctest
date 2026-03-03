import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { BottomTabBar } from '../../../components';
import type { TabId } from '../../../components';
import { HomeStack } from '../../../navigation/HomeStack';
import { PurchaseStack } from '../../../navigation/PurchaseStack';
import { CalendarStack } from '../../../navigation/CalendarStack';
import { CartStack } from '../../../navigation/CartStack';
import { ChatsStack } from '../../shared/navigation/ChatsStack';

export type PatientTabParamList = {
  Home: undefined;
  Purchase: undefined;
  Calendar: undefined;
  Chats: undefined;
  Cart: undefined;
};

const Tab = createBottomTabNavigator<PatientTabParamList>();

const ROUTE_TO_TAB: Record<string, TabId> = {
  Home:     'home',
  Purchase: 'purchase',
  Calendar: 'calendar',
  Chats:    'chats',
  Cart:     'cart',
};

const HIDE_TAB_BAR_ON: string[] = [
  'Cart',
  'Checkout',
  'Payment',
  'ProductView',
  'LabDetails',
  'DoctorDetails',
  'ChatRoom',
  'AppointmentDetails',
  'BookingForm',
  'BookingDateTime',
  'SelectServices',
  'Profile',
  'Notification',
];

function shouldHideTabBar(route: object): boolean {
  const focusedRoute = getFocusedRouteNameFromRoute(route as any);
  if (!focusedRoute) return false;
  return HIDE_TAB_BAR_ON.includes(focusedRoute);
}

export function PatientTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => {
        const currentRoute = props.state.routes[props.state.index];

        const hide = shouldHideTabBar(currentRoute);
        if (hide) return null;

        const activeTab = ROUTE_TO_TAB[currentRoute?.name] ?? 'home';

        return (
          <BottomTabBar
            activeTab={activeTab}
            onTabPress={(tab) => {
              const routeName = Object.keys(ROUTE_TO_TAB).find(
                (r) => ROUTE_TO_TAB[r as keyof typeof ROUTE_TO_TAB] === tab,
              );
              if (routeName)
                props.navigation.navigate(routeName as keyof PatientTabParamList);
            }}
          />
        );
      }}
    >
      <Tab.Screen name="Home"     component={HomeStack}     />
      <Tab.Screen name="Purchase" component={PurchaseStack} />
      <Tab.Screen name="Calendar" component={CalendarStack} />
      <Tab.Screen name="Chats"    component={ChatsStack}    />
      <Tab.Screen name="Cart"     component={CartStack}     />
    </Tab.Navigator>
  );
}

