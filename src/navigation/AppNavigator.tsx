import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomTabBar } from '../components';
import type { TabId } from '../components';
import { HomeStack } from './HomeStack';
import { PurchaseStack } from './PurchaseStack';
import { CalendarStack } from './CalendarStack';
import { ChatsStack } from './ChatsStack';
import { CartStack } from './CartStack';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';

export type RootTabParamList = {
  Home: undefined;
  Purchase: undefined;
  Calendar: undefined;
  Chats: undefined;
  Cart: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const ROUTE_TO_TAB: Record<string, TabId> = {
  Home: 'home',
  Purchase: 'purchase',
  Calendar: 'calendar',
  Chats: 'chats',
  Cart: 'cart',
};

export function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => {
        const currentRoute = props.state.routes[props.state.index];
        const activeTab = ROUTE_TO_TAB[currentRoute?.name] ?? 'home';
        return (
          <BottomTabBar
            activeTab={activeTab}
            onTabPress={(tab) => {
              const routeName = Object.keys(ROUTE_TO_TAB).find(
                (r) => ROUTE_TO_TAB[r as keyof typeof ROUTE_TO_TAB] === tab,
              );
              if (routeName) props.navigation.navigate(routeName as keyof RootTabParamList);
            }}
          />
        );
      }}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Purchase" component={PurchaseStack} />
      <Tab.Screen name="Calendar" component={CalendarStack} />
      <Tab.Screen name="Chats" component={ChatsStack} />
      <Tab.Screen name="Cart" component={CartStack} />
    </Tab.Navigator>
  );
}
