import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SplashScreen } from '../features/shared/screens/signup/SplashScreen';
import { LoginScreen } from '../features/shared/screens/auth/LoginScreen';
import { PhoneLoginScreen } from '../features/shared/screens/auth/PhoneLoginScreen';
import { ForgotPasswordScreen } from '../features/shared/screens/auth/ForgotPasswordScreen';
import { SignupStack } from './SignupStack';
import { PatientTabs } from '../features/patient/navigation/PatientTabs';
import { VendorTabs } from '../features/vendor/navigation/VendorTabs';
import { DoctorTabs } from '../features/doctor/navigation/DoctorTabs';

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  PhoneLogin: undefined;
  ForgotPassword: undefined;
  Signup: undefined;
  Main: undefined;
  VendorMain: undefined;
  DoctorMain: undefined;
};

export type RootNavigationProp = NativeStackNavigationProp<RootStackParamList, keyof RootStackParamList>;

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="Splash"
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="PhoneLogin" component={PhoneLoginScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="Signup" component={SignupStack} />
      <Stack.Screen name="Main" component={PatientTabs} />
      <Stack.Screen name="VendorMain" component={VendorTabs} />
      <Stack.Screen name="DoctorMain" component={DoctorTabs} />
    </Stack.Navigator>
  );
}
