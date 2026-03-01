import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RoleSelectionScreen } from '../screens/signup/RoleSelectionScreen';
import type { SignupRole } from '../screens/signup/RoleSelectionScreen';
import { OTPVerificationScreen } from '../screens/signup/OTPVerificationScreen';
import { EnterDetailsScreen } from '../screens/signup/EnterDetailsScreen';
import { KYCDetailsScreen } from '../screens/signup/KYCDetailsScreen';
import { FeeDetailsScreen } from '../screens/signup/FeeDetailsScreen';

export type SignupStackParamList = {
  RoleSelection: undefined;
  OTPVerification: { role: SignupRole };
  EnterDetails: { role: SignupRole };
  KYCDetails: { role: SignupRole };
  FeeDetails: { role: SignupRole };
};

const Stack = createNativeStackNavigator<SignupStackParamList>();

export function SignupStack() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="RoleSelection"
    >
      <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
      <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
      <Stack.Screen name="EnterDetails" component={EnterDetailsScreen} />
      <Stack.Screen name="KYCDetails" component={KYCDetailsScreen} />
      <Stack.Screen name="FeeDetails" component={FeeDetailsScreen} />
    </Stack.Navigator>
  );
}
