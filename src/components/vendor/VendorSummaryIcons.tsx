import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function IconTotalOrders() {
  return <Ionicons name="cart-outline" size={28} color="#9B59B6" />;
}

export function IconTotalProfit() {
  return (
    <View style={styles.purpleBubble}>
      <Ionicons name="wallet" size={18} color="#FFFFFF" />
    </View>
  );
}

export function IconPendingOrders() {
  return <Ionicons name="person" size={28} color="#F5A623" />;
}

export function IconPendingDelivers() {
  return <Ionicons name="bicycle" size={28} color="#F5A623" />;
}

const styles = StyleSheet.create({
  purpleBubble: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#C39BE8',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
