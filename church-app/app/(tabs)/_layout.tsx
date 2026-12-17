import { Tabs } from 'expo-router';

import { Icon } from '@/components/Icon';
import { font } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

export default function TabLayout() {
  const { c } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.tint,
        tabBarInactiveTintColor: c.muted,
        tabBarLabelStyle: { fontFamily: font.medium, fontSize: 11 },
        tabBarStyle: { backgroundColor: c.bg, borderTopColor: c.line },
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', tabBarIcon: ({ color }) => <Icon ios="house" android="home" color={color} size={24} /> }}
      />
      <Tabs.Screen
        name="sermons"
        options={{ title: 'Sermons', tabBarIcon: ({ color }) => <Icon ios="play.rectangle" android="smart_display" color={color} size={24} /> }}
      />
      <Tabs.Screen
        name="youth"
        options={{ title: 'Youth', tabBarIcon: ({ color }) => <Icon ios="person.3" android="groups" color={color} size={24} /> }}
      />
      <Tabs.Screen
        name="calendar"
        options={{ title: 'Calendar', tabBarIcon: ({ color }) => <Icon ios="calendar" android="calendar_month" color={color} size={24} /> }}
      />
      <Tabs.Screen
        name="give"
        options={{ title: 'Give', tabBarIcon: ({ color }) => <Icon ios="heart" android="volunteer_activism" color={color} size={24} /> }}
      />
    </Tabs>
  );
}
