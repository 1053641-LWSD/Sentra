// src/screens/HomeScreen.tsx
import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Animated,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {Colors, Spacing, BorderRadius, Typography} from '../utils/theme';
import {useApp} from '../context/AppContext';
import {useSafeCall} from '../context/SafeCallContext';
import QuickActionCard from '../components/QuickActionCard';
import SafetyStatusBanner from '../components/SafetyStatusBanner';

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const {user, locationSharing, toggleLocationSharing} = useApp();
  const {startCall} = useSafeCall();
  const [sosPressed, setSosPressed] = useState(false);

  const handleSafeCall = () => {
    startCall();
    navigation.navigate('ActiveCall');
  };

  const handleSOS = () => {
    navigation.navigate('SOS');
  };

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting()},</Text>
            <Text style={styles.userName}>{user?.name || 'there'} 👋</Text>
          </View>
          <TouchableOpacity style={styles.shieldBadge}>
            <Text style={styles.shieldEmoji}>🌙</Text>
          </TouchableOpacity>
        </View>

        {/* Safety Status */}
        <SafetyStatusBanner locationSharing={locationSharing} />

        {/* SOS Button */}
        <TouchableOpacity
          style={styles.sosButton}
          onPress={handleSOS}
          activeOpacity={0.85}>
          <View style={styles.sosInner}>
            <Text style={styles.sosEmoji}>🆘</Text>
            <Text style={styles.sosLabel}>EMERGENCY SOS</Text>
            <Text style={styles.sosSubLabel}>Hold for silent alert</Text>
          </View>
        </TouchableOpacity>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <QuickActionCard
            emoji="📞"
            title="AI SafeCall"
            subtitle="Fake a phone call"
            color="#7C3AED"
            onPress={handleSafeCall}
          />
          <QuickActionCard
            emoji="📍"
            title="Share Location"
            subtitle={locationSharing ? 'Active now' : 'Start sharing'}
            color={locationSharing ? Colors.success : '#0891B2'}
            onPress={toggleLocationSharing}
            active={locationSharing}
          />
          <QuickActionCard
            emoji="⚠️"
            title="Report Area"
            subtitle="Flag unsafe zone"
            color="#D97706"
            onPress={() => navigation.navigate('Map')}
          />
          <QuickActionCard
            emoji="💬"
            title="Community"
            subtitle="Safety tips & talk"
            color="#059669"
            onPress={() => navigation.navigate('Community')}
          />
        </View>

        {/* Safety Tips */}
        <Text style={styles.sectionTitle}>Today's Safety Tip</Text>
        <View style={styles.tipCard}>
          <Text style={styles.tipEmoji}>💡</Text>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Walking at Night</Text>
            <Text style={styles.tipBody}>
              Stay in well-lit areas and walk confidently. Keep your phone
              accessible but avoid staring at it — stay aware of your
              surroundings.
            </Text>
          </View>
        </View>

        {/* Trusted Contacts Preview */}
        <View style={styles.contactsPreview}>
          <Text style={styles.sectionTitle}>Trusted Contacts</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <Text style={styles.seeAll}>Manage →</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.contactsRow}>
          {['Mom 👩', 'Jessica 👧', '+ Add'].map((name, i) => (
            <TouchableOpacity key={i} style={styles.contactPill}>
              <Text style={styles.contactPillText}>{name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.background},
  scroll: {padding: Spacing.md, paddingBottom: 30},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  greeting: {fontSize: 14, color: Colors.textMuted, fontWeight: '400'},
  userName: {fontSize: 26, color: Colors.text, fontWeight: '700'},
  shieldBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldEmoji: {fontSize: 22},
  sosButton: {
    backgroundColor: Colors.dangerDark,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.lg,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: Colors.danger,
    shadowColor: Colors.danger,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: {width: 0, height: 4},
    elevation: 8,
  },
  sosInner: {
    paddingVertical: Spacing.lg,
    alignItems: 'center',
  },
  sosEmoji: {fontSize: 32, marginBottom: 4},
  sosLabel: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: 2,
  },
  sosSubLabel: {fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2},
  sectionTitle: {
    ...Typography.h3,
    marginBottom: Spacing.sm,
    marginTop: Spacing.sm,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.sm,
  },
  tipEmoji: {fontSize: 28},
  tipContent: {flex: 1},
  tipTitle: {fontSize: 14, fontWeight: '600', color: Colors.text, marginBottom: 4},
  tipBody: {fontSize: 13, color: Colors.textMuted, lineHeight: 18},
  contactsPreview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seeAll: {color: Colors.primaryLight, fontSize: 14},
  contactsRow: {flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.sm},
  contactPill: {
    backgroundColor: Colors.surfaceLight,
    borderRadius: BorderRadius.full,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  contactPillText: {color: Colors.text, fontSize: 13, fontWeight: '500'},
});
