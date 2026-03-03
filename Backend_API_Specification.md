# Backend API Specification
**Project:** CHMC Healthcare Marketplace  
**Version:** 1.0  
**Date:** March 2026  
**Audience:** Backend Engineering Team  

This document is derived from a full feature-completeness audit of the React Native front-end codebase. Every API listed here is required to make an existing screen or flow functional. Nothing here is speculative — each endpoint maps directly to a UI action or data-binding in the app.

---

## Table of Contents
1. [Architecture Overview](#1-architecture-overview)
2. [Global Conventions](#2-global-conventions)
3. [Data Models (Schemas)](#3-data-models-schemas)
4. [Authentication & Session APIs](#4-authentication--session-apis)
5. [User / Profile APIs](#5-user--profile-apis)
6. [Doctor APIs](#6-doctor-apis)
7. [Patient APIs](#7-patient-apis)
8. [Vendor APIs](#8-vendor-apis)
9. [Product Catalog APIs](#9-product-catalog-apis)
10. [Lab APIs](#10-lab-apis)
11. [Appointments APIs](#11-appointments-apis)
12. [Cart & Orders APIs](#12-cart--orders-apis)
13. [Payments APIs](#13-payments-apis)
14. [Chat & Messaging APIs](#14-chat--messaging-apis)
15. [Notifications APIs](#15-notifications-apis)
16. [Media Upload APIs](#16-media-upload-apis)
17. [Wallet APIs](#17-wallet-apis)
18. [Search APIs](#18-search-apis)
19. [Real-time / WebSocket Events](#19-real-time--websocket-events)
20. [Third-party Integrations Required](#20-third-party-integrations-required)
21. [API Summary Table](#21-api-summary-table)

---

## 1. Architecture Overview

The app supports three user roles that share some endpoints but have role-specific resources:

```
Role: patient   → PatientTabs (Home / Purchase / Calendar / Chats / Cart)
Role: doctor    → DoctorTabs  (Home / Appointments / Chats / Wallet)
Role: vendor    → VendorTabs  (Home / Store / Orders / Chats)
```

**Recommended base URL pattern:**
```
https://api.chmc.health/v1
```

**Authentication:** Bearer token (JWT) on all endpoints except the public auth endpoints. The JWT payload must include `{ userId, role, email/phone }`.

---

## 2. Global Conventions

### Request Headers
```
Authorization: Bearer <access_token>
Content-Type: application/json          (for JSON bodies)
Content-Type: multipart/form-data       (for file uploads)
Accept-Language: en                     (for localisation)
X-App-Version: 1.0.0
X-Platform: ios | android
```

### Standard Response Envelope
All responses wrap data in a consistent envelope:

```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "pageSize": 20,
    "total": 100,
    "hasMore": true
  },
  "error": null
}
```

On error:
```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "INVALID_OTP",
    "message": "The OTP entered is incorrect.",
    "field": "otp"
  }
}
```

### Pagination
All list endpoints support cursor-based pagination:
```
GET /endpoint?page=1&pageSize=20
```
Response includes `meta.page`, `meta.pageSize`, `meta.total`, `meta.hasMore`.

### Date/Time Format
- Dates: `ISO 8601` — `"2025-08-29T10:30:00+05:30"`
- The front-end will handle display formatting (e.g., "29 Aug, 2025" / "10:30 AM").

### ID Format
Use UUID v4 for all entity IDs.

### Monetary Values
Return all monetary amounts as integers in the smallest currency unit (paise for INR):
- `300` = ₹3.00, `30000` = ₹300.00
- The front-end will format display strings.

### HTTP Status Codes
| Code | Meaning |
|------|---------|
| `200` | Success |
| `201` | Created |
| `204` | No content (DELETE success) |
| `400` | Validation error |
| `401` | Unauthenticated |
| `403` | Forbidden (wrong role) |
| `404` | Resource not found |
| `409` | Conflict (duplicate, etc.) |
| `422` | Unprocessable entity |
| `429` | Rate limit exceeded |
| `500` | Internal server error |

---

## 3. Data Models (Schemas)

These are the canonical entity schemas inferred from the front-end mock data and TypeScript types.

---

### 3.1 User (all roles)
```json
{
  "id": "uuid",
  "role": "patient | doctor | vendor",
  "phone": "+919876543210",
  "email": "user@example.com",
  "name": "Karthik Kumar",
  "avatarUrl": "https://cdn.chmc.health/avatars/uuid.jpg",
  "createdAt": "2025-01-01T00:00:00Z",
  "isVerified": true,
  "isActive": true
}
```

---

### 3.2 Patient (extends User)
```json
{
  "userId": "uuid",
  "dateOfBirth": "1993-04-15",
  "gender": "male | female | other",
  "bloodGroup": "O+",
  "address": "Bengaluru, India",
  "emergencyContact": "+919876543210"
}
```

---

### 3.3 Doctor (extends User)
```json
{
  "userId": "uuid",
  "registrationNumber": "MCI-12345",
  "degree": "MBBS, MD",
  "specialty": "Cardiologist",
  "experience": 10,
  "hospital": "Mercy Hospital",
  "consultationFee": 200000,
  "consultationTypes": ["chat", "voice", "video"],
  "availabilityHours": "10:30am – 5:30pm",
  "rating": 4.8,
  "reviewCount": 1200,
  "bio": "...",
  "isVerified": true,
  "kycStatus": "pending | verified | rejected"
}
```

---

### 3.4 Vendor (extends User)
```json
{
  "userId": "uuid",
  "shopName": "Apollo Pharmacy",
  "shopType": "Medical Shop | Pharmacy | Lab | Clinic",
  "address": "Electronic City Phase 2, Bengaluru",
  "gstNumber": "29ABCDE1234F1Z5",
  "shopLicense": "SL-12345",
  "panNumber": "ABCDE1234F",
  "aadhaarNumber": "XXXX-XXXX-1234",
  "yearEstablished": 2010,
  "operatingHours": "09:00am – 10:00pm",
  "logoUrl": "https://cdn.chmc.health/shops/uuid-logo.jpg",
  "galleryUrls": ["url1", "url2", "url3"],
  "serviceAreas": ["Electronic City", "HSR Layout"],
  "rating": 4.5,
  "isVerified": true,
  "kycStatus": "pending | verified | rejected"
}
```

---

### 3.5 Product
```json
{
  "id": "uuid",
  "vendorId": "uuid",
  "name": "Himalaya Cystone",
  "description": "Cystone Tablet supports urinary tract health...",
  "nutritionalInfo": "...",
  "category": "medicine | supplement | equipment | personal_care",
  "packSize": "40 Tablets",
  "sellerName": "Himalaya Wellness",
  "priceInPaise": 30000,
  "originalPriceInPaise": 60000,
  "discountPercent": 50,
  "stock": 200,
  "minOrderQty": 1,
  "suggestedQty": 2,
  "imageUrls": ["url1", "url2", "url3", "url4"],
  "rating": 4.5,
  "reviewCount": 2495,
  "inStock": true,
  "tags": ["urinary", "kidney"],
  "createdAt": "2025-01-01T00:00:00Z"
}
```

---

### 3.6 Lab
```json
{
  "id": "uuid",
  "vendorId": "uuid",
  "name": "Diagnocare Lab & Xray",
  "address": "Electronic City Phase 1, Bengaluru",
  "latitude": 12.8406,
  "longitude": 77.6779,
  "operatingHours": "10:30am – 5:30pm",
  "rating": 4.8,
  "reviewCount": 18100,
  "experienceYears": 10,
  "totalLabs": 10,
  "services": ["Blood Test", "Health Checkup", "MRI Scan"],
  "imageUrl": "https://...",
  "about": "...",
  "homeCollectionAvailable": true,
  "createdAt": "2025-01-01T00:00:00Z"
}
```

---

### 3.7 Lab Service / Test
```json
{
  "id": "uuid",
  "labId": "uuid",
  "name": "Blood Test – Complete Blood Count",
  "description": "...",
  "priceInPaise": 50000,
  "originalPriceInPaise": 70000,
  "discountPercent": 28,
  "preparationInstructions": "Fasting for 8 hours required",
  "reportDeliveryHours": 24,
  "homeCollectionAvailable": true,
  "category": "blood | radiology | cardiology | urology | general"
}
```

---

### 3.8 Appointment (Patient-side view)
```json
{
  "id": "uuid",
  "patientId": "uuid",
  "doctorId": "uuid",
  "doctorName": "Dr. Robert Johnson",
  "doctorSpecialty": "Dentist",
  "doctorAvatarUrl": "...",
  "consultationType": "chat | voice | video",
  "platform": "Zoom | In-App",
  "scheduledAt": "2025-08-29T10:30:00+05:30",
  "durationMinutes": 30,
  "status": "upcoming | today | tomorrow | completed | cancelled | rescheduled",
  "notesFromPatient": "Getting heavy fever from last night",
  "notesFromDoctor": "Follow-up on fever and cough symptoms.",
  "healthRecordIds": ["uuid1", "uuid2"],
  "priceInPaise": 200000,
  "badge": "In 10 Min's",
  "createdAt": "2025-08-01T00:00:00Z"
}
```

---

### 3.9 Appointment (Doctor-side view)
```json
{
  "id": "uuid",
  "patientId": "uuid",
  "patientName": "Ranveer Singh",
  "patientIdDisplay": "#PT10987",
  "patientAge": 32,
  "patientGender": "male",
  "patientAvatarUrl": "...",
  "condition": "Fever and Cough & Body Pains",
  "consultationType": "video | voice | chat",
  "scheduledAt": "2025-08-25T10:30:00+05:30",
  "status": "upcoming | past | cancelled",
  "notesFromDoctor": "...",
  "healthRecordIds": ["uuid1"]
}
```

---

### 3.10 Cart Item
```json
{
  "id": "uuid",
  "cartId": "uuid",
  "type": "product | appointment",
  "productId": "uuid",
  "productName": "Himalaya Cystone",
  "productImageUrl": "...",
  "quantity": 2,
  "unitPriceInPaise": 30000,
  "originalPriceInPaise": 60000,
  "rating": 4.5,
  "reviewCount": 2495,
  "addedAt": "2025-08-01T00:00:00Z"
}
```

---

### 3.11 Order
```json
{
  "id": "uuid",
  "orderId": "ORD-783627834",
  "customerId": "uuid",
  "vendorId": "uuid",
  "items": [
    {
      "productId": "uuid",
      "name": "Paricel 15mg",
      "quantity": 20,
      "unitPriceInPaise": 25000,
      "totalPriceInPaise": 500000
    }
  ],
  "subtotalInPaise": 1609990,
  "discountInPaise": 99990,
  "taxInPaise": 10000,
  "totalInPaise": 1509990,
  "couponCode": "FIRST15",
  "couponDiscountInPaise": 0,
  "deliveryAddress": { ... },
  "status": "pending | confirmed | processing | dispatched | out_for_delivery | delivered | cancelled | returned",
  "paymentStatus": "pending | paid | failed | refunded",
  "paymentMethod": "upi_gpay | upi_phonepe | upi_paytm | card | cod",
  "trackingId": "TRK-123456",
  "estimatedDeliveryAt": "2025-09-01T00:00:00Z",
  "createdAt": "2025-08-29T10:00:00Z"
}
```

---

### 3.12 Transaction (Wallet)
```json
{
  "id": "uuid",
  "walletId": "uuid",
  "type": "credit | debit | withdrawal | refund",
  "amount": 120000,
  "description": "Consultation – Ranveer Singh",
  "referenceId": "uuid",
  "referenceType": "appointment | order | withdrawal",
  "status": "pending | completed | failed",
  "createdAt": "2025-08-30T10:30:00Z"
}
```

---

### 3.13 Chat Conversation
```json
{
  "id": "uuid",
  "participantIds": ["uuid-patient", "uuid-doctor"],
  "participantNames": ["Karthik Kumar", "DR. Chloe"],
  "participantAvatarUrls": ["...", "..."],
  "lastMessage": "Hello! Are you available tonight?",
  "lastMessageType": "text | document | prescription",
  "lastMessageAt": "2025-08-30T14:58:00Z",
  "unreadCount": 2
}
```

---

### 3.14 Chat Message
```json
{
  "id": "uuid",
  "conversationId": "uuid",
  "senderId": "uuid",
  "type": "text | document | prescription | image",
  "text": "Hello, Keerthi!",
  "fileUrl": null,
  "fileName": null,
  "prescriptionId": null,
  "isOutgoing": false,
  "readAt": null,
  "createdAt": "2025-08-30T21:32:00Z"
}
```

---

### 3.15 Notification
```json
{
  "id": "uuid",
  "userId": "uuid",
  "category": "chat | call | video_call | appointment | order | general",
  "title": "New message from DR. Chloe",
  "body": "Hello! Are you available tonight?",
  "deepLinkScreen": "ChatRoom",
  "deepLinkParams": { "chatId": "uuid", "title": "DR. Chloe" },
  "isRead": false,
  "createdAt": "2025-08-30T14:58:00Z"
}
```

---

### 3.16 Address
```json
{
  "id": "uuid",
  "userId": "uuid",
  "label": "Home | Work | Other",
  "recipientName": "Karthik Kumar",
  "phone": "+919876543210",
  "alternatePhone": "+919876543211",
  "flatBuilding": "Flat 204, Sunrise Apartments",
  "locality": "Electronic City Phase 2",
  "city": "Bengaluru",
  "state": "Karnataka",
  "pincode": "560100",
  "latitude": 12.8406,
  "longitude": 77.6779,
  "isDefault": true
}
```

---

### 3.17 Health Record
```json
{
  "id": "uuid",
  "patientId": "uuid",
  "filename": "Reports.PDF",
  "fileType": "pdf | image",
  "fileUrl": "https://cdn.chmc.health/records/uuid.pdf",
  "uploadedAt": "2025-03-12T00:00:00Z",
  "description": "General Check Up",
  "appointmentId": "uuid"
}
```

---

### 3.18 Prescription
```json
{
  "id": "uuid",
  "appointmentId": "uuid",
  "doctorId": "uuid",
  "patientId": "uuid",
  "fileName": "Prescription_March_2025.pdf",
  "fileUrl": "https://cdn.chmc.health/prescriptions/uuid.pdf",
  "medications": [
    {
      "name": "Calpol 500mg",
      "dosage": "1 tablet",
      "frequency": "Twice a day",
      "duration": "5 days",
      "priceInPaise": 5000
    }
  ],
  "totalPriceInPaise": 15000,
  "notes": "Take after meals. Drink plenty of water.",
  "issuedAt": "2025-08-30T00:00:00Z"
}
```

---

### 3.19 Delivery Boy
```json
{
  "id": "uuid",
  "vendorId": "uuid",
  "name": "Ravi Kumar",
  "phone": "+919876543210",
  "avatarUrl": "...",
  "isAvailable": true,
  "currentOrderId": null
}
```

---

### 3.20 Review
```json
{
  "id": "uuid",
  "targetId": "uuid",
  "targetType": "doctor | lab | product | vendor",
  "authorId": "uuid",
  "authorName": "Karthik Kumar",
  "authorAvatarUrl": "...",
  "rating": 4.5,
  "text": "Dr. Robert Johnson is excellent...",
  "isVerifiedPurchase": true,
  "createdAt": "2025-08-30T00:00:00Z"
}
```

---

## 4. Authentication & Session APIs

---

### POST `/auth/login`
Login with email and password. Returns access + refresh tokens.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123",
  "role": "patient | doctor | vendor"
}
```

**Response `200`:**
```json
{
  "data": {
    "accessToken": "eyJ...",
    "refreshToken": "eyJ...",
    "expiresIn": 3600,
    "user": { /* User object */ }
  }
}
```

**Error Codes:** `INVALID_CREDENTIALS`, `ACCOUNT_INACTIVE`, `ROLE_MISMATCH`

---

### POST `/auth/login/phone`
Initiate phone-number login. Sends an OTP to the provided number.

**Request Body:**
```json
{
  "phone": "+919876543210",
  "role": "patient | doctor | vendor"
}
```

**Response `200`:**
```json
{ "data": { "otpSentTo": "+91987654****", "expiresInSeconds": 300 } }
```

**Error Codes:** `INVALID_PHONE`, `RATE_LIMIT_EXCEEDED`

---

### POST `/auth/otp/verify`
Verify an OTP. Used for both phone login and signup flows.

**Request Body:**
```json
{
  "phone": "+919876543210",
  "otp": "1234",
  "purpose": "login | signup"
}
```

**Response `200`:**
```json
{
  "data": {
    "verified": true,
    "accessToken": "eyJ...",
    "refreshToken": "eyJ...",
    "isNewUser": false,
    "user": { /* User object or null if new signup */ }
  }
}
```

**Error Codes:** `INVALID_OTP`, `OTP_EXPIRED`, `MAX_ATTEMPTS_EXCEEDED`

---

### POST `/auth/otp/resend`
Resend OTP to the phone number.

**Request Body:**
```json
{
  "phone": "+919876543210",
  "purpose": "login | signup"
}
```

**Response `200`:**
```json
{ "data": { "otpSentTo": "+91987654****", "expiresInSeconds": 300, "retryAfterSeconds": 60 } }
```

**Error Codes:** `RATE_LIMIT_EXCEEDED` (enforce 60-second cooldown)

---

### POST `/auth/refresh`
Refresh an expired access token.

**Request Body:**
```json
{ "refreshToken": "eyJ..." }
```

**Response `200`:**
```json
{
  "data": {
    "accessToken": "eyJ...",
    "expiresIn": 3600
  }
}
```

**Error Codes:** `REFRESH_TOKEN_INVALID`, `REFRESH_TOKEN_EXPIRED`

---

### POST `/auth/logout`
Invalidate the current session token.

**Headers:** `Authorization: Bearer <token>` (required)

**Request Body:** _(empty)_

**Response `204`:** No content.

---

### POST `/auth/password/forgot`
Initiate password reset. Sends an OTP to the user's registered phone/email.

**Request Body:**
```json
{ "email": "user@example.com" }
```

**Response `200`:**
```json
{ "data": { "resetToken": "temp-token", "expiresInSeconds": 300 } }
```

---

### POST `/auth/password/reset`
Set a new password using the reset token.

**Request Body:**
```json
{
  "resetToken": "temp-token",
  "newPassword": "NewSecurePassword123",
  "confirmPassword": "NewSecurePassword123"
}
```

**Response `200`:**
```json
{ "data": { "success": true } }
```

---

### POST `/auth/oauth/google`
Google OAuth login/signup.

**Request Body:**
```json
{ "idToken": "google-id-token", "role": "patient | doctor | vendor" }
```

**Response `200`:** Same as `/auth/login` response.

---

### POST `/auth/oauth/apple`
Apple Sign-In login/signup.

**Request Body:**
```json
{ "identityToken": "apple-identity-token", "role": "patient | doctor | vendor" }
```

**Response `200`:** Same as `/auth/login` response.

---

## 5. User / Profile APIs

---

### GET `/users/me`
Get the currently authenticated user's profile.

**Response `200`:**
```json
{ "data": { /* User + role-specific profile */ } }
```

---

### PUT `/users/me`
Update basic profile fields (name, email, avatar).

**Request Body:**
```json
{
  "name": "Karthik Kumar",
  "email": "karthik@example.com",
  "avatarUrl": "https://cdn.chmc.health/avatars/uuid.jpg"
}
```

**Response `200`:** Updated user object.

---

### GET `/users/me/addresses`
Get all saved delivery addresses for the current user.

**Response `200`:**
```json
{ "data": [ /* Address[] */ ] }
```

---

### POST `/users/me/addresses`
Add a new delivery address.

**Request Body:** Address object (without `id`, `userId`, `isDefault`).

**Response `201`:** Created address object.

---

### PUT `/users/me/addresses/:addressId`
Update an existing address.

**Request Body:** Partial Address fields.

**Response `200`:** Updated address object.

---

### DELETE `/users/me/addresses/:addressId`
Delete an address.

**Response `204`:** No content.

---

### POST `/users/me/addresses/:addressId/set-default`
Set an address as the default delivery address.

**Response `200`:** Updated address object with `isDefault: true`.

---

### GET `/users/me/health-records`
Get all health records for the authenticated patient.

**Query Params:** `page`, `pageSize`

**Response `200`:**
```json
{ "data": [ /* HealthRecord[] */ ] }
```

---

### POST `/users/me/health-records`
Upload a health record document.

**Content-Type:** `multipart/form-data`

**Form Fields:**
- `file` — the PDF or image file
- `description` — string
- `appointmentId` — optional UUID

**Response `201`:** Created HealthRecord object.

---

### DELETE `/users/me/health-records/:recordId`
Delete a health record.

**Response `204`:** No content.

---

### GET `/users/me/devices`
List registered push notification devices.

---

### POST `/users/me/devices`
Register a device for push notifications.

**Request Body:**
```json
{
  "pushToken": "ExponentPushToken[...]",
  "platform": "ios | android",
  "deviceId": "device-uuid"
}
```

**Response `201`:** `{ "data": { "deviceId": "uuid" } }`

---

### DELETE `/users/me/devices/:deviceId`
Unregister a device (on logout).

**Response `204`:** No content.

---

## 6. Doctor APIs

---

### POST `/doctors/register`
Complete doctor registration after OTP verification.

**Request Body:**
```json
{
  "userId": "uuid",
  "name": "Dr. Robert Johnson",
  "degree": "MBBS, MD",
  "experience": 10,
  "education": "AIIMS, New Delhi",
  "hospital": "Mercy Hospital",
  "isCurrentlyWorking": true,
  "consultationFeeInPaise": 200000,
  "termsAccepted": true
}
```

**Response `201`:** Doctor profile object.

---

### GET `/doctors`
List / search doctors with filters.

**Query Params:**
| Param | Type | Description |
|-------|------|-------------|
| `search` | string | Name or specialty search |
| `specialty` | string | Filter by specialty (e.g., `Cardiologist`) |
| `category` | string | `general | dental | kidney | heart | stomach | lung | brain | mental | liver` |
| `consultationType` | string | `chat | voice | video` |
| `sortBy` | string | `rating | experience | fee` |
| `page` | number | |
| `pageSize` | number | Default 20 |

**Response `200`:**
```json
{
  "data": [
    {
      "id": "uuid",
      "name": "Jennifer Miller",
      "specialty": "Pediatrician",
      "hospital": "Mercy Hospital",
      "rating": 4.8,
      "reviewCount": 1200,
      "availabilityHours": "10:30am – 5:30pm",
      "consultationFeeInPaise": 200000,
      "avatarUrl": "...",
      "isAvailable": true
    }
  ],
  "meta": { "page": 1, "pageSize": 20, "total": 150, "hasMore": true }
}
```

---

### GET `/doctors/featured`
Get featured/top doctors for the home screen.

**Query Params:** `limit` (default 5)

**Response `200`:** Array of doctor objects (same shape as above).

---

### GET `/doctors/:doctorId`
Get full doctor profile by ID.

**Response `200`:**
```json
{
  "data": {
    "id": "uuid",
    "name": "Dr. Robert Johnson",
    "specialty": "Dentist",
    "degree": "MBBS, MD",
    "experience": 10,
    "hospital": "Mercy Hospital",
    "bio": "...",
    "consultationTypes": ["chat", "voice", "video"],
    "consultationFeeInPaise": 200000,
    "rating": 4.8,
    "reviewCount": 1200,
    "availabilityHours": "10:30am – 5:30pm",
    "avatarUrl": "...",
    "education": "AIIMS, New Delhi",
    "specializations": ["Pediatrics", "Neonatology"],
    "languages": ["English", "Hindi"],
    "isFavourite": false
  }
}
```

---

### GET `/doctors/:doctorId/availability`
Get available date slots for a doctor.

**Query Params:** `fromDate` (ISO date), `toDate` (ISO date)

**Response `200`:**
```json
{
  "data": [
    {
      "date": "2025-08-29",
      "dayName": "Thu",
      "dayNum": "29",
      "available": true,
      "timeSlots": ["11:00AM", "12:00PM", "01:00PM", "03:00PM"]
    }
  ]
}
```

---

### GET `/doctors/:doctorId/fees`
Get consultation fees per consultation type.

**Response `200`:**
```json
{
  "data": {
    "chat": 150000,
    "voice": 180000,
    "video": 200000
  }
}
```

---

### GET `/doctors/:doctorId/reviews`
Get reviews for a doctor.

**Query Params:** `page`, `pageSize`

**Response `200`:** Paginated Review array.

---

### POST `/doctors/:doctorId/favourite`
Toggle favourite status for a doctor.

**Request Body:**
```json
{ "isFavourite": true }
```

**Response `200`:**
```json
{ "data": { "isFavourite": true } }
```

---

### GET `/doctors/me/stats`
Get statistics for the currently authenticated doctor's dashboard.

**Query Params:** `period` — `today | week | month | year`

**Response `200`:**
```json
{
  "data": {
    "totalAppointments": 238,
    "upcomingAppointments": 8,
    "cancelledAppointments": 20,
    "completedAppointments": 200,
    "walletBalance": 4900000,
    "earningsThisPeriod": 1200000,
    "chartData": {
      "labels": ["Mon 10", "Tue 11", "Wed 12", "Thu 13", "Fri 14", "Sat 15"],
      "values": [12, 20, 15, 30, 25, 18]
    }
  }
}
```

---

### PUT `/doctors/me/profile`
Update the authenticated doctor's profile.

**Request Body:** Partial Doctor fields.

**Response `200`:** Updated Doctor object.

---

## 7. Patient APIs

---

### POST `/patients/register`
Complete patient registration after OTP verification.

**Request Body:**
```json
{
  "userId": "uuid",
  "name": "Karthik Kumar",
  "dateOfBirth": "1993-04-15",
  "gender": "male",
  "phone": "+919876543210",
  "email": "karthik@example.com",
  "address": "Bengaluru, India",
  "password": "SecurePassword123",
  "avatarUrl": "https://cdn.chmc.health/avatars/uuid.jpg"
}
```

**Response `201`:** Patient profile + access token.

---

### GET `/patients/me/appointments`
Get the authenticated patient's appointments.

**Query Params:**
| Param | Type | Description |
|-------|------|-------------|
| `status` | string | `today \| tomorrow \| upcoming \| cancelled \| rescheduled \| completed` |
| `search` | string | Search by doctor name |
| `page` | number | |
| `pageSize` | number | Default 20 |

**Response `200`:**
```json
{
  "data": [
    {
      "id": "uuid",
      "doctorName": "Dr. Robert Johnson",
      "doctorSpecialty": "Dentist",
      "doctorAvatarUrl": "...",
      "consultationType": "video",
      "platform": "Zoom",
      "scheduledAt": "2025-08-29T10:30:00+05:30",
      "status": "today",
      "badge": "In 10 Min's"
    }
  ]
}
```

---

### GET `/patients/me/appointments/today`
Get today's appointments for the home screen widget.

**Response `200`:** Array of max 3 upcoming appointments for today.

---

### POST `/patients/me/appointments`
Book a doctor appointment.

**Request Body:**
```json
{
  "doctorId": "uuid",
  "consultationType": "video",
  "scheduledAt": "2025-08-29T10:30:00+05:30",
  "notesFromPatient": "Getting heavy fever from last night",
  "healthRecordIds": ["uuid1"],
  "attachmentUrls": ["https://cdn.chmc.health/uploads/doc.pdf"]
}
```

**Response `201`:** Full Appointment object.

---

### PUT `/patients/me/appointments/:appointmentId/reschedule`
Reschedule an appointment.

**Request Body:**
```json
{ "newScheduledAt": "2025-09-01T11:00:00+05:30" }
```

**Response `200`:** Updated Appointment object.

---

### PUT `/patients/me/appointments/:appointmentId/cancel`
Cancel an appointment.

**Request Body:**
```json
{ "reason": "Schedule conflict" }
```

**Response `200`:** Updated Appointment with `status: "cancelled"`.

---

## 8. Vendor APIs

---

### POST `/vendors/register`
Multi-step vendor registration. Called once all steps are completed.

**Request Body:**
```json
{
  "userId": "uuid",
  "shopName": "Apollo Pharmacy",
  "shopType": "Pharmacy",
  "address": "Electronic City Phase 2, Bengaluru",
  "latitude": 12.8406,
  "longitude": 77.6779,
  "yearEstablished": 2010,
  "ownerPhone": "+919876543210",
  "ownerEmail": "owner@apollopharmacy.in",
  "shopLicense": "SL-12345",
  "gstDocumentUrl": "https://cdn.chmc.health/kyc/uuid-gst.pdf",
  "certificateUrls": ["https://cdn.chmc.health/kyc/uuid-cert.pdf"],
  "shopImageUrls": ["url1", "url2", "url3"],
  "panCardUrl": "https://cdn.chmc.health/kyc/uuid-pan.jpg",
  "aadhaarUrl": "https://cdn.chmc.health/kyc/uuid-aadhaar.jpg",
  "serviceAreas": ["Electronic City", "HSR Layout"],
  "operatingHours": "09:00am – 10:00pm",
  "termsAccepted": true
}
```

**Response `201`:** Vendor profile object.

---

### GET `/vendors/me`
Get the authenticated vendor's shop profile.

**Response `200`:** Full Vendor object.

---

### PUT `/vendors/me`
Update vendor shop details.

**Request Body:** Partial Vendor fields (shopName, address, operatingHours, etc.).

**Response `200`:** Updated Vendor object.

---

### GET `/vendors/me/stats`
Get vendor dashboard statistics.

**Query Params:** `period` — `today | week | month | year`

**Response `200`:**
```json
{
  "data": {
    "totalOrders": 238,
    "totalProfitInPaise": 4900000,
    "pendingOrders": 5091,
    "pendingDeliveries": 1022,
    "trendPercent": 4.3,
    "trendDirection": "up | down",
    "chartData": {
      "labels": ["Mon 10", "Tue 11", "Wed 12", "Thu 13", "Fri 14", "Sat 15"],
      "values": [45, 80, 60, 100, 75, 110]
    }
  }
}
```

---

### GET `/vendors/me/products`
Get the vendor's own product listings.

**Query Params:**
| Param | Type | Description |
|-------|------|-------------|
| `search` | string | |
| `stockStatus` | string | `in_stock \| out_of_stock` |
| `mainTab` | string | `medicines \| orders \| cancelled \| order_status` |
| `page` | number | |
| `pageSize` | number | Default 20 |

**Response `200`:** Paginated Product array.

---

### POST `/vendors/me/products`
Add a new product.

**Request Body:** Product object (without `id`, `vendorId`, `createdAt`, `rating`, `reviewCount`).

**Response `201`:** Created Product object.

---

### PUT `/vendors/me/products/:productId`
Update an existing product.

**Request Body:** Partial Product fields.

**Response `200`:** Updated Product object.

---

### DELETE `/vendors/me/products/:productId`
Delete (or archive) a product.

**Response `204`:** No content.

---

### GET `/vendors/me/orders`
Get all orders for the vendor.

**Query Params:**
| Param | Type | Description |
|-------|------|-------------|
| `status` | string | `pending \| confirmed \| processing \| dispatched \| out_for_delivery \| delivered \| cancelled \| returned` |
| `tab` | string | `medicines \| orders \| pendingOrders \| pendingDelivers \| orderStatus` |
| `search` | string | Search by order ID or customer name |
| `page` | number | |
| `pageSize` | number | Default 20 |

**Response `200`:** Paginated Order array.

---

### GET `/vendors/me/orders/recent`
Get the most recent orders for the vendor home screen.

**Query Params:** `limit` (default 6)

**Response `200`:** Array of recent orders.

---

### GET `/vendors/me/orders/:orderId`
Get full order details.

**Response `200`:** Full Order object including all line items and customer details.

---

### PUT `/vendors/me/orders/:orderId/status`
Update an order status.

**Request Body:**
```json
{
  "status": "confirmed | processing | dispatched | out_for_delivery | delivered",
  "note": "Preparing order",
  "trackingId": "TRK-123456",
  "estimatedDeliveryAt": "2025-09-01T00:00:00Z"
}
```

**Response `200`:** Updated Order object.

---

### POST `/vendors/me/orders/:orderId/decline`
Decline/cancel an order with a reason.

**Request Body:**
```json
{
  "reason": "Out of stock",
  "refundRequired": true
}
```

**Response `200`:** Updated Order with `status: "cancelled"`.

---

### POST `/vendors/me/orders/:orderId/assign-delivery`
Assign a delivery boy to an order.

**Request Body:**
```json
{ "deliveryBoyId": "uuid" }
```

**Response `200`:** Updated Order with delivery boy details.

---

### POST `/vendors/me/orders/:orderId/schedule-delivery`
Schedule a delivery time slot.

**Request Body:**
```json
{
  "scheduledDeliveryAt": "2025-09-01T14:00:00+05:30",
  "deliveryBoyId": "uuid"
}
```

**Response `200`:** Updated Order.

---

### GET `/vendors/me/orders/:orderId/tracking`
Get real-time delivery tracking info for an order.

**Response `200`:**
```json
{
  "data": {
    "orderId": "uuid",
    "trackingId": "TRK-123456",
    "status": "out_for_delivery",
    "deliveryBoy": { "name": "Ravi Kumar", "phone": "+91..." },
    "currentLocation": { "latitude": 12.84, "longitude": 77.67 },
    "estimatedArrivalMinutes": 15,
    "timeline": [
      { "status": "confirmed",    "at": "2025-09-01T10:00:00Z" },
      { "status": "dispatched",   "at": "2025-09-01T12:00:00Z" }
    ]
  }
}
```

---

### GET `/vendors/me/delivery-boys`
List all delivery boys associated with this vendor.

**Response `200`:** Array of DeliveryBoy objects.

---

### POST `/vendors/me/delivery-boys`
Add a new delivery boy.

**Request Body:**
```json
{
  "name": "Ravi Kumar",
  "phone": "+919876543210",
  "avatarUrl": "..."
}
```

**Response `201`:** Created DeliveryBoy object.

---

### GET `/vendors/me/invoices`
Get vendor invoices.

**Query Params:** `page`, `pageSize`, `search`

**Response `200`:** Paginated array of invoice objects.

---

## 9. Product Catalog APIs

---

### GET `/products`
List all products across all vendors with filters.

**Query Params:**
| Param | Type | Description |
|-------|------|-------------|
| `search` | string | Name search |
| `category` | string | `medicine \| supplement \| equipment \| personal_care` |
| `vendorId` | string | Filter by vendor |
| `inStock` | boolean | |
| `minPrice` | number | In paise |
| `maxPrice` | number | In paise |
| `sortBy` | string | `price_asc \| price_desc \| rating \| popular` |
| `page` | number | |
| `pageSize` | number | Default 20 |

**Response `200`:** Paginated Product array.

---

### GET `/products/featured`
Get featured / popular products for the home screen.

**Query Params:** `limit` (default 6)

**Response `200`:** Array of Product objects.

---

### GET `/products/:productId`
Get full product details by ID.

**Response `200`:** Full Product object.

---

### GET `/products/:productId/reviews`
Get reviews for a product.

**Query Params:** `page`, `pageSize`

**Response `200`:** Paginated Review array.

---

### POST `/products/:productId/reviews`
Submit a review for a product (authenticated patient who purchased it).

**Request Body:**
```json
{
  "rating": 4.5,
  "text": "Great product, worked well for me."
}
```

**Response `201`:** Created Review object.

---

## 10. Lab APIs

---

### GET `/labs`
List / search labs.

**Query Params:**
| Param | Type | Description |
|-------|------|-------------|
| `search` | string | |
| `location` | string | City or area |
| `serviceType` | string | `in_lab \| in_home` |
| `service` | string | Filter by service name |
| `sortBy` | string | `rating \| distance \| price` |
| `page` | number | |
| `pageSize` | number | Default 20 |

**Response `200`:** Paginated Lab array.

---

### GET `/labs/featured`
Get featured labs.

**Query Params:** `limit` (default 5)

**Response `200`:** Array of Lab objects.

---

### GET `/labs/:labId`
Get full lab details.

**Response `200`:**
```json
{
  "data": {
    "id": "uuid",
    "name": "Diagnocare Lab & Xray",
    "address": "Electronic City Phase 1, Bengaluru",
    "latitude": 12.8406,
    "longitude": 77.6779,
    "operatingHours": "10:30am – 5:30pm",
    "rating": 4.8,
    "reviewCount": 18100,
    "experienceYears": 10,
    "totalBranches": 10,
    "imageUrl": "...",
    "about": "...",
    "homeCollectionAvailable": true,
    "services": [ /* LabService[] */ ],
    "isFavourite": false
  }
}
```

---

### GET `/labs/:labId/services`
Get all test services offered by a lab.

**Query Params:** `search`, `category`

**Response `200`:** Array of LabService objects.

---

### GET `/labs/:labId/availability`
Get available date and time slots for lab booking.

**Query Params:** `fromDate`, `toDate`, `serviceType` (`in_lab | in_home`)

**Response `200`:**
```json
{
  "data": [
    {
      "date": "2025-08-29",
      "dayName": "Thu",
      "dayNum": "29",
      "available": true,
      "timeSlots": ["11:00AM", "12:00PM", "01:00PM"]
    }
  ]
}
```

---

### GET `/labs/:labId/reviews`
Get reviews for a lab.

**Query Params:** `page`, `pageSize`

**Response `200`:** Paginated Review array.

---

### POST `/labs/:labId/favourite`
Toggle favourite status for a lab.

**Request Body:** `{ "isFavourite": true }`

**Response `200`:** `{ "data": { "isFavourite": true } }`

---

### POST `/labs/bookings`
Create a lab test booking.

**Request Body:**
```json
{
  "labId": "uuid",
  "patientName": "Karthik Kumar",
  "patientAge": 32,
  "patientGender": "male",
  "serviceIds": ["uuid1", "uuid2"],
  "serviceType": "in_home | in_lab",
  "scheduledAt": "2025-08-29T11:00:00+05:30",
  "homeAddress": { /* Address object — required if serviceType is in_home */ },
  "documentUrls": ["https://cdn.chmc.health/uploads/doc.pdf"],
  "notesForLab": "Fasting since 8pm last night"
}
```

**Response `201`:** Created Appointment / Booking object.

---

## 11. Appointments APIs

---

### GET `/appointments/:appointmentId`
Get full appointment details (shared — works for patient and doctor).

**Response `200`:** Full Appointment object (with doctor or patient details depending on caller role).

---

### GET `/appointments/:appointmentId/health-records`
Get health records attached to an appointment.

**Response `200`:** Array of HealthRecord objects.

---

### POST `/appointments/:appointmentId/prescriptions`
Doctor creates/attaches a prescription to an appointment.

**Request Body:**
```json
{
  "medications": [
    {
      "name": "Calpol 500mg",
      "dosage": "1 tablet",
      "frequency": "Twice a day",
      "duration": "5 days",
      "priceInPaise": 5000
    }
  ],
  "notes": "Take after meals. Drink plenty of water.",
  "prescriptionFileUrl": "https://cdn.chmc.health/prescriptions/uuid.pdf"
}
```

**Response `201`:** Created Prescription object.

---

### GET `/appointments/:appointmentId/prescriptions`
Get all prescriptions for an appointment.

**Response `200`:** Array of Prescription objects.

---

## 12. Cart & Orders APIs

---

### GET `/cart`
Get the current user's cart.

**Response `200`:**
```json
{
  "data": {
    "id": "uuid",
    "items": [ /* CartItem[] */ ],
    "subtotalInPaise": 1609990,
    "discountInPaise": 99990,
    "taxInPaise": 10000,
    "totalInPaise": 1509990,
    "itemCount": 4
  }
}
```

---

### POST `/cart/items`
Add an item to the cart.

**Request Body:**
```json
{
  "type": "product | appointment",
  "productId": "uuid",
  "quantity": 2
}
```

**Response `201`:** Updated Cart object.

---

### PUT `/cart/items/:itemId`
Update quantity of a cart item.

**Request Body:**
```json
{ "quantity": 3 }
```

**Response `200`:** Updated Cart object.

---

### DELETE `/cart/items/:itemId`
Remove an item from the cart.

**Response `200`:** Updated Cart object.

---

### POST `/cart/items/:itemId/save-for-later`
Move a cart item to the "saved" / wishlist section.

**Response `200`:** Updated Cart object.

---

### POST `/cart/clear`
Clear all items from the cart.

**Response `200`:** Empty Cart object.

---

### POST `/orders`
Place an order (called from CheckoutScreen).

**Request Body:**
```json
{
  "cartId": "uuid",
  "deliveryAddressId": "uuid",
  "couponCode": "FIRST15",
  "paymentMethod": "upi_gpay"
}
```

**Response `201`:** Created Order object including `paymentOrderId` (for payment gateway).

---

### GET `/orders`
Get order history for the current user.

**Query Params:** `status`, `page`, `pageSize`

**Response `200`:** Paginated Order array.

---

### GET `/orders/:orderId`
Get full order details for a patient.

**Response `200`:** Full Order object.

---

### GET `/orders/:orderId/tracking`
Get delivery tracking info for the patient.

**Response `200`:** Same tracking shape as vendor tracking endpoint.

---

## 13. Payments APIs

---

### POST `/payments/initiate`
Create a payment order with the payment gateway.

**Request Body:**
```json
{
  "orderId": "uuid",
  "amountInPaise": 1509990,
  "currency": "INR",
  "paymentMethod": "upi_gpay | upi_phonepe | upi_paytm | card"
}
```

**Response `201`:**
```json
{
  "data": {
    "paymentOrderId": "pay_abc123",
    "gatewayOrderId": "order_xyz789",
    "gatewayKey": "rzp_live_...",
    "amountInPaise": 1509990,
    "currency": "INR"
  }
}
```

---

### POST `/payments/verify`
Verify a payment after the gateway callback (called from the app after gateway SDK callback).

**Request Body:**
```json
{
  "paymentOrderId": "pay_abc123",
  "gatewayPaymentId": "pay_gateway_id",
  "gatewaySignature": "hmac_signature"
}
```

**Response `200`:**
```json
{
  "data": {
    "success": true,
    "orderId": "uuid",
    "transactionId": "uuid"
  }
}
```

---

### POST `/coupons/validate`
Validate a coupon code and return the discount amount.

**Request Body:**
```json
{
  "couponCode": "FIRST15",
  "cartTotal": 1609990,
  "userId": "uuid"
}
```

**Response `200`:**
```json
{
  "data": {
    "valid": true,
    "discountType": "percent | flat",
    "discountValue": 15,
    "discountInPaise": 241498,
    "maxDiscountInPaise": 50000,
    "description": "Extra 15% cashback. Up to ₹500 on your first order."
  }
}
```

**Error Codes:** `COUPON_INVALID`, `COUPON_EXPIRED`, `COUPON_ALREADY_USED`, `COUPON_MIN_ORDER_NOT_MET`

---

### POST `/payments/refund`
Initiate a refund for a cancelled order.

**Request Body:**
```json
{
  "orderId": "uuid",
  "reason": "Order cancelled by vendor",
  "amountInPaise": 1509990
}
```

**Response `200`:** `{ "data": { "refundId": "uuid", "estimatedDays": 5 } }`

---

## 14. Chat & Messaging APIs

---

### GET `/conversations`
Get all conversations for the current user.

**Query Params:** `search` (by participant name), `page`, `pageSize`

**Response `200`:**
```json
{
  "data": [
    {
      "id": "uuid",
      "participantName": "DR. Chloe",
      "participantAvatarUrl": "...",
      "participantRole": "doctor | vendor | patient",
      "lastMessage": "Hello! Are you available tonight?",
      "lastMessageType": "text | document | prescription",
      "lastMessageAt": "2025-08-30T14:58:00Z",
      "unreadCount": 2
    }
  ]
}
```

---

### POST `/conversations`
Start a new conversation (if one doesn't exist between the two users).

**Request Body:**
```json
{ "targetUserId": "uuid" }
```

**Response `201`:** Conversation object with `id`.

---

### GET `/conversations/:conversationId/messages`
Get message history for a conversation.

**Query Params:** `cursor` (for pagination), `pageSize` (default 30)

**Response `200`:**
```json
{
  "data": {
    "messages": [ /* ChatMessage[] in reverse chronological order */ ],
    "nextCursor": "message-uuid-cursor"
  }
}
```

---

### POST `/conversations/:conversationId/messages`
Send a message.

**Request Body (text message):**
```json
{
  "type": "text",
  "text": "Hello, Keerthi!"
}
```

**Request Body (document/prescription):**
```json
{
  "type": "document | prescription",
  "fileUrl": "https://cdn.chmc.health/chat/uuid.pdf",
  "fileName": "Prescription_March_2025.pdf",
  "prescriptionId": "uuid"
}
```

**Response `201`:** Created ChatMessage object.

---

### POST `/conversations/:conversationId/read`
Mark all messages in a conversation as read.

**Response `200`:** `{ "data": { "readCount": 5 } }`

---

## 15. Notifications APIs

---

### GET `/notifications`
Get all notifications for the current user.

**Query Params:**
| Param | Type | Description |
|-------|------|-------------|
| `category` | string | `chat \| call \| video_call \| appointment \| order \| general` |
| `isRead` | boolean | Filter by read status |
| `page` | number | |
| `pageSize` | number | Default 20 |

**Response `200`:** Paginated Notification array.

---

### GET `/notifications/unread-count`
Get the count of unread notifications (for the bell badge on the Header).

**Response `200`:**
```json
{ "data": { "count": 5 } }
```

---

### POST `/notifications/:notificationId/read`
Mark a single notification as read.

**Response `200`:** Updated Notification object.

---

### POST `/notifications/read-all`
Mark all notifications as read.

**Response `200`:** `{ "data": { "updatedCount": 12 } }`

---

## 16. Media Upload APIs

---

### POST `/media/upload`
Generic signed-URL upload for all file types used in the app.

**Request Body:**
```json
{
  "fileName": "profile.jpg",
  "mimeType": "image/jpeg",
  "fileSize": 512000,
  "context": "avatar | health_record | shop_image | kyc_document | product_image | chat_attachment | prescription"
}
```

**Response `200`:**
```json
{
  "data": {
    "uploadUrl": "https://storage.chmc.health/signed-upload-url?token=...",
    "fileUrl": "https://cdn.chmc.health/avatars/uuid.jpg",
    "expiresInSeconds": 300
  }
}
```

The front-end performs a direct PUT to `uploadUrl` with the file contents, then uses `fileUrl` in subsequent API calls.

**Validation:**
- Accepted MIME types by context: avatars → `image/jpeg, image/png, image/webp`; health records / KYC / prescriptions → `image/jpeg, image/png, application/pdf`
- Max file sizes: images → 5 MB; documents → 10 MB

---

## 17. Wallet APIs

---

### GET `/wallet`
Get wallet balance for the current user (doctor or vendor).

**Response `200`:**
```json
{
  "data": {
    "id": "uuid",
    "userId": "uuid",
    "balanceInPaise": 4900000,
    "pendingInPaise": 50000,
    "currency": "INR"
  }
}
```

---

### GET `/wallet/transactions`
Get wallet transaction history.

**Query Params:**
| Param | Type | Description |
|-------|------|-------------|
| `type` | string | `credit \| debit \| withdrawal \| refund` |
| `period` | string | `today \| week \| month \| year` |
| `fromDate` | string | ISO date |
| `toDate` | string | ISO date |
| `page` | number | |
| `pageSize` | number | Default 20 |

**Response `200`:** Paginated Transaction array.

---

### POST `/wallet/withdraw`
Initiate a withdrawal from wallet to bank account.

**Request Body:**
```json
{
  "amountInPaise": 500000,
  "bankAccountId": "uuid",
  "note": "Monthly withdrawal"
}
```

**Response `201`:**
```json
{
  "data": {
    "transactionId": "uuid",
    "status": "pending",
    "estimatedDays": 2
  }
}
```

---

### POST `/wallet/send`
Transfer money from vendor wallet to another user.

**Request Body:**
```json
{
  "recipientPhone": "+919876543210",
  "amountInPaise": 100000,
  "note": "Payment for services"
}
```

**Response `201`:** Transaction object.

---

### GET `/wallet/invoices`
Get all invoices for the vendor.

**Query Params:** `page`, `pageSize`, `search`

**Response `200`:**
```json
{
  "data": [
    {
      "id": "uuid",
      "customerName": "Karthik Kumar",
      "customerAvatarUrl": "...",
      "doctorName": "DR. Chloe",
      "dateTime": "2025-08-30T10:30:00Z",
      "amountInPaise": 120000,
      "orderId": "uuid"
    }
  ]
}
```

---

### GET `/wallet/bank-accounts`
List saved bank accounts for withdrawal.

**Response `200`:** Array of bank account objects.

---

### POST `/wallet/bank-accounts`
Add a bank account for withdrawal.

**Request Body:**
```json
{
  "accountHolderName": "Karthik Kumar",
  "accountNumber": "123456789012",
  "ifscCode": "HDFC0001234",
  "bankName": "HDFC Bank",
  "accountType": "savings | current"
}
```

**Response `201`:** Created bank account object.

---

## 18. Search APIs

---

### GET `/search`
Global search across doctors, products, labs, and services.

**Query Params:**
| Param | Type | Description |
|-------|------|-------------|
| `q` | string | Search query (required) |
| `type` | string | `doctor \| product \| lab \| all` (default `all`) |
| `page` | number | |
| `pageSize` | number | Default 20 |

**Response `200`:**
```json
{
  "data": {
    "doctors": [ /* Doctor[] — top 3 results */ ],
    "products": [ /* Product[] — top 3 results */ ],
    "labs": [ /* Lab[] — top 3 results */ ],
    "totalResults": 47
  }
}
```

---

### GET `/search/suggestions`
Autocomplete suggestions for the search bar.

**Query Params:** `q` (minimum 2 characters), `type`

**Response `200`:**
```json
{
  "data": [
    { "id": "uuid", "label": "Jennifer Miller", "type": "doctor", "subtitle": "Pediatrician" },
    { "id": "uuid", "label": "Himalaya Cystone", "type": "product", "subtitle": "40 Tablets · ₹300" }
  ]
}
```

---

### GET `/geocoding/autocomplete`
Address autocomplete for the map address picker.

**Query Params:** `q` (search text), `country` (default `IN`)

**Response `200`:**
```json
{
  "data": [
    {
      "placeId": "ChIJ...",
      "description": "Electronic City Phase 2, Bengaluru, Karnataka",
      "latitude": 12.8406,
      "longitude": 77.6779
    }
  ]
}
```

---

### GET `/geocoding/reverse`
Reverse geocode a lat/lng to an address (for map location picker).

**Query Params:** `latitude`, `longitude`

**Response `200`:**
```json
{
  "data": {
    "formattedAddress": "Flat 204, Sunrise Apartments, Electronic City Phase 2, Bengaluru, Karnataka 560100",
    "locality": "Electronic City Phase 2",
    "city": "Bengaluru",
    "state": "Karnataka",
    "pincode": "560100",
    "latitude": 12.8406,
    "longitude": 77.6779
  }
}
```

---

## 19. Real-time / WebSocket Events

The chat feature and live order tracking require real-time communication. Recommended: use **Socket.io** or **Firebase Realtime / Firestore** subscriptions.

---

### WebSocket Connection
```
ws://api.chmc.health/v1/ws?token=<access_token>
```

---

### Events: Chat (Client → Server)

| Event | Payload | Description |
|-------|---------|-------------|
| `join_conversation` | `{ conversationId }` | Subscribe to a conversation's messages |
| `leave_conversation` | `{ conversationId }` | Unsubscribe |
| `send_message` | `{ conversationId, type, text?, fileUrl?, fileName?, prescriptionId? }` | Send a message |
| `typing_start` | `{ conversationId }` | User started typing |
| `typing_stop` | `{ conversationId }` | User stopped typing |
| `mark_read` | `{ conversationId }` | Mark all messages as read |

---

### Events: Chat (Server → Client)

| Event | Payload | Description |
|-------|---------|-------------|
| `new_message` | Full ChatMessage object | New message received |
| `message_sent` | `{ messageId, status }` | Confirmation of send |
| `user_typing` | `{ conversationId, userId, name }` | Peer is typing |
| `user_stopped_typing` | `{ conversationId, userId }` | Peer stopped typing |
| `message_read` | `{ conversationId, userId, readAt }` | Peer read messages |
| `conversation_updated` | Partial Conversation object | Unread count or last message changed |

---

### Events: Order Tracking (Server → Client)

| Event | Payload | Description |
|-------|---------|-------------|
| `order_status_changed` | `{ orderId, status, updatedAt }` | Order status update |
| `delivery_location` | `{ orderId, latitude, longitude }` | Delivery boy live location |
| `delivery_arrived` | `{ orderId }` | Delivery boy has arrived |

---

### Events: Notifications (Server → Client)

| Event | Payload | Description |
|-------|---------|-------------|
| `new_notification` | Full Notification object | Push a notification in real time |
| `unread_count_changed` | `{ count }` | Update the notification badge |

---

## 20. Third-party Integrations Required

| Integration | Purpose | Recommended Provider |
|-------------|---------|----------------------|
| **SMS / OTP** | Send OTPs for login and signup | Twilio / MSG91 |
| **Payment Gateway** | Process UPI, card, and wallet payments | Razorpay |
| **Google OAuth** | "Continue with Google" login | Google Identity Platform |
| **Apple Sign-In** | "Continue with Apple" login | Apple Sign In |
| **Cloud Storage** | Store uploaded files (avatars, KYC, products, health records) | AWS S3 / Google Cloud Storage + CloudFront CDN |
| **Maps & Geocoding** | Address picker map, reverse geocoding, lab location map | Google Maps Platform (Static Maps API + Places Autocomplete + Geocoding) |
| **Push Notifications** | Appointment reminders, order updates, chat alerts | Firebase Cloud Messaging (FCM) + APNs |
| **Real-time Messaging** | Chat WebSocket infrastructure | Firebase Firestore / Socket.io on Node.js |
| **VoIP (Voice Calls)** | In-app voice consultations | Twilio Voice / Agora |
| **Video Calls** | In-app video consultations | Agora / Daily.co / Twilio Video |
| **Email** | Receipts, password reset, KYC status updates | SendGrid / AWS SES |
| **Error Monitoring** | Capture backend exceptions | Sentry |

---

## 21. API Summary Table

A complete flat list of all API endpoints for quick reference.

| # | Method | Endpoint | Caller Role | Screen / Feature |
|---|--------|----------|-------------|------------------|
| 1 | POST | `/auth/login` | all | LoginScreen |
| 2 | POST | `/auth/login/phone` | all | PhoneLoginScreen |
| 3 | POST | `/auth/otp/verify` | all | OTPVerificationScreen |
| 4 | POST | `/auth/otp/resend` | all | OTPVerificationScreen |
| 5 | POST | `/auth/refresh` | all | Token interceptor |
| 6 | POST | `/auth/logout` | all | ProfileScreen |
| 7 | POST | `/auth/password/forgot` | all | ForgotPasswordScreen |
| 8 | POST | `/auth/password/reset` | all | ForgotPasswordScreen |
| 9 | POST | `/auth/oauth/google` | all | LoginScreen |
| 10 | POST | `/auth/oauth/apple` | all | LoginScreen |
| 11 | GET | `/users/me` | all | App launch / ProfileScreen |
| 12 | PUT | `/users/me` | all | PersonalInformationScreen |
| 13 | GET | `/users/me/addresses` | patient | ShippingAddressScreen, CheckoutScreen |
| 14 | POST | `/users/me/addresses` | patient | AddNewAddressScreen |
| 15 | PUT | `/users/me/addresses/:id` | patient | AddNewAddressScreen |
| 16 | DELETE | `/users/me/addresses/:id` | patient | ShippingAddressScreen |
| 17 | POST | `/users/me/addresses/:id/set-default` | patient | ShippingAddressScreen |
| 18 | GET | `/users/me/health-records` | patient | HealthRecordsScreen, AppointmentDetailsScreen |
| 19 | POST | `/users/me/health-records` | patient | HealthRecordsScreen |
| 20 | DELETE | `/users/me/health-records/:id` | patient | HealthRecordsScreen |
| 21 | POST | `/users/me/devices` | all | App launch (post-auth) |
| 22 | DELETE | `/users/me/devices/:id` | all | Logout |
| 23 | POST | `/doctors/register` | doctor | FeeDetailsScreen (signup) |
| 24 | GET | `/doctors` | patient, vendor | DoctorsScreen, PurchaseScreen |
| 25 | GET | `/doctors/featured` | patient | UserHomeScreen |
| 26 | GET | `/doctors/:id` | patient | DoctorDetailsScreen |
| 27 | GET | `/doctors/:id/availability` | patient | DoctorBookingScreen |
| 28 | GET | `/doctors/:id/fees` | patient | DoctorBookingScreen |
| 29 | GET | `/doctors/:id/reviews` | patient | DoctorDetailsScreen |
| 30 | POST | `/doctors/:id/favourite` | patient | DoctorDetailsScreen |
| 31 | GET | `/doctors/me/stats` | doctor | DoctorHomeScreen |
| 32 | PUT | `/doctors/me/profile` | doctor | ProfileScreen (doctor) |
| 33 | POST | `/patients/register` | patient | PatientDetailsScreen (signup) |
| 34 | GET | `/patients/me/appointments` | patient | AppointmentsScreen |
| 35 | GET | `/patients/me/appointments/today` | patient | UserHomeScreen |
| 36 | POST | `/patients/me/appointments` | patient | DoctorBookingScreen |
| 37 | PUT | `/patients/me/appointments/:id/reschedule` | patient | AppointmentsScreen, CartScreen |
| 38 | PUT | `/patients/me/appointments/:id/cancel` | patient | AppointmentsScreen, CartScreen |
| 39 | POST | `/vendors/register` | vendor | ServiceAvailabilityScreen (signup) |
| 40 | GET | `/vendors/me` | vendor | VendorStoreScreen |
| 41 | PUT | `/vendors/me` | vendor | VendorEditShopScreen |
| 42 | GET | `/vendors/me/stats` | vendor | VendorHomeScreen |
| 43 | GET | `/vendors/me/products` | vendor | VendorStoreScreen |
| 44 | POST | `/vendors/me/products` | vendor | VendorEditProductScreen |
| 45 | PUT | `/vendors/me/products/:id` | vendor | VendorEditProductScreen |
| 46 | DELETE | `/vendors/me/products/:id` | vendor | VendorStoreScreen |
| 47 | GET | `/vendors/me/orders` | vendor | VendorOrdersScreen |
| 48 | GET | `/vendors/me/orders/recent` | vendor | VendorHomeScreen |
| 49 | GET | `/vendors/me/orders/:id` | vendor | VendorOrderDetailsScreen |
| 50 | PUT | `/vendors/me/orders/:id/status` | vendor | VendorOrderStatusScreen |
| 51 | POST | `/vendors/me/orders/:id/decline` | vendor | VendorDeclineOrderScreen |
| 52 | POST | `/vendors/me/orders/:id/assign-delivery` | vendor | VendorAddDeliveryBoyScreen |
| 53 | POST | `/vendors/me/orders/:id/schedule-delivery` | vendor | VendorScheduleDeliveryScreen |
| 54 | GET | `/vendors/me/orders/:id/tracking` | vendor | VendorOrderTrackingScreen |
| 55 | GET | `/vendors/me/delivery-boys` | vendor | VendorAddDeliveryBoyScreen |
| 56 | POST | `/vendors/me/delivery-boys` | vendor | VendorAddDeliveryBoyScreen |
| 57 | GET | `/vendors/me/invoices` | vendor | VendorInvoicesScreen |
| 58 | GET | `/products` | patient, vendor | PurchaseScreen, VendorStoreScreen |
| 59 | GET | `/products/featured` | patient | PurchaseHomeScreen |
| 60 | GET | `/products/:id` | patient | ProductViewScreen |
| 61 | GET | `/products/:id/reviews` | patient | ProductViewScreen |
| 62 | POST | `/products/:id/reviews` | patient | ProductViewScreen |
| 63 | GET | `/labs` | patient | PurchaseScreen |
| 64 | GET | `/labs/featured` | patient | PurchaseHomeScreen |
| 65 | GET | `/labs/:id` | patient | LabDetailsScreen |
| 66 | GET | `/labs/:id/services` | patient | SelectServicesScreen |
| 67 | GET | `/labs/:id/availability` | patient | BookingDateTimeScreen |
| 68 | GET | `/labs/:id/reviews` | patient | LabDetailsScreen |
| 69 | POST | `/labs/:id/favourite` | patient | LabDetailsScreen |
| 70 | POST | `/labs/bookings` | patient | BookingDateTimeScreen |
| 71 | GET | `/appointments/:id` | patient, doctor | AppointmentDetailsScreen |
| 72 | GET | `/appointments/:id/health-records` | patient, doctor | AppointmentDetailsScreen |
| 73 | POST | `/appointments/:id/prescriptions` | doctor | PrescriptionScreen |
| 74 | GET | `/appointments/:id/prescriptions` | patient, doctor | AppointmentDetailsScreen, ChatRoomScreen |
| 75 | GET | `/cart` | patient | CartScreen, Header badge |
| 76 | POST | `/cart/items` | patient | PurchaseScreen, ProductViewScreen |
| 77 | PUT | `/cart/items/:id` | patient | CartScreen |
| 78 | DELETE | `/cart/items/:id` | patient | CartScreen |
| 79 | POST | `/cart/items/:id/save-for-later` | patient | CartScreen |
| 80 | POST | `/cart/clear` | patient | Post-order |
| 81 | POST | `/orders` | patient | CheckoutScreen |
| 82 | GET | `/orders` | patient | ProfileScreen → OrderHistoryScreen |
| 83 | GET | `/orders/:id` | patient | Order confirmation / tracking |
| 84 | GET | `/orders/:id/tracking` | patient | VendorOrderTrackingScreen (patient view) |
| 85 | POST | `/payments/initiate` | patient | PaymentScreen |
| 86 | POST | `/payments/verify` | patient | PaymentScreen |
| 87 | POST | `/coupons/validate` | patient | PaymentScreen |
| 88 | POST | `/payments/refund` | system | Post-cancellation |
| 89 | GET | `/conversations` | all | ChatListScreen |
| 90 | POST | `/conversations` | all | ChatListScreen (new chat) |
| 91 | GET | `/conversations/:id/messages` | all | ChatRoomScreen |
| 92 | POST | `/conversations/:id/messages` | all | ChatRoomScreen |
| 93 | POST | `/conversations/:id/read` | all | ChatRoomScreen |
| 94 | GET | `/notifications` | all | NotificationScreen |
| 95 | GET | `/notifications/unread-count` | all | Header badge |
| 96 | POST | `/notifications/:id/read` | all | NotificationScreen |
| 97 | POST | `/notifications/read-all` | all | NotificationScreen |
| 98 | POST | `/media/upload` | all | All upload flows |
| 99 | GET | `/wallet` | doctor, vendor | DoctorWalletScreen, VendorWalletScreen |
| 100 | GET | `/wallet/transactions` | doctor, vendor | DoctorWalletScreen, VendorWalletScreen |
| 101 | POST | `/wallet/withdraw` | doctor, vendor | VendorWithdrawScreen |
| 102 | POST | `/wallet/send` | vendor | VendorSendMoneyScreen |
| 103 | GET | `/wallet/invoices` | vendor | VendorInvoicesScreen |
| 104 | GET | `/wallet/bank-accounts` | doctor, vendor | VendorWithdrawScreen |
| 105 | POST | `/wallet/bank-accounts` | doctor, vendor | VendorWithdrawScreen |
| 106 | GET | `/search` | all | Global search |
| 107 | GET | `/search/suggestions` | all | Search autocomplete |
| 108 | GET | `/geocoding/autocomplete` | patient | AddNewAddressMapScreen |
| 109 | GET | `/geocoding/reverse` | patient | AddNewAddressMapScreen |

**Total: 109 REST endpoints + WebSocket real-time channel**

---

*End of Backend API Specification*
