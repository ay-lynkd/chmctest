import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ChatListScreen } from '../screens/chat/ChatListScreen';
import { ChatRoomScreen } from '../screens/chat/ChatRoomScreen';
import { DoctorProfileScreen } from '../../doctor/screens/DoctorProfileScreen';
import { PrescriptionScreen } from '../../doctor/screens/PrescriptionScreen';

export type ChatsStackParamList = {
  ChatList: undefined;
  ChatRoom: { chatId: string; title: string };
  DoctorProfile: undefined;
  Prescription: undefined;
};

const Stack = createNativeStackNavigator<ChatsStackParamList>();

export function ChatsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ChatList" component={ChatListScreen} />
      <Stack.Screen name="ChatRoom" component={ChatRoomScreen} />
      <Stack.Screen name="DoctorProfile" component={DoctorProfileScreen} />
      <Stack.Screen name="Prescription" component={PrescriptionScreen} />
    </Stack.Navigator>
  );
}

