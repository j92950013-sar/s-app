import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DiscoverScreen } from '../screens/DiscoverScreen';
import { ActivityScreen } from '../screens/ActivityScreen';
import { ConnectScreen } from '../screens/ConnectScreen';
import { PortfolioScreen } from '../screens/PortfolioScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { colors, typography } from '../theme';
import { Wallet, Search, Clock, Headset, Menu } from 'lucide-react-native';

const Tab = createBottomTabNavigator();

export const RootNavigator = () => {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={{
                    headerShown: false,
                    tabBarActiveTintColor: colors.brandHighlight,
                    tabBarInactiveTintColor: colors.textTertiary,
                    tabBarStyle: {
                        backgroundColor: colors.white,
                        borderTopColor: colors.border,
                        height: 60,
                        paddingBottom: 8,
                        paddingTop: 8,
                        elevation: 8,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: -2 },
                        shadowOpacity: 0.05,
                        shadowRadius: 4,
                    },
                    tabBarLabelStyle: {
                        fontFamily: typography.body.fontFamily,
                        fontSize: 10,
                        fontWeight: '600',
                        marginTop: 4,
                    },
                }}
            >
                <Tab.Screen
                    name="Vault"
                    component={PortfolioScreen}
                    options={{
                        tabBarIcon: ({ color }) => <Wallet size={24} color={color} strokeWidth={2} />
                    }}
                />
                <Tab.Screen
                    name="Discover"
                    component={DiscoverScreen}
                    options={{
                        tabBarIcon: ({ color }) => <Search size={24} color={color} strokeWidth={2} />
                    }}
                />
                <Tab.Screen
                    name="Activity"
                    component={ActivityScreen}
                    options={{
                        tabBarIcon: ({ color }) => <Clock size={24} color={color} strokeWidth={2} />
                    }}
                />
                <Tab.Screen
                    name="Connect"
                    component={ConnectScreen}
                    options={{
                        tabBarIcon: ({ color }) => <Headset size={24} color={color} strokeWidth={2} />
                    }}
                />
                <Tab.Screen
                    name="More"
                    component={ProfileScreen}
                    options={{
                        tabBarIcon: ({ color }) => <Menu size={24} color={color} strokeWidth={2} />
                    }}
                />
            </Tab.Navigator>
        </NavigationContainer>
    );
};
