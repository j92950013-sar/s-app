import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, PieChart, Repeat, HelpCircle } from 'lucide-react-native';
import type { MainTabsParamList } from '../types/navigation';
import { colors, typography } from '../theme';

// Import screens - Mapping "Trade" and "Support" to existing placeholders for now
import { DashboardScreen } from '../screens/dashboard/DashboardScreen';
import { PortfolioScreen } from '../screens/portfolio/PortfolioScreen';
import { PerformanceScreen } from '../screens/performance/PerformanceScreen'; // Using as Trade/Performance
import { DocumentsScreen } from '../screens/documents/DocumentsScreen'; // Using as Support placeholder

const Tab = createBottomTabNavigator<MainTabsParamList>();

export const MainTabs: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.actionBlue, // Deep Navy (#003766)
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          fontFamily: typography.body.fontFamily,
          marginTop: 2,
        },
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => <Home color={color} size={24} strokeWidth={2} />,
        }}
      />
      <Tab.Screen
        name="Portfolio"
        component={PortfolioScreen}
        options={{
          tabBarLabel: 'Portfolio',
          tabBarIcon: ({ color, size }) => <PieChart color={color} size={24} strokeWidth={2} />,
        }}
      />
      <Tab.Screen
        name="Performance" // Mapped to Trade
        component={PerformanceScreen}
        options={{
          tabBarLabel: 'Trade',
          tabBarIcon: ({ color, size }) => <Repeat color={color} size={24} strokeWidth={2} />,
        }}
      />
      <Tab.Screen
        name="Documents" // Mapped to Support
        component={DocumentsScreen}
        options={{
          tabBarLabel: 'Support', // Renamed from Docs to Support as per HDFC spec
          tabBarIcon: ({ color, size }) => <HelpCircle color={color} size={24} strokeWidth={2} />,
        }}
      />
    </Tab.Navigator>
  );
};
