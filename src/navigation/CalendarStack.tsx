import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppointmentsScreen } from '../features/patient/screens/AppointmentsScreen';
import { AppointmentDetailsScreen } from '../screens/AppointmentDetailsScreen';
import type { AppointmentDetailsRouteParams } from '../screens/AppointmentDetailsScreen';

export type CalendarStackParamList = {
  AppointmentsList: undefined;
  AppointmentDetails: AppointmentDetailsRouteParams;
};

const Stack = createNativeStackNavigator<CalendarStackParamList>();

export function CalendarStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="AppointmentsList" component={AppointmentsScreen} />
      <Stack.Screen name="AppointmentDetails" component={AppointmentDetailsScreen} />
    </Stack.Navigator>
  );
}
