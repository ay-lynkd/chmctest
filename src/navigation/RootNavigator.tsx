import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SplashScreen } from '../screens/signup/SplashScreen';
import { SignupStack } from './SignupStack';
import { AppNavigator } from './AppNavigator';

export type RootStackParamList = {
  Splash: undefined;
  Signup: undefined;
  Main: undefined;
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
      <Stack.Screen name="Signup" component={SignupStack} />
      <Stack.Screen name="Main" component={AppNavigator} />
    </Stack.Navigator>
  );
}
