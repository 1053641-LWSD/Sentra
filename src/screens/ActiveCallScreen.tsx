// src/screens/ActiveCallScreen.tsx
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {Colors, BorderRadius} from '../utils/theme';
import {useSafeCall, AI_SCRIPTS} from '../context/SafeCallContext';

function formatDuration(secs: number): string {
  const m = Math.floor(secs / 60)
    .toString()
    .padStart(2, '0');
  const s = (secs % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function ActiveCallScreen() {
  const navigation = useNavigation<any>();
  const {callStatus, callDuration, callerName, endCall} = useSafeCall();
  const [scriptIndex, setScriptIndex] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speakerOn, setSpeakerOn] = useState(false);
  const pulseAnim = new Animated.Value(1);

  useEffect(() => {
    // Cycle through AI scripts every 8 seconds
    const interval = setInterval(() => {
      setScriptIndex(i => (i + 1) % AI_SCRIPTS.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Pulse animation for ringing
    if (callStatus === 'ringing') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.08,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
        ]),
      ).start();
    }
  }, [callStatus]);

  useEffect(() => {
    if (callStatus === 'idle') {
      navigation.goBack();
    }
  }, [callStatus]);

  const handleEndCall = () => {
    endCall();
    navigation.goBack();
  };

  const handleSOS = () => {
    endCall();
    navigation.navigate('SOS');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Caller info */}
      <View style={styles.callerSection}>
        <Animated.View
          style={[styles.avatarOuter, {transform: [{scale: pulseAnim}]}]}>
          <View style={styles.avatar}>
            <Text style={styles.avatarInitial}>
              {callerName.charAt(0).toUpperCase()}
            </Text>
          </View>
        </Animated.View>
        <Text style={styles.callerName}>{callerName}</Text>
        <Text style={styles.callStatus}>
          {callStatus === 'ringing'
            ? '📳 Incoming call...'
            : callStatus === 'active'
            ? formatDuration(callDuration)
            : 'Ending...'}
        </Text>
      </View>

      {/* AI script bubble */}
      {callStatus === 'active' && (
        <View style={styles.scriptBubble}>
          <Text style={styles.scriptLabel}>🤖 AI is saying:</Text>
          <Text style={styles.scriptText}>{AI_SCRIPTS[scriptIndex]}</Text>
        </View>
      )}

      {/* Call controls */}
      <View style={styles.controls}>
        <View style={styles.controlRow}>
          <CallControl
            emoji={muted ? '🔇' : '🎤'}
            label={muted ? 'Unmute' : 'Mute'}
            onPress={() => setMuted(!muted)}
            active={muted}
          />
          <CallControl
            emoji="🔊"
            label="Speaker"
            onPress={() => setSpeakerOn(!speakerOn)}
            active={speakerOn}
          />
          <CallControl
            emoji="⌨️"
            label="Keypad"
            onPress={() => {}}
          />
        </View>

        {/* End call */}
        <TouchableOpacity style={styles.endBtn} onPress={handleEndCall}>
          <Text style={styles.endBtnText}>📵 End Call</Text>
        </TouchableOpacity>

        {/* Escalate to SOS */}
        <TouchableOpacity style={styles.sosEscalate} onPress={handleSOS}>
          <Text style={styles.sosEscalateText}>🆘 Escalate to SOS</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function CallControl({
  emoji,
  label,
  onPress,
  active,
}: {
  emoji: string;
  label: string;
  onPress: () => void;
  active?: boolean;
}) {
  return (
    <TouchableOpacity
      style={[styles.controlBtn, active && styles.controlBtnActive]}
      onPress={onPress}>
      <Text style={styles.controlEmoji}>{emoji}</Text>
      <Text style={styles.controlLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A14',
    justifyContent: 'space-between',
    paddingVertical: 40,
    paddingHorizontal: 24,
  },
  callerSection: {alignItems: 'center', marginTop: 40},
  avatarOuter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.primary + '33',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    fontSize: 42,
    fontWeight: '700',
    color: Colors.white,
  },
  callerName: {
    fontSize: 30,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 8,
  },
  callStatus: {
    fontSize: 16,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  scriptBubble: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    marginHorizontal: 10,
  },
  scriptLabel: {
    fontSize: 11,
    color: Colors.primaryLight,
    fontWeight: '600',
    marginBottom: 6,
  },
  scriptText: {
    fontSize: 15,
    color: Colors.text,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  controls: {gap: 16},
  controlRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  controlBtn: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  controlBtnActive: {backgroundColor: Colors.primary + '44'},
  controlEmoji: {fontSize: 24},
  controlLabel: {fontSize: 11, color: Colors.textMuted},
  endBtn: {
    backgroundColor: Colors.danger,
    borderRadius: BorderRadius.full,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: Colors.danger,
    shadowOpacity: 0.5,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 4},
    elevation: 6,
  },
  endBtnText: {fontSize: 18, fontWeight: '700', color: Colors.white},
  sosEscalate: {
    borderWidth: 1,
    borderColor: Colors.warning,
    borderRadius: BorderRadius.full,
    paddingVertical: 12,
    alignItems: 'center',
  },
  sosEscalateText: {fontSize: 14, color: Colors.warning, fontWeight: '600'},
});
