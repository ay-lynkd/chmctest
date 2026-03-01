import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PurchaseScreen } from '../screens/PurchaseScreen';
import { LabDetailsScreen } from '../screens/LabDetailsScreen';
import type { LabDetailsRouteParams } from '../screens/LabDetailsScreen';
import { ProductViewScreen } from '../screens/ProductViewScreen';
import { BookingFormScreen } from '../screens/booking/BookingFormScreen';
import { SelectServicesScreen } from '../screens/SelectServicesScreen';
import { BookingDateTimeScreen } from '../screens/booking/BookingDateTimeScreen';

export type PurchaseStackParamList = {
  Purchase: undefined;
  ProductView: { productId?: string };
  LabDetails: LabDetailsRouteParams;
  BookingForm: undefined;
  SelectServices: undefined;
  BookingDateTime: undefined;
};

const Stack = createNativeStackNavigator<PurchaseStackParamList>();

export function PurchaseStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Purchase" component={PurchaseScreen} />
      <Stack.Screen name="ProductView" component={ProductViewScreen} />
      <Stack.Screen name="LabDetails" component={LabDetailsScreen} />
      <Stack.Screen name="BookingForm" component={BookingFormScreen} />
      <Stack.Screen name="SelectServices" component={SelectServicesScreen} />
      <Stack.Screen name="BookingDateTime" component={BookingDateTimeScreen} />
    </Stack.Navigator>
  );
}
