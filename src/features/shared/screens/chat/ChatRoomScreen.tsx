import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Image,
  ListRenderItem,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { ChatHeader, MessageBubble, PrescriptionBubble, ChatInputBar } from '../../../../components';
import { colors, spacing } from '../../../../theme/constants';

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
  { id: 't2', type: 'timestamp', value: '21:32' },
  { id: '3', type: 'text', text: 'Hello, Chloe!', isOutgoing: true },
  { id: '4', type: 'text', text: 'How are you doing?', isOutgoing: true },
  { id: 't3', type: 'timestamp', value: '21:32' },
  {
    id: '5',
    type: 'prescription',
    fileName: 'Prescription_March..',
    date: '12 Mar 2025',
    showViewButton: false,
    isOutgoing: true,
  },
  { id: 't4', type: 'timestamp', value: '21:32' },
  {
    id: '6',
    type: 'prescription',
    fileName: 'Prescription_March..',
    date: '12 Mar 2025',
    showViewButton: true,
    isOutgoing: false,
  },
];

const DOCTOR_AVATAR  = 'https://randomuser.me/api/portraits/women/65.jpg';
const PATIENT_AVATAR = 'https://randomuser.me/api/portraits/women/10.jpg';

function buildGroupTails(messages: MessageItem[]): boolean[] {
  return messages.map((item, i) => {
    if (item.type === 'timestamp') return false;
    const next = messages[i + 1];
    if (!next || next.type === 'timestamp') return true;
    if (next.type === 'timestamp') return true;
    return next.isOutgoing !== item.isOutgoing;
  });
}

export function ChatRoomScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<ChatRoomParams, 'ChatRoom'>>();
  const { title } = route.params ?? { title: 'Chloe' };
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<MessageItem[]>(MOCK_MESSAGES);

  const groupTails = useMemo(() => buildGroupTails(messages), [messages]);

  const onBack = useCallback(() => navigation.goBack(), [navigation]);
  const onSend = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const newMessage: MessageItem = {
      id: `local-${Date.now()}`,
      type: 'text',
      text: trimmed,
      isOutgoing: true,
    };

    setMessages(prev => [...prev, newMessage]);
    setInput('');
  }, [input]);
  const onViewPrescription = useCallback(() => {
    (navigation as any).navigate('Prescription');
  }, [navigation]);

  const renderItem: ListRenderItem<MessageItem> = useCallback(
    ({ item, index }) => {
      if (item.type === 'timestamp') {
        return <Text style={styles.timestamp}>{item.value}</Text>;
      }

      const isTail = groupTails[index];
      const avatarUri = item.isOutgoing ? PATIENT_AVATAR : DOCTOR_AVATAR;

      const avatarSlot = (
        <View style={styles.avatarSlot}>
          {isTail ? (
            <Image source={{ uri: avatarUri }} style={styles.avatar} />
          ) : null}
        </View>
      );

      const bubble =
        item.type === 'text' ? (
          <MessageBubble text={item.text} isOutgoing={item.isOutgoing} />
        ) : (
          <PrescriptionBubble
            fileName={item.fileName}
            date={item.date}
            showViewButton={item.showViewButton}
            isOutgoing={item.isOutgoing}
            onViewPrescription={item.showViewButton ? onViewPrescription : undefined}
          />
        );

      return (
        <View style={[styles.msgRow, item.isOutgoing && styles.msgRowOutgoing]}>
          {!item.isOutgoing && avatarSlot}
          {bubble}
          {item.isOutgoing && avatarSlot}
        </View>
      );
    },
    [groupTails, onViewPrescription],
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ChatHeader
        title={title}
        subtitle="Online"
        avatarUri={DOCTOR_AVATAR}
        onBack={onBack}
        onCall={() => {}}
        onVideo={() => {}}
      />
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          data={messages}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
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
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  keyboardView: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
  },
  timestamp: {
    fontSize: 12,
    color: '#B0B0C0',
    textAlign: 'center',
    marginVertical: 16,
  },
  msgRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: 2,
    gap: 8,
  },
  msgRowOutgoing: {
    justifyContent: 'flex-end',
  },
  avatarSlot: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#E8EDF5',
  },
});

