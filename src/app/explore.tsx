
import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const GREEN = '#B8F34A';
const DARK = '#101812';

const stations = [
  {
    id: '1',
    name: 'GreenCharge Hub',
    location: 'Near City Centre, Aurangabad',
    distance: '1.2 km',
    power: '60 kW',
    price: '₹18/kWh',
    type: 'DC Fast',
    status: 'Available',
    connectors: 'CCS2',
  },
  {
    id: '2',
    name: 'EV Power Station',
    location: 'Station Road, Aurangabad',
    distance: '2.4 km',
    power: '30 kW',
    price: '₹16/kWh',
    type: 'DC Fast',
    status: 'Available',
    connectors: 'CCS2',
  },
  {
    id: '3',
    name: 'EcoCharge Point',
    location: 'CIDCO, Aurangabad',
    distance: '3.8 km',
    power: '7.4 kW',
    price: '₹12/kWh',
    type: 'AC',
    status: 'Occupied',
    connectors: 'Type 2',
  },
];

const filters = ['All', 'DC Fast', 'AC'];

export default function ExploreScreen() {
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filteredStations = useMemo(() => {
    return stations.filter((station) => {
      const matchesFilter =
        selectedFilter === 'All' ||
        station.type === selectedFilter;

      const matchesSearch =
        station.name.toLowerCase().includes(search.toLowerCase()) ||
        station.location.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [search, selectedFilter]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>DISCOVER & CHARGE</Text>
            <Text style={styles.heading}>Explore Stations</Text>
          </View>

          <View style={styles.locationIcon}>
            <Text style={styles.locationEmoji}>⌖</Text>
          </View>
        </View>

        <Text style={styles.subtitle}>
          Find the right charging station for your journey.
        </Text>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search stations or locations..."
            placeholderTextColor="#849087"
            style={styles.searchInput}
          />

          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')}>
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {/* LOCATION */}
        <View style={styles.locationRow}>
          <Text style={styles.locationLabel}>📍 Aurangabad, India</Text>
          <Text style={styles.radiusLabel}>Nearby stations</Text>
        </View>

        {/* MAP PREVIEW */}
        <View style={styles.mapCard}>
          <View style={styles.mapBackground}>
            <View style={styles.mapRoadOne} />
            <View style={styles.mapRoadTwo} />
            <View style={styles.mapRoadThree} />

            <View style={[styles.mapPin, styles.pinOne]}>
              <Text style={styles.pinText}>ϟ</Text>
            </View>

            <View style={[styles.mapPin, styles.pinTwo]}>
              <Text style={styles.pinText}>ϟ</Text>
            </View>

            <View style={[styles.mapPin, styles.pinThree]}>
              <Text style={styles.pinText}>ϟ</Text>
            </View>

            <View style={styles.mapCenter}>
              <Text style={styles.centerDot}>●</Text>
              <Text style={styles.centerLabel}>Your area</Text>
            </View>
          </View>

          <View style={styles.mapFooter}>
            <Text style={styles.mapTitle}>Station map preview</Text>
            <Text style={styles.mapNote}>
              Illustrative map · Live map coming soon
            </Text>
          </View>
        </View>

        {/* FILTERS */}
        <Text style={styles.sectionTitle}>Charger type</Text>

        <View style={styles.filterRow}>
          {filters.map((filter) => {
            const active = selectedFilter === filter;

            return (
              <Pressable
                key={filter}
                onPress={() => setSelectedFilter(filter)}
                style={[
                  styles.filterButton,
                  active && styles.activeFilter,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    active && styles.activeFilterText,
                  ]}
                >
                  {filter}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* RESULTS */}
        <View style={styles.resultsHeader}>
          <Text style={styles.sectionTitle}>Charging stations</Text>
          <Text style={styles.resultCount}>
            {filteredStations.length} found
          </Text>
        </View>

        {filteredStations.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No stations found</Text>
            <Text style={styles.emptyText}>
              Try another search or charger filter.
            </Text>
          </View>
        ) : (
          filteredStations.map((station) => (
            <View key={station.id} style={styles.stationCard}>
              <View style={styles.stationHeader}>
                <View style={styles.stationIcon}>
                  <Text style={styles.stationBolt}>ϟ</Text>
                </View>

                <View style={styles.stationInfo}>
                  <Text style={styles.stationName}>
                    {station.name}
                  </Text>

                  <Text style={styles.stationLocation}>
                    {station.location}
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusBadge,
                    station.status === 'Occupied' &&
                      styles.occupiedBadge,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      station.status === 'Occupied' &&
                        styles.occupiedText,
                    ]}
                  >
                    {station.status}
                  </Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.detailsRow}>
                <View>
                  <Text style={styles.detailLabel}>DISTANCE</Text>
                  <Text style={styles.detailValue}>
                    {station.distance}
                  </Text>
                </View>

                <View>
                  <Text style={styles.detailLabel}>POWER</Text>
                  <Text style={styles.detailValue}>
                    {station.power}
                  </Text>
                </View>

                <View>
                  <Text style={styles.detailLabel}>PRICE</Text>
                  <Text style={styles.detailValue}>
                    {station.price}
                  </Text>
                </View>
              </View>

              <View style={styles.stationFooter}>
                <Text style={styles.connectorText}>
                  {station.type} · {station.connectors}
                </Text>

                <Pressable
                  style={styles.detailsButton}
                  onPress={() => {}}
                >
                  <Text style={styles.detailsButtonText}>
                    View details →
                  </Text>
                </Pressable>
              </View>
            </View>
          ))
        )}

        <View style={styles.demoNotice}>
          <Text style={styles.demoNoticeText}>
            Demo station data. Live availability and pricing
            will be connected to the backend.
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
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 110,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eyebrow: {
    color: GREEN,
    fontSize: 10,
    letterSpacing: 1.5,
    fontWeight: '700',
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
    marginTop: 8,
  },
  subtitle: {
    color: '#A1ADA3',
    fontSize: 12,
    marginTop: 9,
  },
  locationIcon: {
    backgroundColor: '#26352A',
    width: 43,
    height: 43,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationEmoji: {
    color: GREEN,
    fontSize: 27,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#202B23',
    borderWidth: 1,
    borderColor: '#344337',
    borderRadius: 13,
    marginTop: 25,
    paddingHorizontal: 14,
    height: 52,
  },
  searchIcon: {
    color: GREEN,
    fontSize: 25,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 12,
    outlineStyle: 'none',
  } as any,
  clearText: {
    color: GREEN,
    fontSize: 11,
  },
  locationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22,
  },
  locationLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  radiusLabel: {
    color: '#849087',
    fontSize: 11,
  },
  mapCard: {
    marginTop: 15,
    backgroundColor: '#202B23',
    borderRadius: 17,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#344337',
  },
  mapBackground: {
    height: 175,
    backgroundColor: '#27382B',
    overflow: 'hidden',
    position: 'relative',
  },
  mapRoadOne: {
    position: 'absolute',
    width: '130%',
    height: 13,
    backgroundColor: '#526050',
    top: 80,
    left: -30,
    transform: [{ rotate: '-12deg' }],
  },
  mapRoadTwo: {
    position: 'absolute',
    width: 12,
    height: '150%',
    backgroundColor: '#526050',
    left: '60%',
    top: -30,
    transform: [{ rotate: '25deg' }],
  },
  mapRoadThree: {
    position: 'absolute',
    width: '110%',
    height: 7,
    backgroundColor: '#526050',
    top: 35,
    left: -10,
    transform: [{ rotate: '18deg' }],
  },
  mapPin: {
    position: 'absolute',
    backgroundColor: GREEN,
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinText: {
    color: DARK,
    fontSize: 21,
    fontWeight: '900',
  },
  pinOne: {
    left: '22%',
    top: 32,
  },
  pinTwo: {
    right: '20%',
    top: 42,
  },
  pinThree: {
    left: '57%',
    bottom: 16,
  },
  mapCenter: {
    position: 'absolute',
    left: '42%',
    top: 76,
    alignItems: 'center',
  },
  centerDot: {
    color: '#FFFFFF',
    fontSize: 19,
  },
  centerLabel: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
  mapFooter: {
    padding: 13,
  },
  mapTitle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  mapNote: {
    color: '#849087',
    fontSize: 10,
    marginTop: 4,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    marginTop: 25,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 14,
  },
  filterButton: {
    paddingHorizontal: 19,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#344337',
    backgroundColor: '#202B23',
  },
  activeFilter: {
    backgroundColor: GREEN,
    borderColor: GREEN,
  },
  filterText: {
    color: '#A1ADA3',
    fontSize: 11,
    fontWeight: '600',
  },
  activeFilterText: {
    color: DARK,
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  resultCount: {
    color: GREEN,
    fontSize: 11,
    marginTop: 25,
  },
  stationCard: {
    backgroundColor: '#202B23',
    borderRadius: 17,
    padding: 15,
    borderWidth: 1,
    borderColor: '#344337',
    marginBottom: 13,
  },
  stationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stationIcon: {
    width: 43,
    height: 43,
    backgroundColor: '#354936',
    borderRadius: 12,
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
    fontWeight: '700',
    fontSize: 12,
  },
  stationLocation: {
    color: '#849087',
    fontSize: 10,
    marginTop: 5,
  },
  statusBadge: {
    backgroundColor: '#30452E',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 7,
  },
  statusText: {
    color: GREEN,
    fontSize: 9,
    fontWeight: '700',
  },
  occupiedBadge: {
    backgroundColor: '#49352C',
  },
  occupiedText: {
    color: '#F5B477',
  },
  divider: {
    height: 1,
    backgroundColor: '#344337',
    marginVertical: 15,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailLabel: {
    color: '#849087',
    fontSize: 9,
    letterSpacing: 1,
  },
  detailValue: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 6,
  },
  stationFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  connectorText: {
    color: '#A1ADA3',
    fontSize: 10,
  },
  detailsButton: {
    backgroundColor: GREEN,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 9,
  },
  detailsButtonText: {
    color: DARK,
    fontSize: 10,
    fontWeight: '800',
  },
  emptyCard: {
    backgroundColor: '#202B23',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  emptyText: {
    color: '#849087',
    fontSize: 11,
    marginTop: 8,
  },
  demoNotice: {
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#202B23',
    marginTop: 12,
  },
  demoNoticeText: {
    color: '#849087',
    fontSize: 10,
    lineHeight: 16,
    textAlign: 'center',
  },
});
