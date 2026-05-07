# FRUTERIA Installation Guide

## 1. Install Required Software

- Node.js: https://nodejs.org
- VS Code: https://code.visualstudio.com
- Android Studio: https://developer.android.com/studio

Install Expo + EAS:

```bash
npm install -g expo-cli
npm install -g eas-cli
```

## 2. MongoDB Atlas Setup

Create free DB:
https://mongodb.com/atlas

Add IP:
0.0.0.0/0

Copy connection string into backend/.env

## 3. Backend Setup

```bash
cd backend
npm install
node server.js
```

## 4. Mobile App Setup

```bash
cd mobile-app
npm install
```

Run:
```bash
npx expo start
```

Generate APK:
```bash
eas build -p android --profile preview
```

## 5. Admin Dashboard

```bash
cd admin-dashboard
npm install
npm start
```