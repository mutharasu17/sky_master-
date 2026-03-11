// src/navigation/AppNavigator.js
import React from 'react';
import { View, TouchableOpacity, Alert } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Trophy, Timer, Users, Settings, Map, CirclePlus, Home, Newspaper } from 'lucide-react-native';

import LoginScreen from '../screens/LoginScreen';
import JudgeScreen from '../screens/admin/JudgeScreen';
import HomeScreen from '../screens/user/HomeScreen';
import TournamentsScreen from '../screens/TournamentsScreen';
import DashboardScreen from '../screens/admin/DashboardScreen';
import {
    UsersScreen,
    ProfileScreen,
    MyLoftScreen,
    CommunityScreen
} from '../screens/Placeholders';
import { COLORS } from '../constants/colors';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Custom Middle FAB Button
const MiddleFabButton = ({ children, onPress }) => (
    <TouchableOpacity
        style={{
            top: -30,
            justifyContent: 'center',
            alignItems: 'center',
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: COLORS.primary,
            shadowColor: COLORS.primary,
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.3,
            shadowRadius: 10,
            elevation: 5,
        }}
        onPress={onPress}
    >
        {children}
    </TouchableOpacity>
);

const AdminTabs = () => (
    <Tab.Navigator
        screenOptions={{
            headerShown: false,
            tabBarStyle: {
                backgroundColor: COLORS.tabBar,
                borderTopColor: COLORS.surface,
                height: 90,
                paddingBottom: 30,
                paddingTop: 10,
            },
            tabBarActiveTintColor: COLORS.primary,
            tabBarInactiveTintColor: COLORS.textSecondary,
            tabBarLabelStyle: { fontSize: 12, marginTop: 5 },
        }}
    >
        <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ tabBarIcon: ({ color }) => <LayoutDashboard color={color} size={24} /> }} />
        <Tab.Screen name="Tournaments" component={TournamentsScreen} options={{ tabBarIcon: ({ color }) => <Trophy color={color} size={24} /> }} />
        <Tab.Screen name="Judge" component={JudgeScreen} options={{
            tabBarIcon: ({ color }) => <Timer color={color} size={28} />,
            tabBarLabel: "Judge Tool",
            tabBarActiveTintColor: '#FFD700' // Gold/Yellow for utility
        }} />
        <Tab.Screen name="Users" component={UsersScreen} options={{ tabBarIcon: ({ color }) => <Users color={color} size={24} /> }} />
        <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: ({ color }) => <Settings color={color} size={24} /> }} />
    </Tab.Navigator>
);

const UserTabs = () => (
    <Tab.Navigator
        screenOptions={{
            headerShown: false,
            tabBarStyle: {
                backgroundColor: COLORS.tabBar,
                borderTopColor: COLORS.surface,
                height: 90,
                paddingBottom: 30,
                paddingTop: 10,
            },
            tabBarActiveTintColor: COLORS.primary,
            tabBarInactiveTintColor: COLORS.textSecondary,
            tabBarLabelStyle: { fontSize: 12, marginTop: 5 },
        }}
    >
        <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: ({ color }) => <Map color={color} size={24} /> }} />
        <Tab.Screen name="Tournaments" component={TournamentsScreen} options={{ tabBarIcon: ({ color }) => <Trophy color={color} size={24} /> }} />

        <Tab.Screen
            name="Upload"
            component={View} // Dummy component
            options={{
                tabBarButton: (props) => (
                    <MiddleFabButton onPress={() => Alert.alert("Upload", "Open Report Lost Bird or Upload Photo Modal")}>
                        <CirclePlus color={COLORS.background} size={32} />
                    </MiddleFabButton>
                ),
                tabBarLabel: () => null
            }}
        />

        <Tab.Screen name="My Loft" component={MyLoftScreen} options={{ tabBarIcon: ({ color }) => <Home color={color} size={24} /> }} />
        <Tab.Screen name="Community" component={CommunityScreen} options={{ tabBarIcon: ({ color }) => <Newspaper color={color} size={24} /> }} />
    </Tab.Navigator>
);

const AppNavigator = () => {
    const { user } = useAuth();

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
                {user ? (
                    user.role === 'ADMIN' ? (
                        <Stack.Screen name="AdminStack" component={AdminTabs} />
                    ) : (
                        <Stack.Screen name="UserStack" component={UserTabs} />
                    )
                ) : (
                    <Stack.Screen name="Login" component={LoginScreen} />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
