import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { UserHomeScreen } from '../screens/UserHomeScreen';
import { QuickActionScreen } from '../screens/QuickActionScreen';
import { DoctorDetailsScreen } from '../screens/DoctorDetailsScreen';
import { DoctorBookingScreen } from '../screens/DoctorBookingScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { PersonalInformationScreen } from '../screens/profile/PersonalInformationScreen';
import { ShippingAddressScreen } from '../screens/profile/ShippingAddressScreen';
import { AddNewAddressScreen } from '../screens/profile/AddNewAddressScreen';
import { AddNewAddressMapScreen } from '../screens/profile/AddNewAddressMapScreen';
import { NotificationScreen } from '../screens/profile/NotificationScreen';
import { HealthRecordsScreen } from '../screens/profile/HealthRecordsScreen';
import type { DoctorDetailsRouteParams } from '../screens/DoctorDetailsScreen';
import type { DoctorBookingRouteParams } from '../screens/DoctorBookingScreen';

export type HomeStackParamList = {
  UserHome: undefined;
  QuickAction: undefined;
  DoctorDetails: DoctorDetailsRouteParams;
  DoctorBooking: DoctorBookingRouteParams;
  Profile: undefined;
  PersonalInformation: undefined;
  ShippingAddress: undefined;
  AddNewAddress: undefined;
  AddNewAddressMap: undefined;
  Notification: undefined;
  HealthRecords: undefined;
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="UserHome" component={UserHomeScreen} />
      <Stack.Screen name="QuickAction" component={QuickActionScreen} />
      <Stack.Screen name="DoctorDetails" component={DoctorDetailsScreen} />
      <Stack.Screen name="DoctorBooking" component={DoctorBookingScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="PersonalInformation" component={PersonalInformationScreen} />
      <Stack.Screen name="ShippingAddress" component={ShippingAddressScreen} />
      <Stack.Screen name="AddNewAddress" component={AddNewAddressScreen} />
      <Stack.Screen name="AddNewAddressMap" component={AddNewAddressMapScreen} />
      <Stack.Screen name="Notification" component={NotificationScreen} />
      <Stack.Screen name="HealthRecords" component={HealthRecordsScreen} />
    </Stack.Navigator>
  );
}
