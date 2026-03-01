import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ListRenderItem,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { ChatHeader, MessageBubble, PrescriptionBubble, ChatInputBar } from '../components';
import { colors, spacing } from '../theme/constants';

type ChatRoomParams = { ChatRoom: { chatId: string; title: string } };

type MessageItem =
  | { id: string; type: 'timestamp'; value: string }
  | { id: string; type: 'text'; text: string; isOutgoing: boolean }
  | {
      id: string;
      type: 'prescription';
      fileName: string;
      date: string;
      showViewButton: boolean;
      isOutgoing: boolean;
    };

const MOCK_MESSAGES: MessageItem[] = [
  { id: 't1', type: 'timestamp', value: '21:32' },
  { id: '1', type: 'text', text: 'Hello, Keerthi!', isOutgoing: false },
  { id: '2', type: 'text', text: 'How are you doing?', isOutgoing: false },
  { id: '3', type: 'text', text: 'Hello, Chloe!', isOutgoing: true },
  { id: '4', type: 'text', text: 'How are you doing?', isOutgoing: true },
  {
    id: '5',
    type: 'prescription',
    fileName: 'Prescription_March..',
    date: '12 Mar 2025',
    showViewButton: true,
    isOutgoing: false,
  },
  {
    id: '6',
    type: 'prescription',
    fileName: 'Prescription_March..',
    date: '12 Mar 2025',
    showViewButton: false,
    isOutgoing: true,
  },
];

export function ChatRoomScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<ChatRoomParams, 'ChatRoom'>>();
  const { title } = route.params ?? { title: 'Dr. Chloe' };
  const [input, setInput] = useState('');

  const onBack = useCallback(() => navigation.goBack(), [navigation]);
  const onSend = useCallback(() => {
    if (input.trim()) setInput('');
  }, [input]);
  const onViewPrescription = useCallback(() => {
    (navigation as { navigate: (name: string) => void }).navigate('Prescription');
  }, [navigation]);

  const renderItem: ListRenderItem<MessageItem> = useCallback(
    ({ item }) => {
      if (item.type === 'timestamp') {
        return (
          <Text style={styles.timestamp} accessibilityLabel={`Message time ${item.value}`}>
            {item.value}
          </Text>
        );
      }
      if (item.type === 'text') {
        return (
          <View style={item.isOutgoing ? styles.rowOutgoing : styles.rowIncoming}>
            {item.isOutgoing && (
              <View style={styles.sentIconWrap}>
                <Ionicons name="send" size={14} color={colors.textMuted} />
              </View>
            )}
            <MessageBubble text={item.text} isOutgoing={item.isOutgoing} />
          </View>
        );
      }
      if (item.type === 'prescription') {
        return (
          <View style={item.isOutgoing ? styles.rowOutgoing : styles.rowIncoming}>
            {item.isOutgoing && (
              <View style={styles.sentIconWrap}>
                <Ionicons name="send" size={14} color={colors.textMuted} />
              </View>
            )}
            <PrescriptionBubble
              fileName={item.fileName}
              date={item.date}
              showViewButton={item.showViewButton}
              isOutgoing={item.isOutgoing}
              onViewPrescription={item.showViewButton ? onViewPrescription : undefined}
            />
          </View>
        );
      }
      return null;
    },
    [onViewPrescription]
  );

  const keyExtractor = useCallback((item: MessageItem) => item.id, []);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ChatHeader
        title={title}
        subtitle="Online"
        onBack={onBack}
        onCall={() => {}}
        onVideo={() => {}}
      />
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <FlatList
          data={MOCK_MESSAGES}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          inverted
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
        <ChatInputBar
          value={input}
          onChangeText={setInput}
          onSend={onSend}
          onAttach={() => {}}
          onVoice={() => {}}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  keyboardView: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: spacing.lg },
  timestamp: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    marginVertical: spacing.sm,
  },
  rowIncoming: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: 2,
  },
  rowOutgoing: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    marginVertical: 2,
  },
  sentIconWrap: {
    marginRight: 4,
    marginBottom: 8,
  },
});
