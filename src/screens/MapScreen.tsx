// src/screens/MapScreen.tsx
import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Colors, Spacing, BorderRadius} from '../utils/theme';

interface Report {
  id: string;
  type: string;
  location: string;
  time: string;
  count: number;
  emoji: string;
}

const MOCK_REPORTS: Report[] = [
  {
    id: '1',
    type: 'Poor Lighting',
    location: 'Main St & 5th Ave',
    time: '2 hrs ago',
    count: 8,
    emoji: '🔦',
  },
  {
    id: '2',
    type: 'Suspicious Activity',
    location: 'Central Park East entrance',
    time: '45 min ago',
    count: 3,
    emoji: '👁️',
  },
  {
    id: '3',
    type: 'Unsafe Area',
    location: 'Parking Garage B, Downtown',
    time: '1 hr ago',
    count: 12,
    emoji: '⚠️',
  },
  {
    id: '4',
    type: 'Harassment Reported',
    location: 'Westside Bus Stop 14',
    time: '3 hrs ago',
    count: 5,
    emoji: '🚨',
  },
];

const REPORT_TYPES = [
  {label: 'Poor Lighting', emoji: '🔦'},
  {label: 'Suspicious Activity', emoji: '👁️'},
  {label: 'Unsafe Pathway', emoji: '⚠️'},
  {label: 'Harassment', emoji: '🚨'},
  {label: 'Broken Infrastructure', emoji: '🚧'},
  {label: 'Other', emoji: '📝'},
];

export default function MapScreen() {
  const [activeTab, setActiveTab] = useState<'map' | 'reports'>('map');
  const [selectedType, setSelectedType] = useState('');

  const handleReport = () => {
    if (!selectedType) {
      Alert.alert('Select a Type', 'Please choose a report type first.');
      return;
    }
    Alert.alert(
      'Report Submitted',
      `Thanks for making the community safer! Your "${selectedType}" report has been anonymously logged.`,
      [{text: 'OK', onPress: () => setSelectedType('')}],
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Tab switcher */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'map' && styles.tabActive]}
          onPress={() => setActiveTab('map')}>
          <Text
            style={[
              styles.tabText,
              activeTab === 'map' && styles.tabTextActive,
            ]}>
            🗺️ Safety Map
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'reports' && styles.tabActive]}
          onPress={() => setActiveTab('reports')}>
          <Text
            style={[
              styles.tabText,
              activeTab === 'reports' && styles.tabTextActive,
            ]}>
            📋 Reports
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}>
        {activeTab === 'map' ? (
          <>
            {/* Map placeholder */}
            <View style={styles.mapPlaceholder}>
              <Text style={styles.mapEmoji}>🗺️</Text>
              <Text style={styles.mapTitle}>Community Safety Map</Text>
              <Text style={styles.mapSub}>
                Install react-native-maps to see live safety heatmap
              </Text>
              <View style={styles.mapLegend}>
                <View style={styles.legendItem}>
                  <View
                    style={[styles.legendDot, {backgroundColor: '#EF4444'}]}
                  />
                  <Text style={styles.legendText}>High risk</Text>
                </View>
                <View style={styles.legendItem}>
                  <View
                    style={[styles.legendDot, {backgroundColor: '#F59E0B'}]}
                  />
                  <Text style={styles.legendText}>Moderate</Text>
                </View>
                <View style={styles.legendItem}>
                  <View
                    style={[styles.legendDot, {backgroundColor: '#10B981'}]}
                  />
                  <Text style={styles.legendText}>Safe</Text>
                </View>
              </View>
            </View>

            {/* Report form */}
            <Text style={styles.sectionTitle}>📍 Report This Area</Text>
            <Text style={styles.sectionSub}>
              Reports are anonymous and location-based — not about individuals.
            </Text>

            <View style={styles.typeGrid}>
              {REPORT_TYPES.map(type => (
                <TouchableOpacity
                  key={type.label}
                  style={[
                    styles.typeChip,
                    selectedType === type.label && styles.typeChipActive,
                  ]}
                  onPress={() => setSelectedType(type.label)}>
                  <Text style={styles.typeEmoji}>{type.emoji}</Text>
                  <Text
                    style={[
                      styles.typeLabel,
                      selectedType === type.label && styles.typeLabelActive,
                    ]}>
                    {type.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.reportBtn} onPress={handleReport}>
              <Text style={styles.reportBtnText}>Submit Anonymous Report</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <Text style={styles.sectionTitle}>Recent Area Reports</Text>
            <Text style={styles.sectionSub}>
              Community-sourced safety reports in your area.
            </Text>
            {MOCK_REPORTS.map(report => (
              <View key={report.id} style={styles.reportCard}>
                <Text style={styles.reportEmoji}>{report.emoji}</Text>
                <View style={styles.reportContent}>
                  <Text style={styles.reportType}>{report.type}</Text>
                  <Text style={styles.reportLocation}>📍 {report.location}</Text>
                  <Text style={styles.reportMeta}>
                    🕐 {report.time} · {report.count} reports
                  </Text>
                </View>
              </View>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.background},
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    margin: Spacing.md,
    borderRadius: BorderRadius.md,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: BorderRadius.sm,
  },
  tabActive: {backgroundColor: Colors.primary},
  tabText: {fontSize: 14, color: Colors.textMuted, fontWeight: '500'},
  tabTextActive: {color: Colors.white, fontWeight: '700'},
  scroll: {paddingHorizontal: Spacing.md, paddingBottom: 30},
  mapPlaceholder: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.xl,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  mapEmoji: {fontSize: 48},
  mapTitle: {fontSize: 16, fontWeight: '700', color: Colors.text},
  mapSub: {fontSize: 12, color: Colors.textMuted, textAlign: 'center'},
  mapLegend: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  legendItem: {flexDirection: 'row', alignItems: 'center', gap: 4},
  legendDot: {width: 10, height: 10, borderRadius: 5},
  legendText: {fontSize: 12, color: Colors.textMuted},
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  sectionSub: {
    fontSize: 13,
    color: Colors.textMuted,
    marginBottom: Spacing.md,
    lineHeight: 18,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: Spacing.md,
  },
  typeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.full,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 4,
  },
  typeChipActive: {
    borderColor: Colors.warning,
    backgroundColor: Colors.warning + '22',
  },
  typeEmoji: {fontSize: 14},
  typeLabel: {fontSize: 12, color: Colors.textMuted},
  typeLabelActive: {color: Colors.warning, fontWeight: '600'},
  reportBtn: {
    backgroundColor: Colors.warning,
    borderRadius: BorderRadius.full,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  reportBtnText: {fontSize: 15, fontWeight: '700', color: Colors.black},
  reportCard: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
    alignItems: 'flex-start',
  },
  reportEmoji: {fontSize: 26},
  reportContent: {flex: 1, gap: 3},
  reportType: {fontSize: 14, fontWeight: '700', color: Colors.text},
  reportLocation: {fontSize: 12, color: Colors.textMuted},
  reportMeta: {fontSize: 11, color: Colors.textMuted},
});
