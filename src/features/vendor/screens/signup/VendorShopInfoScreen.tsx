import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { SignupStackParamList } from '../../../../navigation/SignupStack';
import { NavHeader, LabeledInput, GradientButton } from '../../../../components';
import { colors, spacing, borderRadius } from '../../../../theme/constants';

function UploadRow({ label, onUpload }: { label: string; onUpload: () => void }) {
  return (
    <View style={uploadStyles.container}>
      <Text style={uploadStyles.label}>{label}</Text>
      <View style={uploadStyles.row}>
        <View style={uploadStyles.inputWrap}>
          <Text style={uploadStyles.placeholder}>{label}</Text>
        </View>
        <Pressable style={uploadStyles.uploadBtn} onPress={onUpload}>
          <Text style={uploadStyles.uploadBtnText}>Upload</Text>
        </Pressable>
      </View>
    </View>
  );
}

const uploadStyles = StyleSheet.create({
  container: { marginBottom: spacing.md },
  label: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: spacing.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingLeft: spacing.md,
    overflow: 'hidden',
  },
  inputWrap: { flex: 1, paddingVertical: 14 },
  placeholder: { fontSize: 15, color: colors.textMuted },
  uploadBtn: {
    backgroundColor: colors.signupBlue,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopRightRadius: borderRadius.md,
    borderBottomRightRadius: borderRadius.md,
  },
  uploadBtnText: { fontSize: 13, fontWeight: '600', color: '#FFFFFF' },
});

export function VendorShopInfoScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<SignupStackParamList>>();
  const [location, setLocation] = useState('');
  const [yearStarted, setYearStarted] = useState('');
  const [ownerMobile, setOwnerMobile] = useState('');
  const [emailId, setEmailId] = useState('');
  const [shopLicense, setShopLicense] = useState('');
  const [openingTimings, setOpeningTimings] = useState('');
  const [gstFile, setGstFile] = useState<string | null>(null);
  const [certFile, setCertFile] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleNext = useCallback(() => {
    const nextErrors: Record<string, string> = {};
    if (!location.trim()) nextErrors.location = 'Location is required';
    if (!yearStarted.trim()) nextErrors.yearStarted = 'Year started is required';
    if (!/^\d{4}$/.test(yearStarted.trim())) {
      nextErrors.yearStarted = 'Enter a valid 4-digit year';
    }
    const phoneDigits = ownerMobile.replace(/\D/g, '');
    if (phoneDigits.length !== 10) {
      nextErrors.ownerMobile = 'Enter a valid 10-digit mobile number';
    }
    if (!emailId.trim()) {
      nextErrors.emailId = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailId.trim())) {
      nextErrors.emailId = 'Enter a valid email address';
    }
    if (!shopLicense.trim()) nextErrors.shopLicense = 'Shop license is required';
    if (!gstFile) nextErrors.gst = 'Upload GST document';
    if (!certFile) nextErrors.cert = 'Upload certificates';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    navigation.navigate('VendorUploadImages', { role: 'vendor' });
  }, [navigation, location, yearStarted, ownerMobile, emailId, shopLicense, gstFile, certFile]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <NavHeader title="Enter Your Details" onBack={() => navigation.goBack()} />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <LabeledInput
            label="Location *"
            placeholder="Enter Location"
            value={location}
            onChangeText={setLocation}
            error={errors.location}
          />
          <LabeledInput
            label="Year of Started *"
            placeholder="Enter Year of Started"
            value={yearStarted}
            onChangeText={setYearStarted}
            keyboardType="numeric"
            error={errors.yearStarted}
          />
          <LabeledInput
            label="Owner Mobile Number *"
            placeholder="Enter Mobile Number"
            value={ownerMobile}
            onChangeText={(t) => setOwnerMobile(t.replace(/\D/g, ''))}
            keyboardType="phone-pad"
            error={errors.ownerMobile}
          />
          <LabeledInput
            label="Email ID *"
            placeholder="Enter Email"
            value={emailId}
            onChangeText={setEmailId}
            keyboardType="email-address"
            error={errors.emailId}
          />
          <LabeledInput
            label="Shop License *"
            placeholder="Enter Shop License"
            value={shopLicense}
            onChangeText={setShopLicense}
            error={errors.shopLicense}
          />
          <UploadRow
            label={gstFile ? `GST: ${gstFile}` : 'Upload GST *'}
            onUpload={() => {
              setGstFile('gst-document.pdf');
              setErrors((prev) => ({ ...prev, gst: '' }));
            }}
          />
          {errors.gst ? (
            <Text style={{ fontSize: 12, color: colors.error, marginBottom: spacing.sm }}>
              {errors.gst}
            </Text>
          ) : null}
          <UploadRow
            label={certFile ? `Certificates: ${certFile}` : 'Certificates *'}
            onUpload={() => {
              setCertFile('certificates.pdf');
              setErrors((prev) => ({ ...prev, cert: '' }));
            }}
          />
          {errors.cert ? (
            <Text style={{ fontSize: 12, color: colors.error, marginBottom: spacing.sm }}>
              {errors.cert}
            </Text>
          ) : null}
          <LabeledInput
            label="Opening Timings"
            placeholder="Enter Timings"
            value={openingTimings}
            onChangeText={setOpeningTimings}
          />
        </ScrollView>
        <View style={styles.footer}>
          <GradientButton label="Next" onPress={handleNext} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.md, paddingBottom: spacing.xl },
  footer: { padding: spacing.md, paddingBottom: spacing.xl, backgroundColor: colors.background },
});
