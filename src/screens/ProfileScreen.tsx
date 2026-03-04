// src/screens/ProfileScreen.tsx
import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  TextInput,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Colors, Spacing, BorderRadius} from '../utils/theme';
import {useApp} from '../context/AppContext';

export default function ProfileScreen() {
  const {user, trustedContacts, addContact, removeContact, locationSharing, toggleLocationSharing} = useApp();
  const [notifications, setNotifications] = useState(true);
  const [backgroundLocation, setBackgroundLocation] = useState(false);
  const [showAddContact, setShowAddContact] = useState(false);
  const [newContactName, setNewContactName] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');

  const handleAddContact = () => {
    if (!newContactName.trim() || !newContactPhone.trim()) {
      Alert.alert('Missing Info', 'Please enter a name and phone number.');
      return;
    }
    addContact({
      id: Date.now().toString(),
      name: newContactName.trim(),
      phone: newContactPhone.trim(),
      relationship: 'Contact',
    });
    setNewContactName('');
    setNewContactPhone('');
    setShowAddContact(false);
  };

  const handleRemoveContact = (id: string, name: string) => {
    Alert.alert(
      'Remove Contact',
      `Remove ${name} from trusted contacts?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Remove', style: 'destructive', onPress: () => removeContact(id)},
      ],
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}>
        {/* Profile header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0) || 'U'}
            </Text>
          </View>
          <Text style={styles.userName}>{user?.name || 'User'}</Text>
          <Text style={styles.userPhone}>{user?.phone || ''}</Text>
        </View>

        {/* Trusted Contacts */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>👥 Trusted Contacts</Text>
            <TouchableOpacity onPress={() => setShowAddContact(!showAddContact)}>
              <Text style={styles.addLink}>+ Add</Text>
            </TouchableOpacity>
          </View>

          {showAddContact && (
            <View style={styles.addContactForm}>
              <TextInput
                style={styles.input}
                placeholder="Name"
                placeholderTextColor={Colors.textMuted}
                value={newContactName}
                onChangeText={setNewContactName}
              />
              <TextInput
                style={styles.input}
                placeholder="Phone number"
                placeholderTextColor={Colors.textMuted}
                value={newContactPhone}
                onChangeText={setNewContactPhone}
                keyboardType="phone-pad"
              />
              <TouchableOpacity style={styles.saveBtn} onPress={handleAddContact}>
                <Text style={styles.saveBtnText}>Save Contact</Text>
              </TouchableOpacity>
            </View>
          )}

          {trustedContacts.map(contact => (
            <View key={contact.id} style={styles.contactRow}>
              <View style={styles.contactAvatar}>
                <Text style={styles.contactAvatarText}>
                  {contact.name.charAt(0)}
                </Text>
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactPhone}>{contact.phone}</Text>
              </View>
              <TouchableOpacity
                onPress={() => handleRemoveContact(contact.id, contact.name)}>
                <Text style={styles.removeBtn}>✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚙️ Settings</Text>

          <SettingRow
            label="Live Location Sharing"
            sub="Share location during commutes"
            value={locationSharing}
            onToggle={toggleLocationSharing}
          />
          <SettingRow
            label="Push Notifications"
            sub="Area alerts and safety updates"
            value={notifications}
            onToggle={setNotifications}
          />
          <SettingRow
            label="Background Location"
            sub="Required for route monitoring"
            value={backgroundLocation}
            onToggle={setBackgroundLocation}
          />
        </View>

        {/* SOS PIN */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔐 Emergency PIN</Text>
          <Text style={styles.pinSub}>
            Secret PIN to cancel a false SOS without alerting contacts
          </Text>
          <TouchableOpacity style={styles.pinBtn}>
            <Text style={styles.pinBtnText}>Change PIN ••••</Text>
          </TouchableOpacity>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ℹ️ About Sentra</Text>
          <Text style={styles.aboutText}>
            Sentra is a preventative safety platform designed to support
            women navigating public spaces. Your data is never sold and reports
            are always anonymous.
          </Text>
          <Text style={styles.versionText}>Version 1.0.0 · Made with 💜</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SettingRow({
  label,
  sub,
  value,
  onToggle,
}: {
  label: string;
  sub: string;
  value: boolean;
  onToggle: (v: boolean) => void;
}) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.settingInfo}>
        <Text style={styles.settingLabel}>{label}</Text>
        <Text style={styles.settingSub}>{sub}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{false: Colors.border, true: Colors.primary}}
        thumbColor={value ? Colors.primaryLight : Colors.textMuted}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.background},
  scroll: {padding: Spacing.md, paddingBottom: 40},
  profileHeader: {alignItems: 'center', marginBottom: Spacing.lg, gap: 8},
  avatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    borderWidth: 3,
    borderColor: Colors.primaryLight,
  },
  avatarText: {fontSize: 36, fontWeight: '700', color: Colors.white},
  userName: {fontSize: 22, fontWeight: '700', color: Colors.text},
  userPhone: {fontSize: 14, color: Colors.textMuted},
  section: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {fontSize: 16, fontWeight: '700', color: Colors.text},
  addLink: {fontSize: 14, color: Colors.primaryLight, fontWeight: '600'},
  addContactForm: {gap: 8},
  input: {
    backgroundColor: Colors.surfaceLight,
    borderRadius: BorderRadius.sm,
    padding: 10,
    color: Colors.text,
    fontSize: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  saveBtn: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.sm,
    paddingVertical: 10,
    alignItems: 'center',
  },
  saveBtnText: {color: Colors.white, fontWeight: '600'},
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  contactAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.primary + '44',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactAvatarText: {color: Colors.primaryLight, fontWeight: '700'},
  contactInfo: {flex: 1},
  contactName: {fontSize: 14, fontWeight: '600', color: Colors.text},
  contactPhone: {fontSize: 12, color: Colors.textMuted},
  removeBtn: {fontSize: 18, color: Colors.textMuted, paddingHorizontal: 4},
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingInfo: {flex: 1, gap: 2},
  settingLabel: {fontSize: 14, fontWeight: '600', color: Colors.text},
  settingSub: {fontSize: 12, color: Colors.textMuted},
  pinSub: {fontSize: 13, color: Colors.textMuted},
  pinBtn: {
    backgroundColor: Colors.surfaceLight,
    borderRadius: BorderRadius.sm,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pinBtnText: {color: Colors.textLight, fontSize: 14},
  aboutText: {fontSize: 13, color: Colors.textMuted, lineHeight: 20},
  versionText: {fontSize: 12, color: Colors.textMuted, textAlign: 'center'},
});
