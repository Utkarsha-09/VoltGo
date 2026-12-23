
import {
  TabList,
  TabListProps,
  Tabs,
  TabSlot,
  TabTrigger,
  TabTriggerSlotProps,
} from 'expo-router/ui';

import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const GREEN = '#B8F34A';
const DARK = '#101812';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ flex: 1 }} />

      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/" asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>

          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton>Explore</TabButton>
          </TabTrigger>
          <TabTrigger name="scan" href="/scan" asChild>
  <TabButton>Scan</TabButton>
</TabTrigger>
<TabTrigger name="profile" href="/profile" asChild>
  <TabButton>Profile</TabButton>
</TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> &
  Pick<ComponentProps<typeof Pressable>, 'ref'>;

function TabButton({
  children,
  isFocused,
  ...props
}: TabButtonProps) {
  return (
    <Pressable
      {...props}
      style={[
        styles.tabButton,
        isFocused && styles.activeTab,
      ]}
    >
      <Text
        style={[
          styles.tabText,
          isFocused && styles.activeTabText,
        ]}
      >
        {children}
      </Text>
    </Pressable>
  );
}

function CustomTabList(props: TabListProps) {
  return (
    <View {...props} style={styles.navContainer}>
      <View style={styles.navBar}>
        <View style={styles.brand}>
          <Text style={styles.logo}>ϟ</Text>
          <Text style={styles.brandName}>VoltGo</Text>
        </View>

        <View style={styles.links}>
          {props.children}
        </View>

        <View style={styles.taglineContainer}>
          <Text style={styles.tagline}>
            CHARGE SMART. DRIVE FAR.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navContainer: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: DARK,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#29372C',
  },
  navBar: {
    width: '100%',
    maxWidth: 1100,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginRight: 'auto',
  },
  logo: {
    color: DARK,
    backgroundColor: GREEN,
    width: 34,
    height: 34,
    borderRadius: 10,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 26,
    fontWeight: '900',
  },
  brandName: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
  },
  links: {
    flexDirection: 'row',
    gap: 10,
  },
  tabButton: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  activeTab: {
    backgroundColor: '#30452E',
  },
  tabText: {
    color: '#A1ADA3',
    fontSize: 13,
    fontWeight: '600',
  },
  activeTabText: {
    color: GREEN,
  },
  taglineContainer: {
    marginLeft: 25,
  },
  tagline: {
    color: '#849087',
    fontSize: 9,
    letterSpacing: 1,
  },
});
