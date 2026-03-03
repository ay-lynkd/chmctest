# Feature Completeness Audit
**Project:** CHMCTest — Healthcare Marketplace (React Native + Expo)  
**Audited:** March 2026  
**Stack:** React Native ~0.77 / Expo ~54, React 19, TypeScript 5.9, React Navigation v7, FlashList, expo-image, react-native-chart-kit  

---

## Table of Contents
1. [Executive Summary](#1-executive-summary)
2. [No-Dead-End Checklist](#2-no-dead-end-checklist)
3. [Screen-by-Screen Audit](#3-screen-by-screen-audit)
4. [Component-by-Component Audit](#4-component-by-component-audit)
5. [Cross-cutting Gaps](#5-cross-cutting-gaps)
6. [Prioritized Change List](#6-prioritized-change-list)

---

## 1. Executive Summary

The app covers three user roles (Patient, Doctor, Vendor) across a healthcare marketplace. The UI design language is consistent and well-structured. However, the implementation is at an **early prototype stage**: every screen uses hardcoded mock data, no network calls exist anywhere, and a large proportion of CTAs and buttons lead nowhere or navigate backwards.

### Most Critical Findings

| Severity | Count | Category |
|----------|-------|----------|
| App crash at runtime | 3 | Broken module imports, unsafe property access |
| Navigation goes backward on forward action | 4 | Booking, Payment, Prescription, Logout |
| CTA/button completely silent (no handler) | 47+ | Across all roles |
| Data displayed always hardcoded (never real) | All screens | No API integration |
| Missing loading/empty/error states | All screens | No async state handling |
| Filter/search UI with no functional effect | 12 instances | State set but never applied |
| Vendor Orders tab — all 8 screens broken | 8 screens | Re-export stubs with missing source |

### Business Impact
- **Vendor role is not shippable.** The entire Orders tab stack and most of the Home sub-stack will crash at import time.
- **Payment flow is broken.** "Pay Now" navigates backward instead of to an order confirmation. No payment gateway is wired.
- **Booking flows are dead ends.** Both the lab booking and doctor appointment booking flows terminate by navigating backward rather than forward to payment or confirmation.
- **Logout does not clear auth state.** Pressing Logout takes the user one screen back, not to the login screen.
- **No real data anywhere.** Every figure, name, appointment, order, and transaction is hardcoded.

---

## 2. No-Dead-End Checklist

Legend: ✅ Working · ⚠️ Partial · ❌ Dead end / Broken

### Authentication & Signup
| CTA | Expected Destination | Status |
|-----|----------------------|--------|
| Login → role selection → navigate to role home | Role home tab | ✅ (navigation only, no auth) |
| Forgot Password link | Password reset flow | ❌ No handler |
| Continue with Google | OAuth flow | ❌ No handler |
| Continue with Apple | OAuth flow | ❌ No handler |
| Terms of Use / Privacy Policy | Web view / modal | ❌ No handler |
| OTP Resend | Re-send OTP API | ❌ `() => {}` |
| OTP Verify | Next signup step | ✅ (no actual validation) |
| Profile pic upload (patient signup) | Image picker | ❌ No picker invoked |
| Patient form attachment | File picker | ❌ No handler |
| Doctor hospital dropdown | Hospital picker | ❌ `() => {}` |
| Doctor "Submit" without terms | User feedback | ❌ Silent fail |
| Vendor GST upload / Certificates | File picker | ❌ `() => {}` |
| Vendor shop image uploads (3) | Image picker | ❌ `() => {}` |
| Vendor service area search → add chip | Add location chip | ❌ No add logic |
| Vendor "Submit" without terms | User feedback | ❌ Silent fail |

### Patient Home
| CTA | Expected Destination | Status |
|-----|----------------------|--------|
| Avatar → Profile | ProfileScreen | ✅ |
| Bell → Notifications | NotificationScreen | ✅ |
| Quick Actions "Show all" | QuickActionScreen | ✅ |
| Quick action: Doctors | PurchaseScreen (doctor tab) | ✅ |
| Quick action: Medicine | PurchaseScreen (medicine tab) | ✅ |
| Quick action: Labs | PurchaseScreen (labs tab) | ✅ |
| Quick action: Dental/Kidney/Heart etc (8 items) | Specialty screen | ❌ No handler |
| Today's appointment card | AppointmentDetailsScreen | ❌ No onPress passed |
| "Show all" Appointments | AppointmentsScreen | ❌ `() => {}` |
| "Show all" Categories | Category list | ❌ `() => {}` |
| "Show all" Top Doctors | DoctorsScreen | ❌ `() => {}` |
| CategoryPill items (Dental, Kidney…) | Doctor filter | ❌ No onPress |
| Doctor card "Book" | DoctorDetailsScreen | ✅ |
| Doctor card "View" | DoctorDetailsScreen | ✅ |
| Search bar → filter doctors | Filtered list | ❌ State set, never applied |

### Purchase / E-Commerce
| CTA | Expected Destination | Status |
|-----|----------------------|--------|
| PurchaseHomeScreen — all CTAs | Various | ❌ All dead (entire screen non-interactive) |
| PurchaseScreen cart icon | CartScreen | ❌ No handler |
| PurchaseScreen search | Filtered content | ❌ State set, never applied |
| PurchaseScreen: DoctorCard Book/View | DoctorDetailsScreen | ❌ No callbacks passed |
| DoctorsScreen: DoctorCard Book/View | DoctorDetailsScreen | ❌ No callbacks passed |
| DoctorsScreen cart icon | CartScreen | ❌ No handler |
| DoctorsScreen tab switching | Different content | ❌ Content never changes |
| LabDetailsScreen Heart / Share | Favourite / Share | ❌ No handlers |
| LabDetailsScreen "Book Service" | SelectServicesScreen | ✅ |
| ProductViewScreen Share | Share sheet | ❌ No handler |
| ProductViewScreen "Add to Cart" | CartScreen | ✅ (navigates, no data passed) |
| ProductViewScreen — product data | Real product | ❌ Always hardcoded, productId ignored |

### Booking Flows
| CTA | Expected Destination | Status |
|-----|----------------------|--------|
| BookingForm "Select Services" | SelectServicesScreen | ✅ |
| BookingForm data → SelectServices | Passed forward | ❌ Data discarded |
| SelectServices → BookingDateTime | BookingDateTimeScreen | ✅ |
| SelectServices selected services → forward | Passed forward | ❌ Data discarded |
| BookingDateTime calendar icon | Calendar picker | ❌ Plain View, no handler |
| BookingDateTime "Proceed Pay" | PaymentScreen | ❌ Navigates BACKWARD |
| DoctorDetails Heart / Share | Favourite / Share | ❌ `() => {}` |
| DoctorBookingScreen Heart / Share | Favourite / Share | ❌ `() => {}` |
| DoctorBookingScreen calendar icon | Calendar picker | ❌ No handler |
| DoctorBookingScreen Gallery / Document | File picker | ❌ Closes modal only |
| DoctorBookingScreen "Proceed to Pay" | PaymentScreen | ⚠️ Cross-tab jump, then immediate goBack |

### Cart & Checkout
| CTA | Expected Destination | Status |
|-----|----------------------|--------|
| CartScreen swipe → Save | Save for later API | ❌ onSave never passed |
| CartScreen swipe → Remove | Remove from cart | ❌ onRemove never passed |
| CartScreen qty stepper | Update cart | ✅ (local state only) |
| CartScreen appointment Reschedule | RescheduleScreen | ❌ No handler passed |
| CartScreen appointment Cancel | Cancel API | ❌ No handler passed |
| CartScreen "Proceed to Checkout" | CheckoutScreen | ✅ |
| CartScreen — empty cart state | "Cart is empty" UI | ❌ No empty state |
| CheckoutScreen "Change" address | Address selection | ❌ No handler |
| CheckoutScreen data from cart | Real cart items | ❌ Always hardcoded |
| CheckoutScreen "Place Order" | PaymentScreen | ✅ |
| PaymentScreen "Add New UPI ID" | UPI input | ❌ No handler |
| PaymentScreen "Add New Card" | Card form | ❌ No handler |
| PaymentScreen "Pay Now" | Order confirmation | ❌ Navigates BACKWARD |

### Profile
| CTA | Expected Destination | Status |
|-----|----------------------|--------|
| Profile avatar edit | Image picker | ❌ `() => {}` |
| Profile Language | Language picker | ❌ `() => {}` |
| Profile Payment Method | Payment methods | ❌ `() => {}` |
| Profile Order History | Order history screen | ❌ `() => {}` |
| Profile Logout | Login/Splash + auth clear | ❌ Just goBack() |
| PersonalInformation "Save Changes" | Save to API | ❌ Just goBack() |
| HealthRecords "Download" | File download | ❌ No handler |
| AddNewAddressScreen "Save Address" | Save to API | ❌ Just goBack() |
| AddNewAddressMapScreen — actual map | Map + geocoding | ❌ Placeholder View only |
| AddNewAddressMapScreen "Enable Location" | Location permission | ❌ Just goBack() |
| NotificationScreen filter pills | Filtered list | ❌ State set, never applied |
| Notification items | Notification detail | ❌ No onPress |

### Chat & Appointments
| CTA | Expected Destination | Status |
|-----|----------------------|--------|
| ChatListScreen search | Filtered chat list | ✅ |
| ChatListScreen → chat item | ChatRoomScreen | ✅ |
| ChatRoomScreen send message | Add to list | ❌ Input cleared, message not added |
| ChatRoomScreen Call | VoIP call | ❌ `() => {}` |
| ChatRoomScreen Video | Video call | ❌ `() => {}` |
| ChatRoomScreen Attach | File picker | ❌ `() => {}` |
| ChatRoomScreen Voice/Mic | Voice message | ❌ `() => {}` |
| ChatRoomScreen prescription "View" | PrescriptionScreen | ✅ |
| DoctorProfileScreen Call / Video | Call flow | ❌ No handler |
| AppointmentsScreen Reschedule | Reschedule flow | ❌ callbacks never passed |
| AppointmentsScreen Cancel | Cancel API | ❌ callbacks never passed |
| AppointmentsScreen calendar icon | Calendar picker | ❌ No handler |
| AppointmentsScreen → appointment detail | AppointmentDetailsScreen | ❌ No navigation |
| AppointmentDetailsScreen Chat/Call/Video | Communication | ❌ `() => {}` |

### Vendor Home & Wallet
| CTA | Expected Destination | Status |
|-----|----------------------|--------|
| VendorHomeScreen wallet button | VendorWalletScreen | ❌ Screen is broken re-export |
| VendorHomeScreen "Show all" orders | VendorOrdersScreen | ❌ `() => {}`, and screen is broken |
| VendorHomeScreen time filter | Stats by period | ❌ State set, stats hardcoded |
| VendorHomeScreen search | Filtered orders | ❌ State set, never applied |
| OrderListItem → order detail | VendorOrderDetailsScreen | ❌ No onPress prop |
| VendorWalletScreen (via navigation) | Wallet screen | ❌ Broken re-export → crash |

### Vendor Store
| CTA | Expected Destination | Status |
|-----|----------------------|--------|
| VendorStoreScreen product card | VendorProductDetailsScreen | ❌ Broken re-export → crash |
| VendorStoreScreen "+ Add Product" | VendorEditProductScreen | ❌ Broken re-export → crash |
| VendorStoreScreen main tabs | Different content | ❌ Grid never changes |
| VendorStoreScreen stock tabs | Stock-filtered list | ❌ Grid never changes |
| VendorShopCard edit | Edit shop details | ❌ No edit affordance |
| VendorProductImagesStrip "add image" | Image picker | ❌ Plain View, no touch handler |

### Vendor Orders (entire tab)
| CTA | Expected Destination | Status |
|-----|----------------------|--------|
| VendorOrdersScreen | Screen | ❌ Broken re-export → crash |
| VendorPendingOrdersScreen | Screen | ❌ Broken re-export → crash |
| VendorOrderStatusScreen | Screen | ❌ Broken re-export → crash |
| VendorOrderDetailsScreen | Screen | ❌ Broken re-export → crash |
| VendorScheduleDeliveryScreen | Screen | ❌ Broken re-export → crash |
| VendorAddDeliveryBoyScreen | Screen | ❌ Broken re-export → crash |
| VendorDeclineOrderScreen | Screen | ❌ Broken re-export → crash |
| VendorOrderTrackingScreen | Screen | ❌ Broken re-export → crash |

### Doctor
| CTA | Expected Destination | Status |
|-----|----------------------|--------|
| DoctorHomeScreen time filter | Stats by period | ❌ State set, never applied |
| DoctorHomeScreen search | Filtered list | ❌ State set, never applied |
| DoctorHomeScreen appointment items | AppointmentDetailsScreen | ❌ No onPress passed |
| DoctorAppointmentsScreen calendar icon | Calendar picker | ❌ No handler on wrapper View |
| DoctorAppointmentsScreen → card | AppointmentDetailsScreen | ✅ (partial params only) |
| DoctorWalletScreen time filter | Filtered transactions | ❌ useMemo always returns full list |
| DoctorWalletScreen "Show all" | Full transaction list | ❌ No onPress on Text |
| PrescriptionScreen Share | Share sheet | ❌ No handler |
| PrescriptionScreen "Place Order" | Cart/Checkout | ❌ Navigates BACKWARD |

---

## 3. Screen-by-Screen Audit

---

### S-01 · SplashScreen
**Purpose:** App entry point and value proposition.  
**Entry points:** App launch → `RootNavigator` initial route `Splash`.  
**Primary CTAs:** Login → `LoginScreen` · Sign Up → `SignupStack`

**Current implementation findings:** Static, correct navigation.

**Missing flows / dead ends:** None.

**Required states:** None (static).

**Data / API requirements:** None.

**Analytics events to add:** `app_opened`, `cta_login_tapped`, `cta_signup_tapped`

**Recommended changes:** None.

---

### S-02 · LoginScreen
**Purpose:** Credential-based login with 3-role selector.  
**Entry points:** `SplashScreen` "Login" · `SignupStack` "Sign In" links.  
**Primary CTAs:** Login button (role-dependent destination) · Create Account · Forgot Password · Google/Apple SSO · Terms/Privacy

**Current implementation findings:**
- Email and password fields are rendered as styled `<Text>` components inside a `View`, not real `TextInput` controls. `email` and `password` state exist but are never bound to any input element.
- "Forgot Password", "Continue with Google", "Continue with Apple", Terms, and Privacy links have no `onPress` handler.
- Login navigation is purely cosmetic — no API call, no token, no auth validation.

**Missing flows / dead ends:**
- No Forgot Password flow.
- No Google/Apple OAuth integration.
- No error state for wrong credentials.
- No loading state during login.
- No Terms or Privacy screens.

**Required states:** Loading (button spinner during API call) · Error (wrong credentials banner) · Network error.

**Data / API requirements:** `POST /auth/login` → access token + refresh token + role. Store tokens in secure storage.

**Analytics events to add:** `login_attempted`, `login_success`, `login_failure`, `login_google_tapped`, `login_apple_tapped`, `forgot_password_tapped`

**Recommended changes (UI-preserving):**
1. Replace the fake email/password styled-text fields with `TextInput` components bound to the existing `email` and `password` state.
2. Add an `onPress` handler to "Forgot Password" that navigates to a new `ForgotPasswordScreen`.
3. Wire Google and Apple buttons to `expo-auth-session` OAuth flows.
4. Add an `onPress` handler to Terms/Privacy links pointing to a `WebView` modal or external URL.
5. Add a loading boolean state; disable the Login button and show `ActivityIndicator` during the API call.
6. Display an error banner using the existing card/surface styling on failed login.

---

### S-03 · PhoneLoginScreen
**Purpose:** Phone-number-based OTP login entry.  
**Entry points:** Not referenced from any current screen (orphan route in `RootNavigator`).

**Current implementation findings:**
- Role is hardcoded as `'patient'` — doctors and vendors cannot use phone login.
- No phone number validation or formatting (e.g., 10-digit check).
- No OTP dispatch API call.

**Missing flows / dead ends:** Not accessible from any UI. Should be reachable from `LoginScreen` ("Login with phone" option).

**Required states:** Loading · Error (invalid number) · Invalid format.

**Data / API requirements:** `POST /auth/otp/send` with `phone` and `role`.

**Analytics events to add:** `phone_login_initiated`, `otp_send_success`, `otp_send_failure`

**Recommended changes:**
1. Add a "Login with phone" link in `LoginScreen` that navigates here.
2. Remove the hardcoded `role: 'patient'`; derive the role from the role toggle in `LoginScreen` via route params or a shared context.
3. Add `keyboardType="phone-pad"` to the phone input.
4. Validate that the number is 10 digits before enabling the Login button.

---

### S-04 · RoleSelectionScreen
**Purpose:** Signup entry — choose role.  
**Entry points:** `SignupStack` initial route.

**Current implementation findings:** Navigation is correct.

**Missing flows:** None.

**Required states:** None.

**Data / API requirements:** None.

**Analytics events to add:** `signup_role_selected` (with `role` property)

**Recommended changes:** None.

---

### S-05 · OTPVerificationScreen
**Purpose:** 4-digit OTP verification; branch by role to next signup step.  
**Entry points:** `PhoneLoginScreen` · `RoleSelectionScreen`.

**Current implementation findings:**
- OTP input (`OTPInput` component) is hardcoded to 4 digits — cannot be changed to 6-digit if the API requires it.
- "Verify" button proceeds regardless of what the user enters — no validation against any expected value.
- "Resend OTP" is `onPress={() => {}}` — completely inert.
- No countdown timer before resend is allowed.
- No error state for wrong OTP.

**Missing flows / dead ends:** Resend OTP is non-functional.

**Required states:** Loading (during verification) · Error (wrong OTP) · Countdown timer for resend.

**Data / API requirements:** `POST /auth/otp/verify` → success/failure. `POST /auth/otp/resend`.

**Analytics events to add:** `otp_verify_attempted`, `otp_verify_success`, `otp_verify_failure`, `otp_resend_tapped`

**Recommended changes:**
1. Call a verification API in the "Verify" `onPress` handler; only navigate on success.
2. Wire "Resend OTP" to call the OTP send API and show a 60-second countdown, disabling the button until it expires.
3. Show an inline error message on failed verification without changing screen layout.
4. Make the OTP digit count configurable via a prop on `OTPInput` (see Component audit).

---

### S-06 · UploadProfilePicScreen (Patient signup)
**Purpose:** Patient selects a profile photo during registration.  
**Entry points:** `OTPVerificationScreen` (patient flow).

**Current implementation findings:**
- "Choose from Camera Roll" and "Take Photo" both run the same handler, which only closes the modal and navigates forward — no `expo-image-picker` call is made.
- "Sign In" link has no `onPress`.
- No image state is tracked; the placeholder is always shown.

**Missing flows / dead ends:** Image is never selected or stored.

**Required states:** Image preview after selection · Upload loading state.

**Data / API requirements:** `expo-image-picker`, upload `PUT /media/avatar`.

**Analytics events to add:** `profile_pic_upload_tapped`, `profile_pic_selected`, `profile_pic_skipped`

**Recommended changes:**
1. Call `ImagePicker.launchImageLibraryAsync` in "Choose from Camera Roll" and `ImagePicker.launchCameraAsync` in "Take Photo".
2. Store the selected image URI in state and show a preview (replace the placeholder icon with the `expo-image` `Image` component).
3. Upload the image to the media API before navigating forward, showing a loading indicator.
4. Add `onPress` to the "Sign In" link, navigating to `LoginScreen`.

---

### S-07 · PatientDetailsScreen
**Purpose:** Patient fills registration form (name, DOB, phone, email, address, password).  
**Entry points:** `UploadProfilePicScreen`.

**Current implementation findings:**
- "Continue" button navigates immediately to `Main` without validating any fields.
- Attachment drag-drop box has no `onPress`.
- "Sign In" link has no `onPress`.
- Password and confirm-password fields are never compared.
- No keyboard types set on phone (`phone-pad`), email (`email-address`), or DOB (`numeric`) inputs.

**Required states:** Field-level validation errors · Loading during registration API call.

**Data / API requirements:** `POST /patient/register` with form values.

**Analytics events to add:** `patient_registration_completed`

**Recommended changes:**
1. Validate all required fields before calling the API; display inline error text under each invalid field without layout changes.
2. Compare password/confirm-password and show an error if they don't match.
3. Add appropriate `keyboardType` and `autoCapitalize` props to inputs.
4. Wire the attachment box to `expo-document-picker`.
5. Add `onPress` to the "Sign In" link navigating to `LoginScreen`.
6. Call `POST /patient/register` and store the returned token before navigating.

---

### S-08 · EnterDetailsScreen (Doctor signup)
**Purpose:** Doctor enters name, degree, experience, education.  
**Entry points:** `OTPVerificationScreen` (doctor flow).

**Current implementation findings:**
- "Education" input has placeholder text "Enter Experience" — copy-paste error.
- No validation.
- Data is not persisted.

**Recommended changes:**
1. Fix placeholder text on the Education input to "Enter Education".
2. Add required field validation.
3. Store form data in a signup context/store to pass through the multi-step doctor signup flow.

---

### S-09 · FeeDetailsScreen (Doctor signup)
**Purpose:** Doctor enters hospital affiliation and consultation fee; accepts terms.  
**Entry points:** `EnterDetailsScreen`.

**Current implementation findings:**
- "Currently Working in any Hospital?" right-chevron calls `onRightPress={() => {}}`.
- "Submit" silently does nothing when terms are not accepted — no user feedback.
- Fee input has no numeric keyboard type.
- No validation on any field.

**Required states:** "Terms required" inline error when Submit is pressed without accepting.

**Recommended changes:**
1. Replace `onRightPress={() => {}}` with a two-option modal/picker (`Yes` / `No`).
2. Show an inline validation message when "Submit" is pressed without accepting terms.
3. Add `keyboardType="numeric"` to the fee input.
4. Call the doctor registration completion API on valid Submit.

---

### S-10 · VendorShopDetailsScreen
**Purpose:** Vendor signup step 1 — shop type and establishment name.  
**Entry points:** `OTPVerificationScreen` (vendor flow).

**Current implementation findings:**
- "Select the Shop" field uses a `chevron-down` icon suggesting a dropdown, but is a free-form `TextInput`. Any value can be typed in.
- No validation before proceeding.

**Recommended changes:**
1. Replace the "Select the Shop" `LabeledInput` with a modal picker listing valid shop types (Medical Shop / Pharmacy / Lab / Clinic).
2. Add required field validation.

---

### S-11 · VendorShopInfoScreen
**Purpose:** Vendor signup step 2 — location, year, contact, shop license, document uploads, timings.

**Current implementation findings:**
- GST upload and Certificates upload buttons are `() => {}`.
- No `keyboardType` on email (`email-address`) or owner mobile (`phone-pad`) inputs.
- Year started is a plain text field with no numeric keyboard or year picker.
- No validation on any field.

**Required states:** Upload loading/success per document.

**Recommended changes:**
1. Wire GST and Certificates upload buttons to `expo-document-picker`.
2. Show an upload success indicator (file name) after selection.
3. Add appropriate keyboard types to email and phone inputs.
4. Add `keyboardType="numeric"` to yearStarted.
5. Add required field validation.

---

### S-12 · UploadShopImagesScreen
**Purpose:** Vendor signup step 3 — upload shop gallery images.

**Current implementation findings:**
- All 3 `ImageUploadCard.onUpload` callbacks are `() => {}`.
- No state tracks which images are uploaded.
- Proceeds to next step with 0 images.

**Recommended changes:**
1. Implement `onUpload` callbacks using `expo-image-picker`.
2. Show a thumbnail preview inside the upload card after selection.
3. Track upload state in a `useState` array; disable "Next" until at least 1 image is selected.

---

### S-13 · KYCDetailsScreen
**Purpose:** Identity verification — PAN Card and Aadhaar upload.

**Current implementation findings:**
- Both upload callbacks are `() => {}`.
- Uses navigation type key `'KYCDetails'` which does not exist in `SignupStackParamList`; the route is registered as `'VendorKYC'`.
- No validation before proceeding.

**Recommended changes:**
1. Fix navigation type: change `NativeStackNavigationProp<SignupStackParamList, 'KYCDetails'>` to use `'VendorKYC'`.
2. Wire upload callbacks to `expo-document-picker`.
3. Disable "Next" until both documents are uploaded.

---

### S-14 · ServiceAvailabilityScreen
**Purpose:** Vendor selects service delivery areas; accepts terms; completes onboarding.

**Current implementation findings:**
- Search field updates `search` state string but no logic converts that into a new chip — the vendor cannot actually add service areas.
- All chips can be removed; vendor can submit with 0 areas selected.
- "Submit" silently does nothing when terms are not accepted.
- Typo: "Condintions" in the terms checkbox label.
- `height: 200` spacer is a layout hack.

**Recommended changes:**
1. Implement a search-and-select pattern: when the user types in the search bar and taps a search result (or presses enter), add a new chip to the `selectedAreas` state.
2. Disable "Submit" (or show inline error) when `selectedAreas.length === 0`.
3. Show an inline validation message when Submit is pressed without accepting terms.
4. Fix typo: "Condintions" → "Conditions".
5. Replace the `height: 200` spacer `View` with a `flex: 1` spacer or `ScrollView` bottom padding.
6. Update the terms body text to be pharmacy/vendor-appropriate (the current text refers only to doctor responsibilities).

---

### S-15 · UserHomeScreen
**Purpose:** Patient home dashboard.  
**Entry points:** `PatientTabs` Home tab root.

**Current implementation findings:**
- 3× "Show all" section headers call `() => {}`.
- `CategoryPill` components receive no `onPress` prop.
- `TodayAppointmentCard` receives no `onPress` prop.
- Search bar updates state but no filtering is applied.
- All mock data hardcoded.

**Missing flows / dead ends:** 8 quick action specialty categories (Dental, Kidney, Heart, Stomach, Lung, Brain, Mental, Liver) have no navigation.

**Required states:** Loading skeletons for doctors and appointments · Empty state for "no upcoming appointments".

**Data / API requirements:** `GET /appointments?filter=today`, `GET /doctors?featured=true`, `GET /user/profile`.

**Analytics events to add:** `home_quick_action_tapped` (with `action_id`), `home_doctor_viewed`, `home_appointment_viewed`, `home_show_all_tapped` (with `section`)

**Recommended changes:**
1. In `QuickActionScreen` and `UserHomeScreen`, add navigation handlers for all 8 specialty categories. Each should navigate to `PurchaseScreen` (Doctors tab) with an additional `specialty` filter param, or to a `DoctorsScreen` filtered by specialty.
2. Wire "Show all" (Appointments) to navigate to the `AppointmentsScreen` tab.
3. Wire "Show all" (Top Doctors) to navigate to `DoctorsScreen`.
4. Wire "Show all" (Categories) to `QuickActionScreen`.
5. Pass `onPress` to each `CategoryPill` to navigate to `DoctorsScreen` filtered by specialty.
6. Pass `onPress={() => navigate('AppointmentDetails', {...})}` to `TodayAppointmentCard`.
7. Apply search state to filter the doctors list.

---

### S-16 · QuickActionScreen
**Purpose:** Full grid of all 12 service action shortcuts.

**Current implementation findings:**
- Only 4 of 12 items have navigation logic. The other 8 (Dental, Kidney, Heart, Stomach, Lung, Brain, Mental, Liver) fall through all `if` branches and silently do nothing.
- Search bar filters the displayed grid client-side but shows no "no results" message.

**Recommended changes:**
1. Add navigation for all 8 specialty items — navigate to `DoctorsScreen` with a `specialty` route param, same pattern as the existing 4.
2. Add a "No results found" text element when the search filter returns an empty list (conditionally rendered based on the filtered array length).

---

### S-17 · AppointmentsScreen (Patient Calendar tab)
**Purpose:** Patient's appointment list with filter tabs and search.

**Current implementation findings:**
- `renderItem` renders `<AppointmentCard item={item} />` without passing `onReschedule` or `onCancel` — both buttons are permanently inert.
- No navigation to `AppointmentDetailsScreen` from any appointment card.
- Calendar icon button has no `onPress`.
- No empty state when a filter returns an empty list.

**Required states:** Empty state per filter tab · Loading state.

**Data / API requirements:** `GET /appointments?patientId={id}`.

**Analytics events to add:** `appointment_filter_changed`, `appointment_reschedule_tapped`, `appointment_cancel_tapped`, `appointment_detail_viewed`

**Recommended changes:**
1. Pass `onReschedule` and `onCancel` callbacks in `renderItem` — `onReschedule` should navigate to `DoctorBookingScreen` with the relevant doctor params; `onCancel` should show a confirmation modal.
2. Pass `onCardPress` to navigate to `AppointmentDetailsScreen` with the full param set.
3. Add an empty state view when `filteredData.length === 0`.
4. Wire the calendar icon to a date-picker modal that sets a date filter on the list.

---

### S-18 · DoctorsScreen
**Purpose:** Searchable doctor listing with category filter tabs.

**Current implementation findings:**
- `renderItem` passes no `onBook`/`onView` callbacks — all doctor cards are inert.
- Cart icon has no `onPress`.
- Switching filter tabs changes `activeTab` state but the same `DOCTORS` list is always shown.

**Recommended changes:**
1. Pass `onBook` and `onView` to each `DoctorCard` navigating to `DoctorDetailsScreen`.
2. Wire the cart icon to navigate to `CartScreen` (or the Cart tab).
3. Implement tab filtering: each tab should filter the doctors list by specialty category.
4. Add an empty state when no doctors match the current tab or search.

---

### S-19 · PurchaseHomeScreen
**Purpose:** E-commerce landing — promo banner, category shortcuts, popular products.

**Current implementation findings:**
- Every interactive element (avatar, cart icon, bell, banner, "Shop Now", category items, all "Show all", product cards) has no `onPress` handler. The screen is entirely non-interactive.

**Required states:** Loading skeleton for products · Empty state.

**Data / API requirements:** `GET /products?featured=true`, `GET /promotions/active`.

**Recommended changes:**
1. Wire cart icon to CartStack.
2. Wire "Shop Now" and promo banner to `PurchaseScreen`.
3. Wire each category shortcut to `PurchaseScreen` with the matching category param.
4. Wire "Show all" (Categories) to `QuickActionScreen`.
5. Wire "Show all" (Popular Products) to `PurchaseScreen`.
6. Wire product card `onPress` to `ProductViewScreen` with the product ID.
7. Wire avatar/bell icons to `ProfileScreen` and `NotificationScreen`.

---

### S-20 · PurchaseScreen
**Purpose:** Category-tabbed product/lab/doctor browsing with Add to Cart.

**Current implementation findings:**
- Cart icon has no `onPress`.
- Search bar updates state but never filters any list.
- Doctor tab `renderDoctorItem` passes no callbacks to `DoctorCard`.
- `category` param type omits `'doctor'` in `PurchaseStackParamList` but callers always pass it.
- Cart quantity is tracked in local `productQtys` state — never synced to a real cart store.

**Recommended changes:**
1. Add `'doctor'` to the `Purchase` route's `category` union type in `PurchaseStackParamList`.
2. Wire the cart icon to navigate to `CartScreen`.
3. Apply `search` state to filter medicines, labs, and doctors in their respective tabs.
4. Pass `onBook` and `onView` to DoctorCard items navigating to `DoctorDetailsScreen`.
5. Connect the Add-to-Cart / quantity state to a cart context/store instead of local state.

---

### S-21 · LabDetailsScreen
**Purpose:** Lab detail with stats, services, reviews, and booking.

**Current implementation findings:**
- Heart and Share buttons have no `onPress`.
- Map uses `key=placeholder` — image will not load.
- `labId` is received but never used to fetch real data.

**Recommended changes:**
1. Add `onPress` to Heart for a favourites API call; add `onPress` to Share for `Share.share()`.
2. Replace `key=placeholder` with a real Google Maps Static API key (or use `expo-maps`/`react-native-maps` for an interactive map).
3. Fetch lab details from `GET /labs/{labId}` in a `useEffect`.

---

### S-22 · ProductViewScreen
**Purpose:** Single product detail with image carousel, description, and Add to Cart.

**Current implementation findings:**
- `route.params` is completely ignored — `useRoute()` is never called. Always shows hardcoded "Himalaya Cystone" data.
- Image carousel dots are static; no actual carousel scroll logic.
- Share button has no `onPress`.
- `productId` is never used to fetch real data.

**Recommended changes:**
1. Call `useRoute<...>()` to extract `productId` and fetch `GET /products/{productId}` in a `useEffect`.
2. Display loading and error states using the existing card/surface style patterns.
3. Implement the image carousel with a `FlatList` + `pagingEnabled` + `onMomentumScrollEnd` to update `activeSlide` state.
4. Add `onPress` to the Share button invoking `Share.share()` with product name and URL.

---

### S-23 · SelectServicesScreen
**Purpose:** Patient picks lab test services for a booking.

**Current implementation findings:**
- No minimum selection enforced — "Select Date & Time" is enabled with 0 selected.
- No empty state when search returns no results.
- Selected services are never passed to `BookingDateTimeScreen`.
- `getItemLayout` uses a hardcoded `ROW_HEIGHT = 300` that may not match actual rendered height.

**Recommended changes:**
1. Disable "Select Date & Time" button when no services are selected; add an inline note "Select at least 1 service".
2. Add an empty state view when `filteredServices.length === 0`.
3. Pass selected service IDs as a route param to `BookingDateTimeScreen`.
4. Verify `ROW_HEIGHT` against the real rendered height of `ServiceCard`.

---

### S-24 · BookingFormScreen
**Purpose:** Patient personal info form for lab booking.

**Current implementation findings:**
- Form data (name, age, gender, address) is never passed forward.
- No validation.

**Recommended changes:**
1. Pass form values as route params (or save to a booking context) when navigating to `SelectServicesScreen`.
2. Add required field validation.

---

### S-25 · BookingDateTimeScreen
**Purpose:** Patient selects date/time/service-type and uploads documents before payment.

**Current implementation findings:**
- **Critical:** "Proceed Pay" calls `navigation.goBack()` — navigates backward instead of forward to payment.
- Calendar icon is a plain `View` — no press handler.
- Selected booking details (date, time, service type) are never submitted to any API.

**Required states:** Loading during booking creation · Error on booking failure.

**Data / API requirements:** `POST /bookings/lab` · `GET /availability/labs/{labId}`.

**Recommended changes:**
1. Replace `navigation.goBack()` in the "Proceed Pay" handler with `(navigation as any).navigate('BookingDateTime')` → `CartStack.Payment` or navigate to a new `BookingConfirmationScreen`.
2. Wire the calendar icon to a date-picker component (e.g., a modal with a `CalendarPicker`).
3. Collect date, time, service type, selected services (from params), and patient info (from booking context) and call the booking API on "Proceed Pay".

---

### S-26 · DoctorDetailsScreen
**Purpose:** Doctor public profile for patient review and booking.

**Current implementation findings:**
- Heart and Share callbacks are `() => {}`.
- Doctor image area is a placeholder `View`.
- `doctorId` received but no data fetch.

**Recommended changes:**
1. Add `onPress` for Heart (toggle favourite via API) and Share (`Share.share()`).
2. Fetch `GET /doctors/{doctorId}` in a `useEffect` and render real data.
3. Display doctor photo using `expo-image` with a fallback.

---

### S-27 · DoctorBookingScreen
**Purpose:** Patient books a consultation — type, date, time, notes, attachment.

**Current implementation findings:**
- Heart/Share are `() => {}`.
- Calendar icon has no `onPress`.
- Gallery/Document modal options only close the modal — no picker invoked.
- "Proceed to Pay" attempts cross-tab navigation then immediately calls `goBack()`, creating a confusing UX.
- Price is hardcoded "INR 2000".
- No booking submission API call.

**Recommended changes:**
1. Implement Gallery picker using `expo-image-picker` and Document picker using `expo-document-picker` in the attachment modal options.
2. Fetch consultation price from `GET /doctors/{doctorId}/fees` and display dynamically.
3. Replace the fragile cross-tab-then-goBack navigation with a direct `CartStack.Payment` navigation using `CommonActions.navigate`.
4. Submit the booking to `POST /bookings/consultation` before navigating to payment, passing the booking ID as a param to `PaymentScreen`.

---

### S-28 · CartScreen
**Purpose:** Shopping cart — e-commerce products and booked appointments.

**Current implementation findings:**
- Swipe actions "Save" and "Remove" are available via `CartProductCard` component but `onSave` and `onRemove` are never passed from `renderItem`.
- Appointment card actions "Reschedule" and "Cancel" are never passed from the appointment `renderItem`.
- Cart quantity is local state only — not connected to a cart store.
- No empty cart state for either tab.

**Required states:** Empty state ("Your cart is empty, start shopping") for both tabs.

**Data / API requirements:** `GET /cart`, `PUT /cart/items/{id}`, `DELETE /cart/items/{id}`.

**Recommended changes:**
1. Pass `onRemove` to `CartProductCard` in `renderItem` to call `DELETE /cart/items/{id}`.
2. Pass `onSave` to `CartProductCard` in `renderItem` to call a save-for-later API.
3. Pass `onReschedule` to `AppointmentCartCard` navigating to `DoctorBookingScreen`.
4. Pass `onCancel` to `AppointmentCartCard` to show a confirmation modal then call cancel API.
5. Replace local state with a cart context/store.
6. Add empty state views for both tabs.

---

### S-29 · CheckoutScreen
**Purpose:** Order review — address, items, price summary, place order.

**Current implementation findings:**
- Delivery address and order items are hardcoded constants — not derived from the cart or user's address book.
- "Change" address button has no `onPress`.
- No cart data is passed to this screen.

**Data / API requirements:** `GET /cart` (for items + totals) · `GET /addresses` (for default address).

**Recommended changes:**
1. Accept order data from cart store/context rather than hardcoded constants.
2. Wire "Change" address button to `ShippingAddressScreen` in a modal presentation, with a callback that sets the selected address in checkout state.
3. Display the real cart item list and computed totals.

---

### S-30 · PaymentScreen
**Purpose:** Payment method selection and order placement.

**Current implementation findings:**
- **Critical:** "Pay Now" calls `navigation.goBack()` instead of navigating to an order confirmation screen.
- Amount displayed (₹71,999) differs from CheckoutScreen's displayed total (₹1,50,999).
- Coupon "FIRST15" is pre-applied and static — no coupon input.
- "Add New UPI ID" and "Add New Card" have no `onPress`.
- No payment gateway integration.

**Required states:** Loading during payment processing · Payment success screen · Payment failure with retry.

**Data / API requirements:** Payment gateway (Razorpay/Stripe) SDK · `POST /orders` · `POST /payments`.

**Analytics events to add:** `payment_initiated`, `payment_success`, `payment_failure`, `payment_method_selected`, `coupon_applied`

**Recommended changes:**
1. Replace `navigation.goBack()` in "Pay Now" with `CommonActions.reset` navigating to a new `OrderConfirmationScreen` on success.
2. Accept the order total from `CheckoutScreen` via route params or a shared cart context.
3. Integrate a payment gateway SDK (e.g., Razorpay React Native) and invoke it on "Pay Now".
4. Add `onPress` to "Add New UPI ID" to show a UPI ID input modal.
5. Add `onPress` to "Add New Card" to navigate to a card entry form.
6. Add a coupon input field that calls `POST /coupons/validate` and updates the displayed total.

---

### S-31 · ProfileScreen
**Purpose:** Patient profile hub with settings and account management.

**Current implementation findings:**
- **Critical:** "Logout" calls `navigation.goBack()` — does not clear auth state or navigate to the auth flow.
- Avatar edit `onPress` is `() => {}`.
- Language, Payment Method, Order History menu items all call `() => {}`.
- User name and role are hardcoded ("Karthik Kumar"/Patient).

**Data / API requirements:** `DELETE /auth/session` (logout) · `GET /user/profile`.

**Analytics events to add:** `logout_tapped`, `profile_menu_item_tapped` (with `item` property)

**Recommended changes:**
1. Replace `navigation.goBack()` in Logout with: call logout API, clear tokens from secure storage, call `CommonActions.reset` to navigate to `RootNavigator.Splash`.
2. Add `onPress` to the avatar edit to launch `expo-image-picker`.
3. Wire Language to a locale picker modal.
4. Wire Payment Method to navigate to `PaymentScreen` in a settings context.
5. Wire Order History to a new `OrderHistoryScreen`.
6. Fetch real user name and role from a user context/store populated on login.

---

### S-32 · PersonalInformationScreen
**Purpose:** Edit and save personal contact details.

**Current implementation findings:**
- "Save Changes" calls `navigation.goBack()` without making any API call.
- All data is hardcoded.

**Recommended changes:**
1. Populate fields from user context/store on mount.
2. Call `PUT /user/profile` on "Save Changes" with the updated values; navigate back only on success.
3. Show an inline success/error message.

---

### S-33 · HealthRecordsScreen
**Purpose:** View and download patient health records.

**Current implementation findings:**
- "Download" button on every record has no `onPress`.
- Images are placeholder `View`s.

**Recommended changes:**
1. Add `onPress` to each download button invoking `expo-file-system` to download the file and `expo-sharing` to share it.
2. Show record thumbnails using `expo-image`.
3. Fetch records from `GET /health-records?patientId={id}`.

---

### S-34 · ShippingAddressScreen
**Purpose:** View and manage saved delivery addresses.

**Current implementation findings:**
- Address cards have no set-as-default, edit, or delete actions from this screen.

**Recommended changes:**
1. Add `onPress` to `AddressCard` to show an action sheet with "Set as Default", "Edit", and "Delete" options.
2. Fetch addresses from `GET /addresses` and show a loading/empty state.

---

### S-35 · AddNewAddressScreen
**Purpose:** Add a new delivery address via form.

**Current implementation findings:**
- "Save Address" calls `navigation.goBack()` without saving.
- No validation.

**Recommended changes:**
1. Call `POST /addresses` on "Save Address"; navigate back only on success.
2. Add required field validation (name, flat/building, mobile).

---

### S-36 · AddNewAddressMapScreen
**Purpose:** Map-based location picker for address entry.

**Current implementation findings:**
- No real map — just a `View` with a map icon.
- "Enable Location" calls `navigation.goBack()`.
- "Search Another Location" is `() => {}`.
- No geocoding, no `expo-location` integration.

**Recommended changes:**
1. Integrate `react-native-maps` (or `expo-maps`) to display a real map.
2. Request location permission using `expo-location` when "Enable Location" is tapped.
3. Wire the search bar to a geocoding API (e.g., Google Places Autocomplete or `expo-location`'s geocoding).
4. On map pin drop, reverse-geocode the coordinate and pass the resulting address back to `AddNewAddressScreen` via `navigation.navigate` with params.

---

### S-37 · NotificationScreen
**Purpose:** Categorized notification feed with filter pills.

**Current implementation findings:**
- Filter pills (All/Chat/Calls/Video Call) update `filter` state but `SECTIONS` is a static top-level constant that never reacts to that state.
- Notification items have no `onPress`.

**Recommended changes:**
1. Move notifications data into component state (from an API or context). Derive displayed sections by filtering on `filter` state.
2. Add `onPress` to each notification item to navigate to the relevant screen (e.g., to `ChatRoomScreen` for a chat notification).
3. Fetch from `GET /notifications` with real-time updates via push/WebSocket.

---

### S-38 · AppointmentDetailsScreen (shared — patient + doctor)
**Purpose:** Full appointment detail view for both roles.

**Current implementation findings:**
- Chat, Call, Video action buttons on `PatientInfoCard` all call `() => {}`.
- Fallback param logic uses `route.params ?? defaultObject` — if any params are passed, all unset fields become `undefined` (not the fallback values), because the null-coalescing only applies at the object level.

**Recommended changes:**
1. Wire Chat button to navigate to `ChatRoomScreen` with the relevant `chatId`.
2. Wire Call and Video to a VoIP integration.
3. Fix param fallback: use field-level defaults (`route.params?.patientName ?? 'Ranveer Singh'`) instead of object-level null coalescing.
4. Pass the full set of 9 params from `DoctorAppointmentsScreen` (currently only 4 are passed).

---

### S-39 · ChatListScreen
**Purpose:** All conversations list.

**Current implementation findings:**
- Navigation to `ChatRoomScreen` is correct.
- Empty search state shows a blank list — no "no results" message.
- All data is mock.

**Required states:** Loading state · Empty state for no conversations · Empty search results state.

**Data / API requirements:** `GET /conversations` (real-time, e.g., Firestore/WebSocket).

**Recommended changes:**
1. Add an empty search results state with a "No results" message.
2. Integrate real-time conversation data.

---

### S-40 · ChatRoomScreen
**Purpose:** Individual chat with message history and input.

**Current implementation findings:**
- **Critical:** `onSend` clears the input text but does NOT append the message to the messages list. Sent messages disappear immediately.
- `chatId` from route params is never used to load conversation history.
- Call, Video, Attach, and Voice buttons all call `() => {}`.

**Required states:** Loading history · Sending state per message · Error on send failure.

**Data / API requirements:** Real-time messaging API (Firestore, Socket.io, or similar) · Media upload for attachments.

**Analytics events to add:** `message_sent`, `message_received`, `call_initiated`, `video_call_initiated`, `attachment_sent`

**Recommended changes:**
1. In `onSend`, append the new message to the messages state list (optimistic update) before or alongside the API call.
2. Load conversation history by `chatId` from `GET /conversations/{chatId}/messages` in a `useEffect`.
3. Wire Attach to `expo-image-picker`/`expo-document-picker`.
4. Wire Call and Video to a VoIP SDK.
5. Subscribe to real-time incoming messages.

---

### S-41 · DoctorProfileScreen (from ChatsStack)
**Purpose:** Doctor's public profile visible from chat context.

**Current implementation findings:**
- Call and Video buttons have no `onPress`.
- No doctor ID is available (route param type is `undefined`) so always shows hardcoded data.
- No way to pass a doctor ID to this screen from `ChatRoomScreen`.

**Recommended changes:**
1. Add `doctorId: string` to `ChatsStack`'s `DoctorProfile` route params.
2. Pass `doctorId` when navigating from `ChatRoomScreen` (e.g., from a doctor's profile link in chat).
3. Fetch doctor data from `GET /doctors/{doctorId}`.
4. Wire Call and Video to VoIP integration.

---

### S-42 · DoctorHomeScreen
**Purpose:** Doctor dashboard with quick stats, appointments chart, and upcoming appointments.

**Current implementation findings:**
- Time filter changes state but chart and stat cards always show hardcoded values.
- Search bar has no effect on content.
- Appointment items in `UpcomingAppointmentsSection` have no `onPress` from this screen.
- Quick actions section is the patient-oriented component — likely wrong for a doctor's context.

**Required states:** Loading state · Empty appointments state.

**Data / API requirements:** `GET /doctors/{id}/stats?period={period}`, `GET /appointments?doctorId={id}&filter=upcoming`.

**Recommended changes:**
1. Fetch stats dynamically based on the `timeFilter` state.
2. Pass `onShowAll` to the `UpcomingAppointmentsSection` navigating to `DoctorCalendar` tab.
3. Pass `onCardPress` to appointments navigating to `AppointmentDetailsScreen`.
4. Replace or repurpose the `QuickActionsSection` with doctor-relevant shortcuts (e.g., New Prescription, Availability Settings, Patient Search).

---

### S-43 · DoctorAppointmentsScreen
**Purpose:** Doctor's full appointment management with filter and search.

**Current implementation findings:**
- Calendar icon button wrapper is a plain `View` — no `Pressable`.
- Navigation to `AppointmentDetailsScreen` only passes 4 of the 9 available params.

**Recommended changes:**
1. Wrap the calendar icon in a `Pressable` that opens a date-filter picker.
2. Pass the full param set (`patientId`, `age`, `gender`, `healthProblem`, `doctorNotes`) to `AppointmentDetailsScreen`.
3. Add an empty state per filter tab.

---

### S-44 · DoctorWalletScreen
**Purpose:** Doctor earnings wallet with transaction history.

**Current implementation findings:**
- Time filter changes `timeRange` state but `useMemo` returns the full `TRANSACTIONS` list regardless.
- "Show all" is a plain `<Text>` with no `onPress`.

**Recommended changes:**
1. Make `useMemo` filter the transactions array based on `timeRange` (last 7 days / last 30 days / etc.) using the transaction date.
2. Wrap "Show all" in a `Pressable` navigating to a full transaction history screen.
3. Fetch real balance and transactions from `GET /wallet/balance` and `GET /wallet/transactions`.

---

### S-45 · PrescriptionScreen
**Purpose:** Doctor reviews and shares a prescription; option to place a medicine order.

**Current implementation findings:**
- **Critical:** "Place Order" calls `navigation.goBack()` — navigates backward instead of to Cart/Checkout.
- Share icon button has no `onPress`.

**Recommended changes:**
1. Replace `navigation.goBack()` in "Place Order" with navigation to `CartStack` with the prescription items as pre-populated cart entries.
2. Add `onPress` to the Share icon to invoke `Share.share()` with the prescription details.

---

### S-46 · VendorHomeScreen
**Purpose:** Vendor dashboard with stats, chart, and recent orders.

**Current implementation findings:**
- Wallet button navigates to `VendorWalletScreen` which is a broken re-export → crash.
- "Show all" on Recent Orders is `() => {}`.
- Time filter and search bar are purely decorative — no data responds to them.
- All stats and chart data are hardcoded.
- Greeting "Morning, Miya" and avatar URL are hardcoded strings.

**Required states:** Loading skeletons for stats cards · Empty state for no recent orders.

**Data / API requirements:** `GET /vendor/stats?period={period}`, `GET /orders?vendorId={id}&limit=5`.

**Recommended changes:**
1. Fix `VendorWalletScreen` (see P0 items below) so navigation works.
2. Wire "Show all" to navigate to `VendorOrdersScreen`.
3. Apply `timeFilter` state to the stats API call.
4. Apply `search` state to filter the orders list.
5. Fetch greeting/avatar from vendor profile context.
6. Add `onPress` to each `OrderListItem` navigating to `VendorOrderDetailsScreen`.

---

### S-47 · VendorStoreScreen
**Purpose:** Vendor product inventory management with tabs.

**Current implementation findings:**
- Product card and "+ Add Product" both navigate to broken re-export screens → crash.
- Main tabs (Medicines/Orders/Cancelled/Order Status) and stock tabs (In Stock/Out of Stock) change state but the product grid never changes.
- `VendorShopCard` has no edit affordance.

**Recommended changes:**
1. Fix `VendorProductDetailsScreen` and `VendorEditProductScreen` (see P0 items).
2. Implement tab-conditional rendering: Medicines tab shows products; Orders tab shows orders associated with the store; Cancelled tab shows cancelled orders; Order Status shows order status list.
3. Apply the stock sub-tab to filter the product list by `inStock` / `outOfStock` flag.
4. Add an "Edit Shop" button (e.g., a pencil icon in the `VendorShopCard` area) navigating to a `VendorEditShopScreen`.

---

### S-48–S-55 · Vendor Orders Tab Screens (all broken)
All 8 screens (`VendorOrdersScreen`, `VendorPendingOrdersScreen`, `VendorOrderStatusScreen`, `VendorOrderDetailsScreen`, `VendorScheduleDeliveryScreen`, `VendorAddDeliveryBoyScreen`, `VendorDeclineOrderScreen`, `VendorOrderTrackingScreen`) are 1-line re-exports pointing to `src/screens/vendor/` which is an empty directory.

**Recommended changes (P0):** Implement each screen as a real component in `src/features/vendor/screens/`. The orphaned vendor components (`VendorOrdersTabs`, `VendorOrderCard`, `VendorDeliveryBoyItem`) should be wired in. See Prioritized Change List §P0 for specific implementation requirements per screen.

---

## 4. Component-by-Component Audit

---

### C-01 · BottomTabBar
**Intended use:** Persistent tab bar across all three roles.  
**Props validation:** `activeTab: TabId` (required), `onTabPress` (required), `tabs?` (defaults to 5-tab patient set).  
**Edge cases:** No `disabled` state on individual tabs.  
**Accessibility:** Tab labels are present; no `accessibilityRole="tab"` or `accessibilityState={{ selected }}`.  
**Risk of dead end:** None — correctly delegates all navigation to parent.  
**Recommended changes:**
1. Add `accessibilityRole="tab"` and `accessibilityState={{ selected: tab.id === activeTab }}` to each tab item.

---

### C-02 · Header
**Intended use:** Top header with greeting, avatar, wallet, and notification bell.  
**Edge cases:** Greeting text is parsed on `','` to extract initials — non-comma-delimited names produce no initial or wrong initial.  
**Risk of dead end:** `onAvatarPress` and `onNotificationPress` are optional; if not passed, pressing them silently does nothing.  
**Recommended changes:**
1. Fall back to the first character of the greeting string when there is no comma.
2. Document that callers must pass `onAvatarPress` and `onNotificationPress` for expected behavior; consider warning in dev mode if omitted.

---

### C-03 · NavHeader
**Risk of dead end:** `onBack` is optional; if absent, the back button renders but pressing it does nothing.  
**Recommended changes:** Default `onBack` to `navigation.goBack()` via `useNavigation` hook, so that callers don't need to pass it explicitly.

---

### C-04 · NavHeaderWithActions
**Edge cases:** `showHeart` and `showShare` both default to `true`, but their callbacks are optional. Every screen rendering this component that doesn't pass `onHeartPress`/`onSharePress` has silently non-functional buttons.  
**Recommended changes:** Default both `showHeart` and `showShare` to `false` so that action buttons are opt-in, preventing silent dead ends.

---

### C-05 · SearchBar
**Edge cases:** Voice button always renders; `onVoicePress` is optional (silent).  
**Recommended changes:** Only render the voice button when `onVoicePress` is provided, or add a `showVoice?` boolean prop (default `false`) to make it opt-in.

---

### C-06 · SectionHeader
**Risk of dead end:** "Show all" only renders if `onShowAll` is provided — correct pattern.  
**Recommended changes:** None.

---

### C-07 · CategoryPill
**Risk of dead end:** If `onPress` is absent, the pill renders as a plain `View` with no interaction feedback.  
**Recommended changes:** None — opt-in is the correct pattern here.

---

### C-08 · QuickActionButton
**Dead code:** `BG_TINTS` is defined but never used.  
**Recommended changes:** Remove `BG_TINTS` or apply it to the icon circle background.

---

### C-09 · QuickActionsSection
**Risk of dead end:** "Show all" `TouchableOpacity` renders unconditionally even when `onShowAll` is `undefined`, unlike the correct conditional pattern in `SectionHeader`.  
**Recommended changes:** Wrap the "Show all" `TouchableOpacity` in `{onShowAll && ...}` to match the `SectionHeader` pattern.

---

### C-10 · DoctorCard
**Risk of dead end:** Both "Book" and "View" buttons always render; callbacks are optional (silent).  
**Recommended changes:** Either make callbacks required, or conditionally render the buttons when callbacks are provided.

---

### C-11 · ProductCard
**Missing feature:** No `imageUri` prop — the image area is always a grey placeholder `View`.  
**Edge cases:** Decrement button calls `onQuantityChange?.(-1)` with no floor guard — callers must prevent going below 1.  
**Recommended changes:**
1. Add an `imageUri?: string` prop and render the image via `expo-image` when provided.
2. Guard the decrement: only call `onQuantityChange?.(-1)` when `quantityInCart > 1`; call `onAddToCart` with a "remove" intent when at 1.

---

### C-12 · CartProductCard
**Dead props:** `onRemove` and `onSave` are declared in the type but never used in the component body. The swipe reveal feature has no effect.  
**Missing feature:** No `imageUri` prop — image area is always a grey placeholder.  
**Recommended changes:**
1. Wire `onRemove` and `onSave` to the swipe-revealed action buttons.
2. Add an `imageUri?: string` prop.

---

### C-13 · MessageBubble
**Bug:** Both outgoing and incoming bubbles use `backgroundColor: '#F0F0F5'`. The theme tokens `colors.chatBubbleIncoming` and `colors.chatBubbleOutgoing` exist but are not used. Outgoing messages are visually indistinguishable from incoming.  
**Recommended changes:** Apply `colors.chatBubbleOutgoing` when `isOutgoing === true` and `colors.chatBubbleIncoming` when `isOutgoing === false`.

---

### C-14 · AppointmentCartCard
**Bug:** Reschedule button text is `#FFFFFF` on `colors.chartFill` (`#E3F2FD` — near-white light blue), making the label nearly invisible. WCAG AA contrast ratio fails.  
**Recommended changes:** Change the reschedule button background to a color that provides sufficient contrast with `#FFFFFF` text (e.g., use `colors.primary` or `colors.signupBlue`).

---

### C-15 · AppointmentsChart
**Edge cases:** Fixed width of `320` — not responsive. On devices narrower than 320pt it will clip; on wider devices it will have unintended whitespace.  
**Recommended changes:** Replace hardcoded `width={320}` with `useWindowDimensions().width - HORIZONTAL_PADDING * 2`.

---

### C-16 · UpcomingAppointmentsSection
**Edge cases:** `keyExtractor` uses `patientName + dateTime` concatenation — collision risk for two appointments with the same patient and time.  
**Risk:** `maxHeight: 340` may clip lists with many appointments.  
**Recommended changes:**
1. Use a proper `id` field in `AppointmentCardProps` for `keyExtractor`, or append index as a suffix.
2. Consider replacing `maxHeight` with a `numberOfVisibleItems` prop or letting the parent control height.

---

### C-17 · ConsultationTypeSelector
**Missing feature:** All three consultation types (Chat/Voice/Video) display the same `price` string — no per-type pricing is possible.  
**Recommended changes:** Change the `price` prop to `prices: { chat: string; voice: string; video: string }` and display the price for the active type.

---

### C-18 · OTPInput
**Missing feature:** Digit count is hardcoded to 4. If the OTP API requires 6 digits, this component cannot support it.  
**Recommended changes:** Add a `length?: number` prop (default `4`) to make the digit count configurable.

---

### C-19 · VendorProductImagesStrip
**Critical bug:** The two icon circles are plain `View` elements — not `Pressable` or `TouchableOpacity`. `onAddImage` and `onAddFromCamera` props are accepted in the type signature but **never attached to any touch handler**. The upload buttons are completely non-functional regardless of what callbacks the parent passes.  
**Recommended changes:** Wrap each icon circle in a `Pressable` and call the appropriate prop on press.

---

### C-20 · VendorProductForm
**Missing features:** No `quantity`, `category`, `discountPercent`, or `originalPrice` fields — the product model needs these for store listings and discounts.  
**Dead callback:** Does not pass `onAddImage`/`onAddFromCamera` to `VendorProductImagesStrip`.  
**Recommended changes:**
1. Add the missing fields to `VendorProductFormValues` and the form UI.
2. Pass image picker callbacks to `VendorProductImagesStrip`.

---

### C-21 · VendorOrderCard
**Bug:** `const Container = onPress ? Pressable : View` then `style={({ pressed }) => [...]}` — `View` does not accept function-style style props. When `onPress` is `undefined`, the card renders without its `styles.card` applied (no background, no border radius, no shadow).  
**Recommended changes:** Separate the style logic: compute the style array outside and pass it directly, or always use `Pressable` with `pointerEvents={onPress ? 'auto' : 'none'}`.

---

### C-22 · OrderListItem
**Critical bug:** `BADGE_STYLE[item.status]` will be `undefined` if `item.status` is any value outside `'Delivered' | 'Pending' | 'Cancelled'` (e.g., `'In Transit'`, `'Processing'`). Accessing `.bg` on `undefined` throws at runtime.  
**Missing feature:** No `onPress` prop — order rows are pure display, no drill-down to order detail.  
**Recommended changes:**
1. Add a guard: `const badge = BADGE_STYLE[item.status] ?? BADGE_STYLE['Pending']` to prevent the crash.
2. Add an `onPress?: () => void` prop and wrap the card in a `Pressable`.

---

### C-23 · TodayOrdersChart
**Missing features:** No configurable data, labels, or width. Tooltip text hardcoded as "238" / "Today Appointments" (wrong label for an orders chart). X-axis labels show hardcoded dates (Mon 10 – Sat 15) that never update.  
**Recommended changes:**
1. Add props: `data: number[]`, `labels: string[]`, `highlightValue?: string`, `highlightLabel?: string`.
2. Replace `svgWidth: 340` with `useWindowDimensions().width - PADDING`.
3. Rename component or tooltip label to "Orders" not "Appointments".

---

### C-24 · VendorSummaryCard
**Edge cases:** `value` text at `fontSize: 28` in a flex card with no `numberOfLines` or `adjustsFontSizeToFit` — long values like `'₹49,000'` may overflow or wrap unexpectedly.  
**Recommended changes:** Add `numberOfLines={1}` and `adjustsFontSizeToFit` to the value `Text` element.

---

### C-25 · ErrorBoundary
**Missing feature:** Error reporting stub — the component catches errors and renders a fallback but has no error telemetry.  
**Recommended changes:** Add a call to an error reporting service (e.g., Sentry's `captureException`) in the `componentDidCatch` method.

---

## 5. Cross-cutting Gaps

---

### 5.1 Authentication & Role Management

- **No auth state management.** There is no auth context, Redux slice, or Zustand store tracking the logged-in user, their role, or their access token.
- **No route guards.** Any user can navigate to any role's home screen directly without being authenticated. `RootNavigator` has no `isAuthenticated` conditional.
- **No token persistence.** Tokens are never stored in `expo-secure-store` or `AsyncStorage`.
- **No token refresh.** No interceptor/middleware handles 401 responses.
- **No session expiry handling.** The app has no mechanism to detect or respond to an expired session.

**Recommended changes:**
1. Create an `AuthContext` (or Zustand store) with `user`, `token`, `role`, `isAuthenticated`, `login(token, role)`, and `logout()` functions.
2. In `RootNavigator`, conditionally render `<AuthStack>` vs. `<RoleStack>` based on `isAuthenticated`.
3. Store token in `expo-secure-store` on login; read it on app launch to rehydrate auth state.
4. Add an Axios/Fetch interceptor that calls `logout()` and resets to `AuthStack` on 401.

---

### 5.2 Payments

- No payment gateway SDK is integrated.
- Amount is never passed between `CheckoutScreen` → `PaymentScreen`.
- "Pay Now" navigates backward.
- No order confirmation screen exists.
- No receipt/invoice generation.

**Recommended changes:**
1. Integrate Razorpay (or equivalent) React Native SDK.
2. Pass `{ amount, orderId, currency }` from Checkout to Payment via route params.
3. Create an `OrderConfirmationScreen` that is shown after successful payment, with options to view order details or continue shopping.

---

### 5.3 Push Notifications

- `NotificationScreen` exists but displays hardcoded data.
- No push notification registration, no FCM/APNs setup, no deep-link handling from notification tap.

**Recommended changes:**
1. Register for push notifications using `expo-notifications` on app launch (after auth).
2. Store the push token with `POST /devices/register`.
3. Handle notification tap deep links in `RootNavigator` via `expo-notifications`'s `addNotificationResponseReceivedListener`.

---

### 5.4 Search

- 12 search bars across the app update local state but none filter any content.
- No global search capability.
- No debouncing on any search input (every keystroke would trigger a filter/API call).

**Recommended changes:**
1. Apply each search state to its respective data list (client-side filter for small lists, server-side query for larger datasets).
2. Wrap search `onChangeText` handlers in a 300ms debounce using `useCallback` + `useRef`.
3. Add empty state components when search returns no results.

---

### 5.5 Pagination

- Every list in the app uses a single hardcoded array — no pagination, no infinite scroll.
- `FlashList` and `FlatList` are used but without `onEndReached` / `onEndReachedThreshold` hooks.

**Recommended changes:**
1. Implement cursor-based or page-based pagination for all major lists (doctors, products, orders, transactions, appointments, notifications, chats).
2. Use `FlashList`'s `onEndReached` to trigger the next page load.
3. Render a `ListFooterComponent` with an `ActivityIndicator` when loading more items.

---

### 5.6 Offline / Error States

- No network connectivity detection.
- No offline message banners.
- No error boundaries around screens (only one top-level `ErrorBoundary` component exists).
- No retry mechanism on any screen.

**Recommended changes:**
1. Use `@react-native-community/netinfo` to detect connectivity; show a non-intrusive banner when offline.
2. Wrap major screen-level data fetches in try/catch; render an error state with a "Retry" button.
3. Wrap each tab's navigator root in an `<ErrorBoundary>` to prevent a single screen crash from taking down the entire tab.

---

### 5.7 Performance

- `AppNavigator.tsx` imports a deleted module — will crash on any code path that touches it.
- `TodayOrdersChart` has a hardcoded SVG width that may cause layout issues on various device sizes.
- `AppointmentsChart` has a fixed `width={320}`.
- `UpcomingAppointmentsSection` uses `FlatList` with `maxHeight: 340` — consider `FlashList` for consistency.
- No image loading optimization beyond what `expo-image` provides out of the box (no placeholder/blurhash set).

**Recommended changes:**
1. Delete `src/navigation/AppNavigator.tsx` (it is orphaned and broken).
2. Use `useWindowDimensions` for all chart and fixed-width elements.
3. Add `placeholder` (blurhash) to `expo-image` calls for a better perceived loading experience.

---

### 5.8 Security & Privacy (Healthcare Context)

- Health data (appointments, prescriptions, health records) is hardcoded in plain code — no encryption at rest.
- No PII masking (e.g., phone numbers or patient IDs are displayed in full without masking).
- `LoginScreen` has no rate limiting UI (incorrect password could be submitted infinitely).
- KYC documents (PAN, Aadhaar) are uploaded without validating format, size, or file type.
- There is no HIPAA/DPDP compliance note or consent capture during onboarding.

**Recommended changes:**
1. Store sensitive data (tokens, PHI) only in `expo-secure-store` — never in `AsyncStorage` or component state.
2. Add client-side masking for phone numbers in `PersonalInformationScreen` (show only last 4 digits when in read mode).
3. Add exponential backoff or lockout UI in `LoginScreen` after 3 failed attempts.
4. Validate KYC uploads: accepted MIME types (`image/jpeg`, `image/png`, `application/pdf`), max 5MB per file, display an error if validation fails.
5. Add a DPDP/privacy consent checkbox during patient and vendor registration flows.

---

### 5.9 Navigation Architecture Debt

- `AppNavigator.tsx` is orphaned and imports a deleted file — must be deleted.
- `SignupStackParamList` has a stale `KYCDetails` key that does not match the registered route name `VendorKYC`.
- All vendor stack navigators are untyped (`createNativeStackNavigator()` without a `ParamList` generic) — no compile-time safety on vendor route params.
- `DoctorTabs` lists `AppointmentDetails` in its `HIDE_TAB_BAR_ON` array but never registers that route in any doctor stack.
- `DoctorTabs` reuses the `'cart'` `TabId` for the Wallet tab — the `BottomTabBar` will apply cart-tab styling to the wallet tab icon.
- Multiple screens use `(navigation as any).navigate(...)` bypassing TypeScript navigation type checking.

**Recommended changes:**
1. Delete `src/navigation/AppNavigator.tsx`.
2. Remove the stale `KYCDetails` key from `SignupStackParamList`; use `VendorKYC` consistently.
3. Add typed `ParamList` generics to all three vendor sub-stacks in `VendorTabs.tsx`.
4. Either register an `AppointmentDetails` screen in `DoctorTabs` or remove it from `HIDE_TAB_BAR_ON`.
5. Add a dedicated `'wallet'` entry to the `TabId` union type for the doctor role.
6. Replace all `(navigation as any)` casts with properly typed navigation hooks.

---

## 6. Prioritized Change List

---

### P0 — Must Fix (App-breaking / Core flows completely broken)

| # | Title | Impact | Files to Change | What to Implement |
|---|-------|--------|-----------------|-------------------|
| P0-01 | Fix all broken vendor screen re-exports | Entire vendor Orders tab + wallet/invoices crashes on load | `src/features/vendor/screens/VendorOrdersScreen.tsx`, `VendorPendingOrdersScreen.tsx`, `VendorOrderStatusScreen.tsx`, `VendorOrderDetailsScreen.tsx`, `VendorScheduleDeliveryScreen.tsx`, `VendorAddDeliveryBoyScreen.tsx`, `VendorDeclineOrderScreen.tsx`, `VendorOrderTrackingScreen.tsx`, `VendorWalletScreen.tsx`, `VendorWithdrawScreen.tsx`, `VendorSendMoneyScreen.tsx`, `VendorInvoicesScreen.tsx`, `VendorEditProductScreen.tsx`, `VendorProductDetailsScreen.tsx` | Replace the 1-line `export * from '../../../screens/vendor/...'` stubs with real screen components. Wire orphaned components: `VendorOrdersTabs` + `VendorOrderCard` in `VendorOrdersScreen`; `VendorWalletTransactionItem` in `VendorWalletScreen`; `VendorInvoiceItem` in `VendorInvoicesScreen`; `VendorProductForm` + `VendorProductImagesStrip` in `VendorEditProductScreen`; `VendorDeliveryBoyItem` in `VendorAddDeliveryBoyScreen`. |
| P0-02 | Fix "Pay Now" navigates backward | Entire payment flow is broken — users can never complete a purchase | `src/screens/PaymentScreen.tsx` | Replace `navigation.goBack()` in the "Pay Now" handler with a navigation to a new `OrderConfirmationScreen` (or reset navigation to Home with a success param). Accept `amount` and `orderId` via route params from `CheckoutScreen`. |
| P0-03 | Fix lab booking "Proceed Pay" navigates backward | Lab booking flow is a dead end — users bounce back after selecting date/time | `src/screens/booking/BookingDateTimeScreen.tsx` | Replace `navigation.goBack()` in "Proceed Pay" handler with navigation to `CartStack` → `PaymentScreen`. |
| P0-04 | Fix prescription "Place Order" navigates backward | Doctors cannot initiate medicine orders for patients from prescriptions | `src/features/doctor/screens/PrescriptionScreen.tsx` | Replace `navigation.goBack()` with navigation to `CartStack` passing the prescription items. |
| P0-05 | Fix Logout does not clear auth state | Users are never actually logged out; pressing "Logout" just goes one screen back | `src/features/patient/screens/profile/ProfileScreen.tsx` | Replace `navigation.goBack()` with: clear tokens from secure storage, reset any auth context/store, navigate to `RootNavigator.Splash` using `CommonActions.reset`. |
| P0-06 | Fix `AppNavigator.tsx` broken import | Will crash any code path that imports or evaluates this module | `src/navigation/AppNavigator.tsx` | Delete the file. It is orphaned (not referenced by `RootNavigator`) and imports the deleted `ChatsStack`. |
| P0-07 | Fix `VendorProductImagesStrip` non-interactive icon buttons | Image uploads in the product form are permanently broken | `src/components/vendor/VendorProductImagesStrip.tsx`, `src/components/vendor/VendorProductForm.tsx` | Wrap both icon circles in `Pressable` components in `VendorProductImagesStrip`. In `VendorProductForm`, pass `onAddImage` and `onAddFromCamera` callbacks (using `expo-image-picker`) to the strip. |
| P0-08 | Fix `OrderListItem` crash on unexpected status | Any order with a status outside the 3 hardcoded values will crash the vendor home screen | `src/components/vendor/OrderListItem.tsx` | Add a fallback: `const badge = BADGE_STYLE[item.status as OrderStatus] ?? BADGE_STYLE['Pending']`. |
| P0-09 | Fix `VendorOrderCard` style regression when `onPress` is undefined | Vendor order cards render without any visual styling (no background, no shadow) when not tappable | `src/components/vendor/VendorOrderCard.tsx` | Move style computation outside the `Container` pattern. Either always use `Pressable` (with `pointerEvents="none"` when no handler) or pre-compute the style array and pass it directly to the component. |
| P0-10 | Fix `MessageBubble` indistinguishable outgoing/incoming | Chat is unusable — sent and received messages look identical | `src/components/MessageBubble.tsx` | Apply `colors.chatBubbleOutgoing` (defined in `theme/constants.ts`) when `isOutgoing === true`, and `colors.chatBubbleIncoming` when `isOutgoing === false`. |
| P0-11 | Fix ChatRoomScreen: sent messages not added to list | Users cannot see their own sent messages | `src/features/shared/screens/chat/ChatRoomScreen.tsx` | In the `onSend` handler, after clearing the input, append the new message object to the messages state array (optimistic update). |
| P0-12 | Create Auth context and route guards | All role-specific screens are accessible without authentication | `src/navigation/RootNavigator.tsx`, new `src/contexts/AuthContext.tsx` | Create `AuthContext` with `isAuthenticated`, `user`, `role`, `login()`, `logout()` and provide it at the root. In `RootNavigator`, render `<AuthStack>` when `!isAuthenticated` and `<RoleStack>` when authenticated. |
| P0-13 | Fix `AppointmentDetailsScreen` param fallback bug | Partial params cause `age`, `gender`, `healthProblem`, `doctorNotes` to display as blank instead of falling back to defaults | `src/screens/AppointmentDetailsScreen.tsx` | Replace `const params = route.params ?? { ...defaults }` with field-level defaults: `const patientName = route.params?.patientName ?? 'Ranveer Singh'` etc. |

---

### P1 — Should Fix (Significant feature gaps that block key user journeys)

| # | Title | Impact | Files to Change | What to Implement |
|---|-------|--------|-----------------|-------------------|
| P1-01 | Wire real Login API and store auth token | Users cannot actually log in; the role selector is purely cosmetic | `src/features/shared/screens/auth/LoginScreen.tsx` | Replace the fake Text-as-inputs with real `TextInput` bindings. Call `POST /auth/login`. Store the returned token via `expo-secure-store`. Update `AuthContext` on success. Show error state on failure. |
| P1-02 | Wire OTP verification API | OTP is never validated; any 4-character string proceeds | `src/features/shared/screens/signup/OTPVerificationScreen.tsx` | Call `POST /auth/otp/verify`. Only navigate on success. Wire "Resend OTP" to `POST /auth/otp/send` with a 60s countdown. |
| P1-03 | Connect all "Save/Submit" form actions to APIs | All registration and profile update forms silently discard their data | Patient, Doctor, Vendor signup screens, `PersonalInformationScreen.tsx`, `AddNewAddressScreen.tsx` | Call the appropriate registration/update API in each form's submit handler. Only navigate forward on API success. Show inline validation errors. |
| P1-04 | Implement Add-to-Cart and cart state management | Cart badge is hardcoded; adding products has no effect on the cart tab | `src/screens/PurchaseScreen.tsx`, `src/screens/CartScreen.tsx`, `src/screens/CheckoutScreen.tsx`, new `src/contexts/CartContext.tsx` | Create a `CartContext` with `items`, `addItem()`, `removeItem()`, `updateQty()`. Replace `productQtys` local state in `PurchaseScreen` with context calls. Derive cart badge count from context in `PurchaseScreen` and `PatientTabs`. Populate `CheckoutScreen` from context. |
| P1-05 | Fix all "Show all" dead ends across patient home | Three primary "Show all" CTAs on the main patient home screen do nothing | `src/screens/UserHomeScreen.tsx` | Wire "Show all" Appointments → Calendar tab. Wire "Show all" Top Doctors → `DoctorsScreen`. Wire "Show all" Categories → `QuickActionScreen`. |
| P1-06 | Fix QuickActionScreen — 8 specialty categories navigate nowhere | 8 of 12 quick action items silently fail | `src/screens/QuickActionScreen.tsx`, `src/navigation/HomeStack.tsx` | Add navigation for all 8 specialty items. Add a `specialty?: string` param to the `Doctors` route in `HomeStack` and pass it to `DoctorsScreen` for pre-filtered display. |
| P1-07 | Wire DoctorCard Book/View callbacks in PurchaseScreen and DoctorsScreen | Doctor cards in purchase flows have no interactions | `src/screens/PurchaseScreen.tsx`, `src/screens/DoctorsScreen.tsx` | Pass `onBook={() => navigate('DoctorDetails', { doctorId, doctorName, specialty })}` and `onView` to `DoctorCard` in `renderItem`. |
| P1-08 | Fix AppointmentsScreen Reschedule and Cancel callbacks | Patient cannot reschedule or cancel appointments | `src/screens/AppointmentsScreen.tsx` | Pass `onReschedule` (navigate to `DoctorBookingScreen` with doctor info) and `onCancel` (confirmation modal + cancel API call) to `AppointmentCartCard` in `renderItem`. |
| P1-09 | Fix ProductViewScreen — always shows hardcoded product | Tapping any product always shows "Himalaya Cystone" | `src/screens/ProductViewScreen.tsx` | Call `useRoute()` to extract `productId`. Fetch `GET /products/{productId}` in `useEffect`. Display real data. Show loading and error states. |
| P1-10 | Fix NotificationScreen filter | Filter tabs change state but list is never filtered | `src/screens/profile/NotificationScreen.tsx` | Move notifications data into component state. Derive displayed sections from `filter` state using a `useMemo`. |
| P1-11 | Implement real-time chat (at minimum optimistic send) | Sent messages are invisible; conversations are never loaded by ID | `src/features/shared/screens/chat/ChatRoomScreen.tsx` | At minimum: (1) append sent messages to local state. (2) Load conversation by `chatId`. Ideally integrate a real-time backend. |
| P1-12 | Fix DoctorWalletScreen time filter | Time filter has no effect on the transaction list | `src/features/doctor/screens/DoctorWalletScreen.tsx` | Filter the `transactions` array in `useMemo` based on `timeRange` using transaction dates. |
| P1-13 | Fix VendorHomeScreen time filter and search | Time filter and search bar are purely decorative | `src/features/vendor/screens/VendorHomeScreen.tsx` | Apply `timeFilter` to the stats API call. Apply `search` state to filter the recent orders list. |
| P1-14 | Wire VendorStoreScreen tabs to content | Switching tabs shows the same product grid regardless | `src/features/vendor/screens/VendorStoreScreen.tsx` | Conditionally render product list (Medicines tab), orders list (Orders tab), etc. based on `mainTab` state. Apply `stockTab` filter to the product list. |
| P1-15 | Fix Checkout to use real cart data | Checkout always shows hardcoded order items and address | `src/screens/CheckoutScreen.tsx` | Read order items and total from `CartContext`. Read delivery address from user address API or address context. Wire "Change" address button. |
| P1-16 | Add `imageUri` prop to `ProductCard` and `CartProductCard` | Product cards cannot display product images anywhere in the app | `src/components/ProductCard.tsx`, `src/components/CartProductCard.tsx` | Add `imageUri?: string` prop. Replace grey placeholder `View` with `expo-image` `Image` component using the URI when provided, with a fallback placeholder. |
| P1-17 | Fix NavHeaderWithActions default prop risk | Every screen using this header has silently broken heart/share buttons | `src/components/NavHeaderWithActions.tsx` | Change defaults for `showHeart` and `showShare` from `true` to `false`. |
| P1-18 | Add Forgot Password flow | Users with forgotten passwords have no recovery path | `src/navigation/RootNavigator.tsx`, new `src/features/shared/screens/auth/ForgotPasswordScreen.tsx` | Create a `ForgotPasswordScreen` with a phone/email input and OTP reset flow. Add it to `RootNavigator`. Wire the "Forgot Password" link in `LoginScreen`. |
| P1-19 | Wire `AddNewAddressMapScreen` with real map | Address map screen is non-functional | `src/screens/profile/AddNewAddressMapScreen.tsx` | Integrate `react-native-maps` (or `expo-maps`). Implement `expo-location` permission request. Implement geocoding for the search bar. Pass selected address back to `AddNewAddressScreen`. |

---

### P2 — Nice to Have (Quality, completeness, and polish)

| # | Title | Impact | Files to Change | What to Implement |
|---|-------|--------|-----------------|-------------------|
| P2-01 | Add loading/empty/error states to all data screens | All screens show nothing (not even a spinner) while data would load | All screen files | Add `isLoading` boolean state to each screen. Show `ActivityIndicator` while loading. Add `EmptyState` component when lists are empty. Add error state with a "Retry" button. |
| P2-02 | Fix `AppointmentCartCard` reschedule button contrast | Reschedule button label is nearly invisible | `src/components/AppointmentCartCard.tsx` | Change button background from `colors.chartFill` (#E3F2FD) to a color that provides WCAG AA contrast with white text. |
| P2-03 | Make `TodayOrdersChart` data-driven | The vendor orders chart always shows fake data | `src/components/vendor/TodayOrdersChart.tsx` | Add `data: number[]`, `labels: string[]`, `highlightValue?: string`, `highlightLabel?: string` props. Replace hardcoded values. Use `useWindowDimensions` for width. |
| P2-04 | Make `AppointmentsChart` responsive | Chart clips on narrow devices | `src/components/AppointmentsChart.tsx` | Replace `width={320}` with `useWindowDimensions().width - padding`. |
| P2-05 | Fix `ConsultationTypeSelector` single-price limitation | All consultation types show the same price | `src/components/ConsultationTypeSelector.tsx` | Change `price?: string` to `prices?: { chat: string; voice: string; video: string }`. Display the price for the currently selected type. |
| P2-06 | Make `OTPInput` digit-count configurable | OTP length cannot be changed without editing the component | `src/components/OTPInput.tsx` | Add `length?: number` prop (default 4). |
| P2-07 | Fix `NavHeader` — back button no-op when `onBack` not passed | Back buttons are silently inert when screens omit the prop | `src/components/NavHeader.tsx` | Default `onBack` to `useNavigation().goBack` so callers don't need to pass it explicitly. |
| P2-08 | Fix `QuickActionsSection` "Show all" renders when no handler | Inconsistent with `SectionHeader` pattern; creates silent dead tap | `src/components/QuickActionsSection.tsx` | Wrap "Show all" `TouchableOpacity` in `{onShowAll && ...}`. |
| P2-09 | Remove dead `BG_TINTS` constant | Dead code | `src/components/QuickActionButton.tsx` | Remove the unused `BG_TINTS` array, or apply it to the icon circle background as originally intended. |
| P2-10 | Fix `VendorSummaryCard` value overflow | Long monetary values (₹49,000+) may overflow the stat card | `src/components/vendor/VendorSummaryCard.tsx` | Add `numberOfLines={1}` and `adjustsFontSizeToFit` to the value `Text`. |
| P2-11 | Fix `UpcomingAppointmentsSection` keyExtractor collision | Duplicate keys cause React reconciliation bugs | `src/components/UpcomingAppointmentsSection.tsx` | Use appointment `id` (add to `AppointmentCardProps`) or append index as suffix. |
| P2-12 | Add proper accessibility attributes to `BottomTabBar` | Screen readers cannot identify tab role/state | `src/components/BottomTabBar.tsx` | Add `accessibilityRole="tab"` and `accessibilityState={{ selected }}` to each tab item. |
| P2-13 | Fix `SearchBar` voice button always renders | Voice button is shown but always silent when `onVoicePress` is absent | `src/components/SearchBar.tsx` | Conditionally render the voice button: `{onVoicePress && <TouchableOpacity ...>}`. |
| P2-14 | Delete `AppNavigator.tsx` | Importing deleted module (`ChatsStack`) will crash | `src/navigation/AppNavigator.tsx` | Delete the file. |
| P2-15 | Fix `SignupStackParamList` stale `KYCDetails` key | TypeScript type declares a route that doesn't exist | `src/navigation/SignupStack.tsx`, `src/features/vendor/screens/signup/KYCDetailsScreen.tsx` | Remove `KYCDetails` from `SignupStackParamList`. Update `KYCDetailsScreen` navigation type to `'VendorKYC'`. |
| P2-16 | Type all vendor navigator stacks | No compile-time safety on vendor route params | `src/features/vendor/navigation/VendorTabs.tsx` | Add typed `ParamList` generics to `VendorHomeStackNavigator`, `VendorStoreStackNavigator`, and `VendorOrdersStackNavigator`. |
| P2-17 | Fix `PurchaseStackParamList` missing `'doctor'` category | TypeScript allows `'doctor'` at call sites but it is absent from the type | `src/navigation/PurchaseStack.tsx` | Add `'doctor'` to the `category` union: `category?: 'medicine' | 'labs' | 'tests' | 'doctor'`. |
| P2-18 | Fix `DoctorTabs` — wallet tab uses `'cart'` TabId | Wrong tab icon/styling applied to wallet tab | `src/features/doctor/navigation/DoctorTabs.tsx`, `src/components/BottomTabBar.tsx` | Add `'wallet'` to the `TabId` union type. Update `DoctorTabs` to pass `id: 'wallet'` for the wallet tab. Add the wallet icon case to `BottomTabBar`. |
| P2-19 | Add `'doctor'` category type to `PurchaseScreen` route and fix DoctorTabs AppointmentDetails | Type inconsistency and dead hide-tab-bar rule | `src/features/doctor/navigation/DoctorTabs.tsx` | Either register `AppointmentDetails` in a doctor stack, or remove it from `HIDE_TAB_BAR_ON`. |
| P2-20 | Wire `ErrorBoundary` to error reporting service | Crashes are silently swallowed in production | `src/components/ErrorBoundary.tsx` | Add a Sentry (or equivalent) `captureException` call in `componentDidCatch`. |
| P2-21 | Add pagination to all major lists | All lists show a hardcoded fixed number of items | `src/screens/PurchaseScreen.tsx`, `src/screens/DoctorsScreen.tsx`, `src/features/vendor/screens/VendorOrdersScreen.tsx`, etc. | Implement cursor/page-based pagination with `onEndReached` on `FlashList`/`FlatList`. Add a `ListFooterComponent` with an `ActivityIndicator` when fetching next page. |
| P2-22 | Add debouncing to all search inputs | Every keystroke would trigger an API call without debouncing | All screens with a search bar | Wrap `onChangeText` handlers in a 300ms debounce using `useCallback` + `useRef` (or a utility hook). |
| P2-23 | Add offline detection and banner | No user feedback when the device is offline | `src/navigation/RootNavigator.tsx` or a global layout component | Use `@react-native-community/netinfo` to detect connectivity. Show a non-intrusive "No internet connection" banner. |
| P2-24 | Fix `EnterDetailsScreen` placeholder copy error | "Education" field shows "Enter Experience" placeholder | `src/features/doctor/screens/signup/EnterDetailsScreen.tsx` | Change `placeholder="Enter Experience"` to `placeholder="Enter Education"` on the education input. |
| P2-25 | Fix `ServiceAvailabilityScreen` typo | "Condintions" misspelling | `src/features/vendor/screens/signup/ServiceAvailabilityScreen.tsx` | Change "Condintions" → "Conditions" in the terms checkbox label. |
| P2-26 | Fix `ServiceAvailabilityScreen` terms body text | Terms text is copied from a doctor-only template; inappropriate for a pharmacy vendor | `src/features/vendor/screens/signup/ServiceAvailabilityScreen.tsx` | Replace the terms body with pharmacy/vendor-appropriate content covering product quality, regulatory compliance, and delivery obligations. |
| P2-27 | Add empty state for all list/search results | Blank screens appear instead of informative empty states | `src/screens/QuickActionScreen.tsx`, `src/screens/DoctorsScreen.tsx`, `src/screens/ChatListScreen.tsx`, `src/screens/AppointmentsScreen.tsx`, `src/features/vendor/screens/VendorStoreScreen.tsx` | Add a conditional empty state view (e.g., an icon + "No results found" text, styled consistently with the rest of the app) when filtered/searched lists are empty. |

---

*End of Feature Completeness Audit*
