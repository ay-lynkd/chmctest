import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CartScreen } from '../features/patient/screens/CartScreen';
import { CheckoutScreen } from '../features/patient/screens/CheckoutScreen';
import { PaymentScreen } from '../features/patient/screens/PaymentScreen';
import { OrderConfirmationScreen } from '../features/patient/screens/OrderConfirmationScreen';

export type CartStackParamList = {
  Cart: undefined;
  Checkout: undefined;
  Payment: undefined;
  OrderConfirmation: undefined;
};

const Stack = createNativeStackNavigator<CartStackParamList>();

export function CartStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="Payment" component={PaymentScreen} />
      <Stack.Screen name="OrderConfirmation" component={OrderConfirmationScreen} />
    </Stack.Navigator>
  );
}
