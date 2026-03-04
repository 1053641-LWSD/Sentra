# 🌙 Sentra — Setup Guide

## Prerequisites

Make sure you have these installed before starting:

- **Node.js** 18+ → https://nodejs.org
- **React Native CLI** → `npm install -g react-native-cli`
- **Watchman** (macOS) → `brew install watchman`

### For iOS (Mac only):
- Xcode 14+ from the App Store
- CocoaPods → `sudo gem install cocoapods`

### For Android:
- Android Studio → https://developer.android.com/studio
- Java 17 (comes with Android Studio)
- Set up `ANDROID_HOME` environment variable

---

## 🚀 Quick Start

### 1. Initialize a new React Native project

```bash
npx react-native init Sentra --template react-native-template-typescript
cd Sentra
```

### 2. Replace/add files from this package

Copy all files from this folder into your `Sentra/` project directory.
Your project structure should look like:

```
Sentra/
├── App.tsx                     ← Replace
├── package.json                ← Replace (then npm install)
├── tsconfig.json               ← Replace
├── babel.config.js             ← Replace
├── metro.config.js             ← Replace
└── src/
    ├── context/
    │   ├── AppContext.tsx
    │   └── SafeCallContext.tsx
    ├── navigation/
    │   └── AppNavigator.tsx
    ├── screens/
    │   ├── HomeScreen.tsx
    │   ├── SafeCallScreen.tsx
    │   ├── ActiveCallScreen.tsx
    │   ├── SOSScreen.tsx
    │   ├── MapScreen.tsx
    │   ├── CommunityScreen.tsx
    │   └── ProfileScreen.tsx
    ├── components/
    │   ├── QuickActionCard.tsx
    │   └── SafetyStatusBanner.tsx
    └── utils/
        └── theme.ts
```

### 3. Install dependencies

```bash
npm install
```

### 4. iOS — install pods

```bash
cd ios && pod install && cd ..
```

### 5. Run the app

**iOS Simulator:**
```bash
npx react-native run-ios
```

**Android Emulator** (open Android Studio emulator first):
```bash
npx react-native run-android
```

**Start Metro bundler separately (optional):**
```bash
npx react-native start
```

---

## 🗂️ Project Structure

| Folder | Purpose |
|--------|---------|
| `src/screens/` | Full screen components (one per tab + modals) |
| `src/components/` | Reusable UI building blocks |
| `src/context/` | Global state (app data + SafeCall logic) |
| `src/navigation/` | Tab + stack navigation setup |
| `src/utils/theme.ts` | Colors, typography, spacing constants |

---

## 📱 Features Implemented

| Feature | Status |
|---------|--------|
| 🏠 Home dashboard | ✅ Complete |
| 📞 AI SafeCall setup screen | ✅ Complete |
| 📵 Active call UI with AI scripts | ✅ Complete |
| 🆘 SOS flow (confirm → countdown → alerted) | ✅ Complete |
| 🗺️ Area Reporting (mock data) | ✅ Complete |
| 💬 Community forum + resources | ✅ Complete |
| 👤 Profile + trusted contacts management | ✅ Complete |
| 🌙 Dark theme throughout | ✅ Complete |

---

## 🔧 Connecting Real Features (Next Steps)

### Live Location Sharing
```bash
npm install @react-native-community/geolocation
```
Then in `AppContext.tsx`, call `Geolocation.getCurrentPosition()` and send to a backend.

### Real Maps
```bash
npm install react-native-maps
```
Replace the map placeholder in `MapScreen.tsx` with:
```tsx
import MapView, {Heatmap} from 'react-native-maps';
<MapView style={{flex: 1}} />
```

### Push Notifications (for SOS alerts)
```bash
npm install @notifee/react-native
# or for Firebase:
npm install @react-native-firebase/messaging
```

### Voice for SafeCall
```bash
npm install react-native-tts  # text-to-speech
npm install react-native-sound # play ringtone
```

### Backend / API
Suggested stack: **Supabase** (free tier) for:
- User accounts
- Real-time location sharing
- Area reports database
- Push notification triggers

---

## 🐛 Common Issues

**Metro bundler won't start:**
```bash
npx react-native start --reset-cache
```

**iOS build fails:**
```bash
cd ios && pod install --repo-update && cd ..
```

**Android: SDK not found:**
Add to `~/.zshrc` or `~/.bash_profile`:
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

---

## 💜 App Concept

Sentra is a **preventative safety platform** for women navigating public spaces.
Unlike emergency-only apps, it focuses on:
- Everyday emotional comfort (AI SafeCall)
- Proactive awareness (safety map + reports)
- Community support (forum + tips)
- Rapid escalation when truly needed (SOS)

---

*Built with React Native 0.73 + TypeScript*
