import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { BottomTabBar } from '../../../components';
import type { TabId } from '../../../components';
import { VendorHomeScreen } from '../screens/VendorHomeScreen';
import { VendorStoreScreen } from '../screens/VendorStoreScreen';
import { VendorProductDetailsScreen } from '../screens/VendorProductDetailsScreen';
import { VendorEditProductScreen } from '../screens/VendorEditProductScreen';
import { ChatsStack } from '../../shared/navigation/ChatsStack';
import { DoctorProfileScreen } from '../../doctor/screens/DoctorProfileScreen';
import { PrescriptionScreen } from '../../doctor/screens/PrescriptionScreen';
import { VendorOrdersScreen } from '../screens/VendorOrdersScreen';
import { VendorPendingOrdersScreen } from '../screens/VendorPendingOrdersScreen';
import { VendorOrderStatusScreen } from '../screens/VendorOrderStatusScreen';
import { VendorOrderDetailsScreen } from '../screens/VendorOrderDetailsScreen';
import { VendorScheduleDeliveryScreen } from '../screens/VendorScheduleDeliveryScreen';
import { VendorAddDeliveryBoyScreen } from '../screens/VendorAddDeliveryBoyScreen';
import { VendorDeclineOrderScreen } from '../screens/VendorDeclineOrderScreen';
import { VendorOrderTrackingScreen } from '../screens/VendorOrderTrackingScreen';
import { VendorWalletScreen } from '../screens/VendorWalletScreen';
import { VendorWithdrawScreen } from '../screens/VendorWithdrawScreen';
import { VendorSendMoneyScreen } from '../screens/VendorSendMoneyScreen';
import { VendorInvoicesScreen } from '../screens/VendorInvoicesScreen';
import { ProductViewScreen } from '../../patient/screens/ProductViewScreen';

const VENDOR_TABS: { id: TabId; label: string; icon: string; iconFilled: string }[] = [
  { id: 'home',     label: 'Home',   icon: 'home-outline',         iconFilled: 'home' },
  { id: 'purchase', label: 'Store',  icon: 'storefront-outline',   iconFilled: 'storefront' },
  { id: 'calendar', label: 'Orders', icon: 'receipt-outline',      iconFilled: 'receipt' },
  { id: 'chats',    label: 'Chats',  icon: 'chatbubbles-outline',  iconFilled: 'chatbubbles' },
];

const ROUTE_TO_TAB: Record<string, TabId> = {
  VendorHome: 'home',
  Store: 'purchase',
  Orders: 'calendar',
  VendorChats: 'chats',
};

const HIDE_TAB_BAR_ON: string[] = [
  'ChatRoom',
  'DoctorProfile',
  'Prescription',
  'VendorEditProduct',
];

function shouldHideTabBar(route: object): boolean {
  const focusedRoute = getFocusedRouteNameFromRoute(route as any);
  if (!focusedRoute) return false;
  return HIDE_TAB_BAR_ON.includes(focusedRoute);
}

export type VendorTabParamList = {
  VendorHome: undefined;
  Store: undefined;
  Orders: undefined;
  VendorChats: undefined;
};

const Tab = createBottomTabNavigator<VendorTabParamList>();

const VendorHomeStack = createNativeStackNavigator();
function VendorHomeStackScreen() {
  return (
    <VendorHomeStack.Navigator screenOptions={{ headerShown: false }}>
      <VendorHomeStack.Screen name="VendorHomePage" component={VendorHomeScreen} />
      <VendorHomeStack.Screen name="VendorWallet" component={VendorWalletScreen} />
      <VendorHomeStack.Screen name="VendorWithdraw" component={VendorWithdrawScreen} />
      <VendorHomeStack.Screen name="VendorSendMoney" component={VendorSendMoneyScreen} />
      <VendorHomeStack.Screen name="VendorInvoices" component={VendorInvoicesScreen} />
    </VendorHomeStack.Navigator>
  );
}

const VendorStoreStack = createNativeStackNavigator();
function VendorStoreStackScreen() {
  return (
    <VendorStoreStack.Navigator screenOptions={{ headerShown: false }}>
      <VendorStoreStack.Screen name="VendorStoreHome" component={VendorStoreScreen} />
      <VendorStoreStack.Screen
        name="VendorProductDetails"
        component={VendorProductDetailsScreen}
      />
      <VendorStoreStack.Screen
        name="VendorProductView"
        component={ProductViewScreen}
      />
      <VendorStoreStack.Screen
        name="VendorEditProduct"
        component={VendorEditProductScreen}
      />
    </VendorStoreStack.Navigator>
  );
}

const VendorOrdersStack = createNativeStackNavigator();
function VendorOrdersStackScreen() {
  return (
    <VendorOrdersStack.Navigator screenOptions={{ headerShown: false }}>
      <VendorOrdersStack.Screen name="VendorOrders" component={VendorOrdersScreen} />
      <VendorOrdersStack.Screen
        name="VendorPendingOrders"
        component={VendorPendingOrdersScreen}
      />
      <VendorOrdersStack.Screen
        name="VendorOrderStatus"
        component={VendorOrderStatusScreen}
      />
      <VendorOrdersStack.Screen
        name="VendorOrderDetails"
        component={VendorOrderDetailsScreen}
      />
      <VendorOrdersStack.Screen
        name="VendorScheduleDelivery"
        component={VendorScheduleDeliveryScreen}
      />
      <VendorOrdersStack.Screen
        name="VendorAddDeliveryBoy"
        component={VendorAddDeliveryBoyScreen}
      />
      <VendorOrdersStack.Screen
        name="VendorDeclineOrder"
        component={VendorDeclineOrderScreen}
      />
      <VendorOrdersStack.Screen
        name="VendorOrderTracking"
        component={VendorOrderTrackingScreen}
      />
    </VendorOrdersStack.Navigator>
  );
}

export function VendorTabs() {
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
            tabs={VENDOR_TABS}
            onTabPress={(tab) => {
              const routeName = Object.keys(ROUTE_TO_TAB).find(
                (r) => ROUTE_TO_TAB[r] === tab,
              );
              if (routeName) props.navigation.navigate(routeName);
            }}
          />
        );
      }}
    >
      <Tab.Screen name="VendorHome" component={VendorHomeStackScreen} />
      <Tab.Screen name="Store" component={VendorStoreStackScreen} />
      <Tab.Screen name="Orders" component={VendorOrdersStackScreen} />
      <Tab.Screen name="VendorChats" component={ChatsStack} />
    </Tab.Navigator>
  );
}

