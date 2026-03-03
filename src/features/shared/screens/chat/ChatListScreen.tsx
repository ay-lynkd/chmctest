import React, { useCallback, useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { ChatsStackParamList } from '../../../navigation/ChatsStack';
import { SearchBar, ChatListItem } from '../../../../components';
import { CHAT_LIST_ITEM_HEIGHT } from '../../../../components/ChatListItem';
import { colors, spacing } from '../../../../theme/constants';

const MOCK_CHATS = [
  { id: '1', name: 'DR. Kaitlyn',                  lastMessage: 'Have a good one!',                    lastMessageType: 'text'     as const, timestamp: '3:02 PM', unreadCount: 0 },
  { id: '2', name: 'DR. Chloe',                    lastMessage: 'Hello! Are you available for toni...', lastMessageType: 'text'     as const, timestamp: '2:58 PM', unreadCount: 2 },
  { id: '3', name: 'Apollo Pharmacy',              lastMessage: 'Medicines',                            lastMessageType: 'document' as const, timestamp: '2:41 PM', unreadCount: 0 },
  { id: '4', name: 'Labs Test from X-ray Hospital',lastMessage: 'Lab Test',                             lastMessageType: 'document' as const, timestamp: '2:27 PM', unreadCount: 0 },
  { id: '5', name: 'Pharmacy',                     lastMessage: 'Prescriptions',                        lastMessageType: 'document' as const, timestamp: '2:16 PM', unreadCount: 0 },
  { id: '6', name: 'DR. John Doe',                 lastMessage: 'Okay, Thank you!',                     lastMessageType: 'text'     as const, timestamp: '3:22 PM', unreadCount: 0 },
  { id: '7', name: 'DR. Phoebe',                   lastMessage: 'Good bye!',                            lastMessageType: 'text'     as const, timestamp: '2:41 PM', unreadCount: 0 },
  { id: '8', name: 'DR. Jack',                     lastMessage: 'See you again!',                       lastMessageType: 'text'     as const, timestamp: '2:27 PM', unreadCount: 0 },
];

const LIST_ITEM_TOTAL_HEIGHT = CHAT_LIST_ITEM_HEIGHT + spacing.sm + spacing.md * 2;

export function ChatListScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<ChatsStackParamList, 'ChatList'>>();
  const [search, setSearch] = useState('');

  const filteredData = useMemo(
    () =>
      search.trim()
        ? MOCK_CHATS.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
        : MOCK_CHATS,
    [search],
  );

  const onChatPress = useCallback(
    (chatId: string, name: string) => navigation.navigate('ChatRoom', { chatId, title: name }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: (typeof MOCK_CHATS)[0] }) => (
      <ChatListItem
        id={item.id}
        name={item.name}
        lastMessage={item.lastMessage}
        lastMessageType={item.lastMessageType}
        timestamp={item.timestamp}
        unreadCount={item.unreadCount}
        onPress={() => onChatPress(item.id, item.name)}
      />
    ),
    [onChatPress],
  );

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: LIST_ITEM_TOTAL_HEIGHT,
      offset: LIST_ITEM_TOTAL_HEIGHT * index,
      index,
    }),
    [],
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Chats</Text>
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Search"
          style={{ marginVertical: 0 }}
        />
      </View>

      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        windowSize={6}
        initialNumToRender={10}
        maxToRenderPerBatch={6}
        removeClippedSubviews
        getItemLayout={getItemLayout}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.md,
  },
  listContent: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
});

