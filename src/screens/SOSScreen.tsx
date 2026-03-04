// src/screens/SOSScreen.tsx
import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {Colors, BorderRadius} from '../utils/theme';
import {useApp} from '../context/AppContext';

type SOSState = 'confirm' | 'alerting' | 'alerted';

export default function SOSScreen() {
  const navigation = useNavigation<any>();
  const {trustedContacts} = useApp();
  const [state, setState] = useState<SOSState>('confirm');
  const [countdown, setCountdown] = useState(5);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (state === 'alerting') {
      // Pulse animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.15,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ]),
      ).start();

      // Auto-send after countdown
      const timer = setInterval(() => {
        setCountdown(c => {
          if (c <= 1) {
            clearInterval(timer);
            setState('alerted');
            return 0;
          }
          return c - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [state]);

  const handleConfirm = () => setState('alerting');
  const handleCancel = () => navigation.goBack();
  const handleSilentSOS = () => {
    setState('alerting');
  };

  return (
    <SafeAreaView style={styles.container}>
      {state === 'confirm' && (
        <View style={styles.inner}>
          <Text style={styles.warningEmoji}>🆘</Text>
          <Text style={styles.title}>Emergency SOS</Text>
          <Text style={styles.subtitle}>
            This will alert your trusted contacts with your location.
          </Text>

          <View style={styles.contactsBox}>
            <Text style={styles.contactsLabel}>Will alert:</Text>
            {trustedContacts.map(c => (
              <Text key={c.id} style={styles.contactItem}>
                👤 {c.name} ({c.phone})
              </Text>
            ))}
          </View>

          <TouchableOpacity
            style={styles.confirmBtn}
            onPress={handleConfirm}>
            <Text style={styles.confirmBtnText}>🔴 Send SOS Alert</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.silentBtn}
            onPress={handleSilentSOS}>
            <Text style={styles.silentBtnText}>
              🤫 Silent SOS (no sound/vibration)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
            <Text style={styles.cancelBtnText}>Cancel — I'm safe</Text>
          </TouchableOpacity>
        </View>
      )}

      {state === 'alerting' && (
        <View style={styles.inner}>
          <Animated.Text
            style={[styles.bigSOS, {transform: [{scale: pulseAnim}]}]}>
            🆘
          </Animated.Text>
          <Text style={styles.title}>Sending SOS in {countdown}...</Text>
          <Text style={styles.subtitle}>Your location is being shared.</Text>
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => {
              setState('confirm');
              setCountdown(5);
            }}>
            <Text style={styles.cancelBtnText}>✋ Cancel — I'm safe</Text>
          </TouchableOpacity>
        </View>
      )}

      {state === 'alerted' && (
        <View style={styles.inner}>
          <Text style={styles.warningEmoji}>✅</Text>
          <Text style={styles.title}>SOS Alert Sent</Text>
          <Text style={styles.subtitle}>
            Your contacts have been notified and can see your live location.
          </Text>
          <View style={styles.contactsBox}>
            {trustedContacts.map(c => (
              <Text key={c.id} style={styles.sentItem}>
                ✅ {c.name} — Notified
              </Text>
            ))}
          </View>
          <TouchableOpacity
            style={styles.callEmergency}
            onPress={() =>
              Alert.alert(
                'Call 911',
                'This would dial emergency services in a real deployment.',
              )
            }>
            <Text style={styles.callEmergencyText}>📞 Call 911</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => navigation.goBack()}>
            <Text style={styles.cancelBtnText}>I'm now safe — dismiss</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A0000',
    justifyContent: 'center',
  },
  inner: {
    paddingHorizontal: 28,
    alignItems: 'center',
    gap: 16,
  },
  warningEmoji: {fontSize: 72, marginBottom: 8},
  bigSOS: {fontSize: 80},
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.white,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    lineHeight: 22,
  },
  contactsBox: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: BorderRadius.lg,
    padding: 16,
    width: '100%',
    gap: 6,
  },
  contactsLabel: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  contactItem: {color: Colors.white, fontSize: 14},
  sentItem: {color: Colors.success, fontSize: 14},
  confirmBtn: {
    backgroundColor: Colors.danger,
    borderRadius: BorderRadius.full,
    paddingVertical: 16,
    paddingHorizontal: 40,
    width: '100%',
    alignItems: 'center',
    shadowColor: Colors.danger,
    shadowOpacity: 0.5,
    shadowRadius: 12,
    shadowOffset: {width: 0, height: 4},
    elevation: 8,
  },
  confirmBtnText: {fontSize: 17, fontWeight: '800', color: Colors.white},
  silentBtn: {
    borderWidth: 1,
    borderColor: Colors.warning,
    borderRadius: BorderRadius.full,
    paddingVertical: 14,
    paddingHorizontal: 24,
    width: '100%',
    alignItems: 'center',
  },
  silentBtnText: {fontSize: 14, color: Colors.warning, fontWeight: '600'},
  cancelBtn: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  cancelBtnText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
    textDecorationLine: 'underline',
  },
  callEmergency: {
    backgroundColor: Colors.success,
    borderRadius: BorderRadius.full,
    paddingVertical: 16,
    paddingHorizontal: 40,
    width: '100%',
    alignItems: 'center',
  },
  callEmergencyText: {fontSize: 17, fontWeight: '700', color: Colors.white},
});
