
import { Tabs } from 'expo-router';

const GREEN = '#B8F34A';
const DARK = '#101812';

export default function AppTabs() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: GREEN,
        tabBarInactiveTintColor: '#849087',
        tabBarStyle: {
          backgroundColor: DARK,
          borderTopColor: '#29372C',
          height: 65,
          paddingTop: 8,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
        }}
      />
      <Tabs.Screen
  name="scan"
  options={{
    title: 'Scan',
  }}
/>
<Tabs.Screen
  name="profile"
  options={{
    title: 'Profile',
  }}
/>
    </Tabs>
  );
}
