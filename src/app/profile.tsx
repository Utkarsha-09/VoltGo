
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const GREEN = '#B8F34A';
const DARK = '#101812';

const menuItems = [
  { icon: '🚗', title: 'My Vehicle', subtitle: 'Manage your EV details' },
  { icon: '⚡', title: 'Charging History', subtitle: 'View previous charging sessions' },
  { icon: '♡', title: 'Saved Stations', subtitle: 'Your favourite charging stations' },
  { icon: '💳', title: 'Payment Methods', subtitle: 'Manage payment options' },
  { icon: '⚙', title: 'Settings', subtitle: 'App preferences and security' },
  { icon: 'ⓘ', title: 'Help & Support', subtitle: 'Get assistance' },
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.eyebrow}>YOUR ACCOUNT</Text>
        <Text style={styles.heading}>My Profile</Text>

        {/* PROFILE CARD */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>U</Text>
          </View>

          <Text style={styles.name}>VoltGo User</Text>
          <Text style={styles.email}>user@example.com</Text>

          <View style={styles.memberBadge}>
            <Text style={styles.memberText}>VOLTGO MEMBER</Text>
          </View>

          <Pressable style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </Pressable>
        </View>

        {/* STATISTICS */}
        <Text style={styles.sectionTitle}>Your activity</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>⚡</Text>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Sessions</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🔋</Text>
            <Text style={styles.statNumber}>86 kWh</Text>
            <Text style={styles.statLabel}>Energy charged</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📍</Text>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Stations</Text>
          </View>
        </View>

        {/* MENU */}
        <Text style={styles.sectionTitle}>Account settings</Text>

        {menuItems.map((item) => (
          <Pressable
            key={item.title}
            style={styles.menuCard}
            onPress={() => {}}
          >
            <View style={styles.menuIcon}>
              <Text style={styles.menuIconText}>{item.icon}</Text>
            </View>

            <View style={styles.menuInfo}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </Pressable>
        ))}

        {/* LOGOUT */}
        <Pressable style={styles.logoutButton}>
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>

        <Text style={styles.footer}>
          VoltGo · Charge Smart. Drive Far.
        </Text>
        <Text style={styles.version}>Version 1.0.0 · Demo</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DARK,
  },
  content: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 110,
  },
  eyebrow: {
    color: GREEN,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '800',
    marginTop: 8,
  },
  profileCard: {
    backgroundColor: '#202B23',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#344337',
    alignItems: 'center',
    padding: 23,
    marginTop: 23,
  },
  avatar: {
    width: 75,
    height: 75,
    borderRadius: 38,
    backgroundColor: '#354936',
    borderWidth: 2,
    borderColor: GREEN,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: GREEN,
    fontSize: 32,
    fontWeight: '800',
  },
  name: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '800',
    marginTop: 13,
  },
  email: {
    color: '#849087',
    fontSize: 12,
    marginTop: 5,
  },
  memberBadge: {
    backgroundColor: '#354936',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 8,
    marginTop: 13,
  },
  memberText: {
    color: GREEN,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  editButton: {
    borderWidth: 1,
    borderColor: GREEN,
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginTop: 17,
  },
  editButtonText: {
    color: GREEN,
    fontSize: 12,
    fontWeight: '700',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    marginTop: 27,
    marginBottom: 14,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 9,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#202B23',
    borderRadius: 13,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#344337',
  },
  statIcon: {
    fontSize: 19,
  },
  statNumber: {
    color: GREEN,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 8,
  },
  statLabel: {
    color: '#849087',
    fontSize: 9,
    marginTop: 5,
    textAlign: 'center',
  },
  menuCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#202B23',
    borderRadius: 13,
    padding: 13,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#344337',
  },
  menuIcon: {
    width: 39,
    height: 39,
    backgroundColor: '#354936',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIconText: {
    fontSize: 19,
  },
  menuInfo: {
    flex: 1,
    marginLeft: 12,
  },
  menuTitle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  menuSubtitle: {
    color: '#849087',
    fontSize: 10,
    marginTop: 4,
  },
  arrow: {
    color: GREEN,
    fontSize: 25,
  },
  logoutButton: {
    borderWidth: 1,
    borderColor: '#75433B',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginTop: 18,
  },
  logoutText: {
    color: '#F28A78',
    fontSize: 13,
    fontWeight: '700',
  },
  footer: {
    color: '#849087',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 25,
  },
  version: {
    color: '#647166',
    fontSize: 9,
    textAlign: 'center',
    marginTop: 6,
  },
});
