import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import type { MainDrawerParamList } from '../types/navigation';
import { MainTabs } from './MainTabs';

// Placeholder screens for drawer items
import { ProfileScreen } from '../screens/profile/ProfileScreen';

const Drawer = createDrawerNavigator<MainDrawerParamList>();

export const MainDrawer: React.FC = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
      }}
    >
      <Drawer.Screen
        name="MainTabs"
        component={MainTabs}
        options={{ title: 'Home' }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
      <Drawer.Screen
        name="BankDetails"
        component={ProfileScreen}
        options={{ title: 'Bank Details' }}
      />
      <Drawer.Screen
        name="Settings"
        component={ProfileScreen}
        options={{ title: 'Settings' }}
      />
      <Drawer.Screen
        name="Help"
        component={ProfileScreen}
        options={{ title: 'Help & Support' }}
      />
    </Drawer.Navigator>
  );
};
