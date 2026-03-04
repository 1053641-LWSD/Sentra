// src/components/SafetyStatusBanner.tsx
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors, BorderRadius} from '../utils/theme';

interface Props {
  locationSharing: boolean;
}

export default function SafetyStatusBanner({locationSharing}: Props) {
  return (
    <View
      style={[
        styles.banner,
        locationSharing ? styles.bannerActive : styles.bannerIdle,
      ]}>
      <Text style={styles.dot}>{locationSharing ? '🟢' : '⚪'}</Text>
      <View>
        <Text style={styles.bannerTitle}>
          {locationSharing ? 'Location Sharing Active' : 'Safety Mode: Standby'}
        </Text>
        <Text style={styles.bannerSub}>
          {locationSharing
            ? 'Your trusted contacts can see your location'
            : 'Tap "Share Location" to start your commute'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.md,
    padding: 14,
    marginBottom: 16,
    gap: 10,
    borderWidth: 1,
  },
  bannerActive: {
    backgroundColor: 'rgba(16,185,129,0.1)',
    borderColor: Colors.success,
  },
  bannerIdle: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
  },
  dot: {fontSize: 18},
  bannerTitle: {fontSize: 14, fontWeight: '600', color: Colors.text},
  bannerSub: {fontSize: 12, color: Colors.textMuted, marginTop: 1},
});
