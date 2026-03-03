import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Header, SearchBar, SectionHeader } from '../../../components';
import { VendorTimeFilter } from '../../../components/vendor/VendorTimeFilter';
import { VendorSummaryRow } from '../../../components/vendor/VendorSummaryCard';
import {
  IconTotalOrders,
  IconTotalProfit,
  IconPendingOrders,
  IconPendingDelivers,
} from '../../../components/vendor/VendorSummaryIcons';
import { TodayOrdersChart } from '../../../components/vendor/TodayOrdersChart';
import { OrderListItem } from '../../../components/vendor/OrderListItem';
import type { VendorTimeFilterOption } from '../../../components/vendor/VendorTimeFilter';
import type { OrderItemData } from '../../../components/vendor/OrderListItem';
import { colors, spacing, borderRadius, cardShadow } from '../../../theme/constants';

const RECENT_ORDERS: OrderItemData[] = [
  {
    id: '1',
    name: 'Paricel 15mg',
    orderId: '783627834',
    quantity: '20 Pcs',
    status: 'Delivered',
    price: '₹500.00',
    avatarUri: 'https://randomuser.me/api/portraits/men/75.jpg',
  },
  {
    id: '2',
    name: 'Abetis 20mg',
    orderId: '783627834',
    quantity: '20 Pcs',
    status: 'Pending',
    price: '₹500.00',
    avatarUri: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: '3',
    name: 'Abetis 20mg',
    orderId: '783627834',
    quantity: '20 Pcs',
    status: 'Cancelled',
    price: '₹500.00',
    avatarUri: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: '4',
    name: 'Abetis 20mg',
    orderId: '783627834',
    quantity: '20 Pcs',
    status: 'Delivered',
    price: '₹500.00',
    avatarUri: 'https://randomuser.me/api/portraits/men/55.jpg',
  },
  {
    id: '5',
    name: 'Cerox CV',
    orderId: '783627834',
    quantity: '20 Pcs',
    status: 'Delivered',
    price: '₹500.00',
    avatarUri: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
  {
    id: '6',
    name: 'Abetis 20mg',
    orderId: '783627834',
    quantity: '20 Pcs',
    status: 'Cancelled',
    price: '₹500.00',
    avatarUri: 'https://randomuser.me/api/portraits/women/90.jpg',
  },
];

export function VendorHomeScreen() {
  const [search, setSearch] = useState('');
  const [timeFilter, setTimeFilter] = useState<VendorTimeFilterOption>('today');
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Header
          greeting="Morning, Miya"
          subtitle="Feeling Happy Today"
          avatarUri="https://randomuser.me/api/portraits/men/32.jpg"
          notificationCount={10}
          showWalletButton
          onWalletPress={() => (navigation as any).navigate('VendorWallet')}
        />

        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search here..."
          style={{ marginVertical: 0, marginBottom: 16 }}
        />

        <VendorTimeFilter value={timeFilter} onChange={setTimeFilter} />

        <VendorSummaryRow
          left={{
            title: 'Total Orders',
            value: '238',
            trendPercent: '4.3%',
            trendSuffix: 'Down from yesterday',
            trendDir: 'down',
            icon: <IconTotalOrders />,
          }}
          right={{
            title: 'Total Profit',
            value: '₹49,000',
            trendPercent: '4.3%',
            trendSuffix: 'Up from yesterday',
            trendDir: 'up',
            icon: <IconTotalProfit />,
          }}
        />

        <VendorSummaryRow
          left={{
            title: 'Pending Orders',
            value: '5091',
            trendPercent: '4.3%',
            trendSuffix: 'Up from yesterday',
            trendDir: 'up',
            icon: <IconPendingOrders />,
          }}
          right={{
            title: 'Pending Delivers',
            value: '1022',
            trendPercent: '4.3%',
            trendSuffix: 'Down from yesterday',
            trendDir: 'down',
            icon: <IconPendingDelivers />,
            cardBg: '#E8F8F2',
          }}
        />

        <TodayOrdersChart />

        <SectionHeader title="Recent Orders" showAllLabel="Show all" onShowAll={() => {}} />
        <View style={styles.ordersCard}>
          {RECENT_ORDERS.map((item, i) => (
            <OrderListItem key={item.id} item={item} isLast={i === RECENT_ORDERS.length - 1} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingHorizontal: spacing.md, paddingBottom: spacing.xxl },
  ordersCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    paddingHorizontal: 14,
    ...cardShadow,
  },
});


