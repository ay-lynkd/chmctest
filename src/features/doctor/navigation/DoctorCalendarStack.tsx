import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DoctorAppointmentsScreen } from '../screens/DoctorAppointmentsScreen';
import { AppointmentDetailsScreen } from '../../../screens/AppointmentDetailsScreen';
import type { AppointmentDetailsRouteParams } from '../../../screens/AppointmentDetailsScreen';

export type DoctorCalendarStackParamList = {
  DoctorAppointmentsList: undefined;
  AppointmentDetails: AppointmentDetailsRouteParams;
};

const Stack = createNativeStackNavigator<DoctorCalendarStackParamList>();

export function DoctorCalendarStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="DoctorAppointmentsList"
        component={DoctorAppointmentsScreen}
      />
      <Stack.Screen
        name="AppointmentDetails"
        component={AppointmentDetailsScreen}
      />
    </Stack.Navigator>
  );
}

