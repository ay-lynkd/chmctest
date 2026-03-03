import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PurchaseScreen } from '../features/patient/screens/PurchaseScreen';
import { PurchaseHomeScreen } from '../features/patient/screens/PurchaseHomeScreen';
import { LabDetailsScreen } from '../features/patient/screens/LabDetailsScreen';
import type { LabDetailsRouteParams } from '../screens/LabDetailsScreen';
import { ProductViewScreen } from '../features/patient/screens/ProductViewScreen';
import { BookingFormScreen } from '../features/patient/screens/booking/BookingFormScreen';
import { SelectServicesScreen } from '../features/patient/screens/SelectServicesScreen';
import { BookingDateTimeScreen } from '../features/patient/screens/booking/BookingDateTimeScreen';

export type PurchaseStackParamList = {
  PurchaseHome: undefined;
  Purchase: { category?: 'medicine' | 'labs' | 'tests' } | undefined;
  ProductView: { productId?: string };
  LabDetails: LabDetailsRouteParams;
  BookingForm: undefined;
  SelectServices: undefined;
  BookingDateTime: undefined;
};

const Stack = createNativeStackNavigator<PurchaseStackParamList>();

export function PurchaseStack() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="PurchaseHome"
    >
      <Stack.Screen name="PurchaseHome" component={PurchaseHomeScreen} />
      <Stack.Screen name="Purchase" component={PurchaseScreen} />
      <Stack.Screen name="ProductView" component={ProductViewScreen} />
      <Stack.Screen name="LabDetails" component={LabDetailsScreen} />
      <Stack.Screen name="BookingForm" component={BookingFormScreen} />
      <Stack.Screen name="SelectServices" component={SelectServicesScreen} />
      <Stack.Screen name="BookingDateTime" component={BookingDateTimeScreen} />
    </Stack.Navigator>
  );
}
