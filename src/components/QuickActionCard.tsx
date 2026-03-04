// src/components/QuickActionCard.tsx
import React from 'react';
import {TouchableOpacity, Text, StyleSheet, View} from 'react-native';
import {Colors, BorderRadius} from '../utils/theme';

interface Props {
  emoji: string;
  title: string;
  subtitle: string;
  color: string;
  onPress: () => void;
  active?: boolean;
}

export default function QuickActionCard({
  emoji,
  title,
  subtitle,
  color,
  onPress,
  active,
}: Props) {
  return (
    <TouchableOpacity
      style={[styles.card, active && {borderColor: color, borderWidth: 1.5}]}
      onPress={onPress}
      activeOpacity={0.8}>
      <View style={[styles.iconBg, {backgroundColor: color + '22'}]}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.subtitle, active && {color: color}]}>{subtitle}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  iconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  emoji: {fontSize: 22},
  title: {fontSize: 14, fontWeight: '600', color: Colors.text, marginBottom: 2},
  subtitle: {fontSize: 12, color: Colors.textMuted},
});
