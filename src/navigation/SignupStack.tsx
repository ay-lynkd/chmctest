import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RoleSelectionScreen } from '../features/shared/screens/signup/RoleSelectionScreen';
import type { SignupRole } from '../features/shared/screens/signup/RoleSelectionScreen';
import { OTPVerificationScreen } from '../features/shared/screens/signup/OTPVerificationScreen';

import { UploadProfilePicScreen } from '../features/patient/screens/signup/UploadProfilePicScreen';
import { PatientDetailsScreen } from '../features/patient/screens/signup/PatientDetailsScreen';

import { EnterDetailsScreen } from '../features/doctor/screens/signup/EnterDetailsScreen';
import { KYCDetailsScreen } from '../features/vendor/screens/signup/KYCDetailsScreen';
import { FeeDetailsScreen } from '../features/doctor/screens/signup/FeeDetailsScreen';

import { VendorShopDetailsScreen } from '../features/vendor/screens/signup/VendorShopDetailsScreen';
import { VendorShopInfoScreen } from '../features/vendor/screens/signup/VendorShopInfoScreen';
import { UploadShopImagesScreen } from '../features/vendor/screens/signup/UploadShopImagesScreen';
import { ServiceAvailabilityScreen } from '../features/vendor/screens/signup/ServiceAvailabilityScreen';

export type SignupStackParamList = {
  RoleSelection: undefined;
  OTPVerification: { role: SignupRole; phone?: string };

  UploadProfilePic: { role: SignupRole };
  PatientDetails: { role: SignupRole };

  EnterDetails: { role: SignupRole };
  KYCDetails: { role: SignupRole };
  FeeDetails: { role: SignupRole };

  VendorShopDetails: { role: SignupRole };
  VendorShopInfo: { role: SignupRole };
  VendorUploadImages: { role: SignupRole };
  VendorKYC: { role: SignupRole };
  ServiceAvailability: { role: SignupRole };
};

const Stack = createNativeStackNavigator<SignupStackParamList>();

export function SignupStack() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="RoleSelection"
    >
      {/* Shared */}
      <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
      <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />

      {/* Patient flow */}
      <Stack.Screen name="UploadProfilePic" component={UploadProfilePicScreen} />
      <Stack.Screen name="PatientDetails" component={PatientDetailsScreen} />

      {/* Doctor flow */}
      <Stack.Screen name="EnterDetails" component={EnterDetailsScreen} />
      <Stack.Screen name="FeeDetails" component={FeeDetailsScreen} />

      {/* Vendor flow */}
      <Stack.Screen name="VendorShopDetails" component={VendorShopDetailsScreen} />
      <Stack.Screen name="VendorShopInfo" component={VendorShopInfoScreen} />
      <Stack.Screen name="VendorUploadImages" component={UploadShopImagesScreen} />
      <Stack.Screen name="VendorKYC" component={KYCDetailsScreen} />
      <Stack.Screen name="ServiceAvailability" component={ServiceAvailabilityScreen} />
    </Stack.Navigator>
  );
}
