import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Modal, Pressable, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NavHeader, LabeledInput, GradientButton } from '../../components';
import { colors, spacing } from '../../theme/constants';

const GENDER_OPTIONS = ['Male', 'Female', 'Other'];

export function BookingFormScreen() {
  const navigation = useNavigation();
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [address, setAddress] = useState('');
  const [genderModalVisible, setGenderModalVisible] = useState(false);

  const onBack = () => navigation.goBack();

  const onSelectServices = () => {
    (navigation as { navigate: (name: string) => void }).navigate('SelectServices');
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Booking Service" onBack={onBack} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <LabeledInput
          label="Full Name"
          placeholder="Enter Full Name"
          value={fullName}
          onChangeText={setFullName}
        />
        <LabeledInput
          label="Age"
          placeholder="Enter Age"
          value={age}
          onChangeText={setAge}
        />
        <LabeledInput
          label="Gender"
          placeholder="Select Gender"
          value={gender}
          onChangeText={setGender}
          rightIcon="chevron-down"
          onPress={() => setGenderModalVisible(true)}
          editable={false}
        />
        <LabeledInput
          label="Enter Home Address"
          placeholder="Enter Home Address"
          value={address}
          onChangeText={setAddress}
        />
        <GradientButton label="Select Services" onPress={onSelectServices} />
      </ScrollView>

      <Modal visible={genderModalVisible} transparent animationType="fade">
        <Pressable style={styles.modalOverlay} onPress={() => setGenderModalVisible(false)}>
          <View style={styles.modalContent}>
            {GENDER_OPTIONS.map((opt) => (
              <Pressable
                key={opt}
                style={styles.optionRow}
                onPress={() => {
                  setGender(opt);
                  setGenderModalVisible(false);
                }}
                hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
              >
                <Text style={styles.optionText}>{opt}</Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: spacing.xl },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modalContent: {
    backgroundColor: colors.surfaceCard,
    borderRadius: 12,
    overflow: 'hidden',
  },
  optionRow: {
    paddingVertical: 16,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  optionText: {
    fontSize: 16,
    color: colors.text,
  },
});
