// src/screens/SafeCallScreen.tsx
import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {Colors, Spacing, BorderRadius, Typography} from '../utils/theme';
import {useSafeCall} from '../context/SafeCallContext';

const CALLER_PRESETS = [
  {name: 'Mom', emoji: '👩'},
  {name: 'Best Friend', emoji: '👧'},
  {name: 'Sister', emoji: '👭'},
  {name: 'Alex', emoji: '🧑'},
  {name: 'Work Colleague', emoji: '💼'},
  {name: 'Custom...', emoji: '✏️'},
];

const SCENARIOS = [
  {title: 'Walking home', desc: 'Natural chatty conversation', emoji: '🚶‍♀️'},
  {title: 'On transit', desc: 'Quick check-in style', emoji: '🚌'},
  {title: 'Parking garage', desc: 'Loud/energetic tone', emoji: '🅿️'},
  {title: 'Late night', desc: 'Casual staying-up chat', emoji: '🌙'},
];

export default function SafeCallScreen() {
  const navigation = useNavigation<any>();
  const {startCall} = useSafeCall();
  const [selectedCaller, setSelectedCaller] = useState('Mom');
  const [customName, setCustomName] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [callDelay, setCallDelay] = useState(0);

  const handleStartCall = () => {
    const name = showCustomInput && customName ? customName : selectedCaller;
    startCall(name);
    navigation.navigate('ActiveCall');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>🤖 AI SafeCall</Text>
        <Text style={styles.subtitle}>
          Instantly simulate a real phone call to make you appear occupied and
          deter unwanted attention.
        </Text>

        {/* Who's calling */}
        <Text style={styles.sectionLabel}>Who's calling?</Text>
        <View style={styles.callerGrid}>
          {CALLER_PRESETS.map(preset => (
            <TouchableOpacity
              key={preset.name}
              style={[
                styles.callerChip,
                selectedCaller === preset.name && styles.callerChipActive,
              ]}
              onPress={() => {
                if (preset.name === 'Custom...') {
                  setShowCustomInput(true);
                  setSelectedCaller('Custom...');
                } else {
                  setShowCustomInput(false);
                  setSelectedCaller(preset.name);
                }
              }}>
              <Text style={styles.callerEmoji}>{preset.emoji}</Text>
              <Text
                style={[
                  styles.callerName,
                  selectedCaller === preset.name && styles.callerNameActive,
                ]}>
                {preset.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {showCustomInput && (
          <TextInput
            style={styles.customInput}
            placeholder="Enter caller name..."
            placeholderTextColor={Colors.textMuted}
            value={customName}
            onChangeText={setCustomName}
          />
        )}

        {/* Delay timer */}
        <Text style={styles.sectionLabel}>Incoming call delay</Text>
        <View style={styles.delayRow}>
          {[0, 5, 10, 30].map(sec => (
            <TouchableOpacity
              key={sec}
              style={[
                styles.delayChip,
                callDelay === sec && styles.delayChipActive,
              ]}
              onPress={() => setCallDelay(sec)}>
              <Text
                style={[
                  styles.delayText,
                  callDelay === sec && styles.delayTextActive,
                ]}>
                {sec === 0 ? 'Now' : `${sec}s`}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Scenario hint */}
        <Text style={styles.sectionLabel}>Scenario presets</Text>
        <View style={styles.scenarioList}>
          {SCENARIOS.map(s => (
            <View key={s.title} style={styles.scenarioItem}>
              <Text style={styles.scenarioEmoji}>{s.emoji}</Text>
              <View>
                <Text style={styles.scenarioTitle}>{s.title}</Text>
                <Text style={styles.scenarioDesc}>{s.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* How it works */}
        <View style={styles.howItWorks}>
          <Text style={styles.howTitle}>How it works</Text>
          <Text style={styles.howItem}>✅ Plays realistic ringing sound</Text>
          <Text style={styles.howItem}>✅ Shows incoming call screen</Text>
          <Text style={styles.howItem}>✅ AI provides conversation responses</Text>
          <Text style={styles.howItem}>✅ Can escalate to real SOS if needed</Text>
        </View>

        {/* Start button */}
        <TouchableOpacity style={styles.startBtn} onPress={handleStartCall}>
          <Text style={styles.startBtnText}>📞 Start SafeCall</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.background},
  scroll: {padding: Spacing.md, paddingBottom: 40},
  title: {fontSize: 24, fontWeight: '700', color: Colors.text, marginBottom: 6},
  subtitle: {
    fontSize: 14,
    color: Colors.textMuted,
    marginBottom: Spacing.lg,
    lineHeight: 20,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
    marginTop: Spacing.md,
  },
  callerGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  callerChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.full,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  callerChipActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '22',
  },
  callerEmoji: {fontSize: 16},
  callerName: {fontSize: 13, color: Colors.textMuted},
  callerNameActive: {color: Colors.primaryLight, fontWeight: '600'},
  customInput: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    padding: 12,
    color: Colors.text,
    marginTop: 8,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  delayRow: {flexDirection: 'row', gap: 10},
  delayChip: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  delayChipActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '22',
  },
  delayText: {color: Colors.textMuted, fontSize: 13, fontWeight: '500'},
  delayTextActive: {color: Colors.primaryLight},
  scenarioList: {gap: 10},
  scenarioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  scenarioEmoji: {fontSize: 22},
  scenarioTitle: {fontSize: 14, fontWeight: '600', color: Colors.text},
  scenarioDesc: {fontSize: 12, color: Colors.textMuted},
  howItWorks: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginTop: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  howTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  howItem: {fontSize: 13, color: Colors.textMuted},
  startBtn: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.xl,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: Spacing.lg,
    shadowColor: Colors.primary,
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: {width: 0, height: 4},
    elevation: 6,
  },
  startBtnText: {fontSize: 17, fontWeight: '700', color: Colors.white},
});
