
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const GREEN = '#B8F34A';
const DARK = '#101812';
const MUTED = '#849087';

const stations = [
  {
    name: 'GreenCharge Hub',
    location: 'Near City Centre',
    distance: '1.2 km',
    power: '60 kW',
    price: '₹18/kWh',
    status: 'Available',
  },
  {
    name: 'EV Power Station',
    location: 'Station Road',
    distance: '2.4 km',
    power: '30 kW',
    price: '₹16/kWh',
    status: 'Available',
  },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={DARK} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.brand}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>ϟ</Text>
            </View>

            <View>
              <Text style={styles.brandName}>VoltGo</Text>
              <Text style={styles.tagline}>CHARGE SMART. DRIVE FAR.</Text>
            </View>
          </View>

          <Pressable style={styles.profileButton}>
            <Text style={styles.profileText}>U</Text>
          </Pressable>
        </View>

        {/* LOCATION */}
        <View style={styles.locationSection}>
          <Text style={styles.smallLabel}>YOUR LOCATION</Text>
          <Pressable style={styles.locationRow}>
            <Text style={styles.locationText}>📍 Aurangabad, India</Text>
            <Text style={styles.changeText}>Change</Text>
          </Pressable>
        </View>

        {/* HERO */}
        <View style={styles.hero}>
          <View style={styles.heroContent}>
            <Text style={styles.heroEyebrow}>POWER YOUR JOURNEY</Text>

            <Text style={styles.heroTitle}>
              Find your next{'\n'}
              <Text style={styles.greenText}>charge.</Text>
            </Text>

            <Text style={styles.heroDescription}>
              Discover EV charging stations around you
              and get back on the road.
            </Text>

            <Pressable style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>
                Find Chargers  →
              </Text>
            </Pressable>
          </View>

          <View style={styles.boltCircle}>
            <Text style={styles.heroBolt}>ϟ</Text>
          </View>
        </View>

        {/* QUICK ACTIONS */}
        <Text style={styles.sectionTitle}>Quick actions</Text>

        <View style={styles.actions}>
          <Pressable style={styles.actionCard}>
            <Text style={styles.actionIcon}>⌕</Text>
            <Text style={styles.actionTitle}>Find charger</Text>
            <Text style={styles.actionSubtitle}>Explore nearby</Text>
          </Pressable>

          <Pressable style={styles.actionCard}>
            <Text style={styles.actionIcon}>▦</Text>
            <Text style={styles.actionTitle}>Scan QR</Text>
            <Text style={styles.actionSubtitle}>Connect charger</Text>
          </Pressable>
        </View>

        {/* NEARBY STATIONS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby stations</Text>
          <Pressable>
            <Text style={styles.seeAll}>See all →</Text>
          </Pressable>
        </View>

        {stations.map((station, index) => (
          <View style={styles.stationCard} key={index}>
            <View style={styles.stationTop}>
              <View style={styles.stationIcon}>
                <Text style={styles.stationBolt}>ϟ</Text>
              </View>

              <View style={styles.stationInfo}>
                <Text style={styles.stationName}>{station.name}</Text>
                <Text style={styles.stationLocation}>
                  {station.location} · {station.distance}
                </Text>
              </View>

              <View style={styles.availableBadge}>
                <Text style={styles.availableText}>
                  {station.status}
                </Text>
              </View>
            </View>

            <View style={styles.stationDivider} />

            <View style={styles.stationBottom}>
              <View>
                <Text style={styles.detailLabel}>POWER</Text>
                <Text style={styles.detailValue}>{station.power}</Text>
              </View>

              <View>
                <Text style={styles.detailLabel}>PRICE</Text>
                <Text style={styles.detailValue}>{station.price}</Text>
              </View>

              <Pressable style={styles.navigateButton}>
                <Text style={styles.navigateText}>Details →</Text>
              </Pressable>
            </View>
          </View>
        ))}

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            VoltGo · Your journey, powered.
          </Text>
        </View>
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
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 35,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  logo: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: GREEN,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 30,
    color: DARK,
    fontWeight: '900',
  },
  brandName: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },
  tagline: {
    color: MUTED,
    fontSize: 9,
    letterSpacing: 1.2,
    marginTop: 3,
  },
  profileButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#27342B',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#3D4B40',
  },
  profileText: {
    color: GREEN,
    fontSize: 18,
    fontWeight: '700',
  },
  locationSection: {
    marginTop: 30,
    marginBottom: 22,
  },
  smallLabel: {
    color: MUTED,
    fontSize: 10,
    letterSpacing: 1.5,
  },
  locationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 9,
  },
  locationText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  changeText: {
    color: GREEN,
    fontSize: 12,
  },
  hero: {
    backgroundColor: '#202D23',
    borderRadius: 25,
    padding: 22,
    minHeight: 270,
    overflow: 'hidden',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroContent: {
    flex: 1,
    zIndex: 1,
  },
  heroEyebrow: {
    color: GREEN,
    fontSize: 10,
    letterSpacing: 1.5,
    fontWeight: '700',
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 35,
    lineHeight: 42,
    fontWeight: '800',
    marginTop: 17,
  },
  greenText: {
    color: GREEN,
  },
  heroDescription: {
    color: '#B2BDB3',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 12,
    maxWidth: 230,
  },
  primaryButton: {
    backgroundColor: GREEN,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignSelf: 'flex-start',
    marginTop: 19,
  },
  primaryButtonText: {
    color: DARK,
    fontWeight: '800',
    fontSize: 13,
  },
  boltCircle: {
    position: 'absolute',
    right: -30,
    top: 65,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#344C35',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.8,
  },
  heroBolt: {
    color: GREEN,
    fontSize: 100,
    fontWeight: '900',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '700',
    marginTop: 29,
    marginBottom: 15,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#202B23',
    borderRadius: 17,
    padding: 17,
    borderWidth: 1,
    borderColor: '#344337',
  },
  actionIcon: {
    color: GREEN,
    fontSize: 28,
    marginBottom: 13,
  },
  actionTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  actionSubtitle: {
    color: MUTED,
    fontSize: 10,
    marginTop: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  seeAll: {
    color: GREEN,
    fontSize: 12,
  },
  stationCard: {
    backgroundColor: '#202B23',
    padding: 16,
    borderRadius: 17,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#344337',
  },
  stationTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stationIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: '#354936',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stationBolt: {
    color: GREEN,
    fontSize: 27,
  },
  stationInfo: {
    flex: 1,
    marginLeft: 11,
  },
  stationName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  stationLocation: {
    color: MUTED,
    fontSize: 10,
    marginTop: 5,
  },
  availableBadge: {
    backgroundColor: '#30452E',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
  },
  availableText: {
    color: GREEN,
    fontSize: 9,
    fontWeight: '700',
  },
  stationDivider: {
    height: 1,
    backgroundColor: '#344337',
    marginVertical: 15,
  },
  stationBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    color: MUTED,
    fontSize: 9,
    letterSpacing: 1,
  },
  detailValue: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 5,
  },
  navigateButton: {
    backgroundColor: GREEN,
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 9,
  },
  navigateText: {
    color: DARK,
    fontSize: 10,
    fontWeight: '800',
  },
  footer: {
    alignItems: 'center',
    marginTop: 25,
  },
  footerText: {
    color: MUTED,
    fontSize: 10,
  },
});
