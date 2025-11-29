import React, { useEffect, useState } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { StorageService } from '../services/storage';

import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import AddTransactionScreen from '../screens/AddTransactionScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import AllTransactionsScreen from '../screens/AllTransactionsScreen';
import HelpScreen from '../screens/HelpScreen';
import { theme } from '../constants/theme';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainTab = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: any;

                    if (route.name === 'Dashboard') {
                        iconName = focused ? 'pie-chart' : 'pie-chart-outline';
                    } else if (route.name === 'AddTransaction') {
                        iconName = focused ? 'add-circle' : 'add-circle-outline';
                    } else if (route.name === 'Profile') {
                        iconName = focused ? 'person' : 'person-outline';
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: 'gray',
                headerShown: false,
            })}
        >
            <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Ringkasan' }} />
            <Tab.Screen name="AddTransaction" component={AddTransactionScreen} options={{ title: 'Input' }} />
            <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profil' }} />
        </Tab.Navigator>
    );
};

const AppNavigator = () => {
    const [initialRoute, setInitialRoute] = useState<string | null>(null);

    useEffect(() => {
        checkUser();
    }, []);

    const checkUser = async () => {
        const user = await StorageService.getUser();

        // Initialize AI Service with stored API key
        try {
            const { AIService } = require('../services/ai');
            const AsyncStorage = require('@react-native-async-storage/async-storage').default;
            const Constants = require('expo-constants').default;

            const apiKey = await AsyncStorage.getItem('openai_api_key');
            const ocrUrl = await AsyncStorage.getItem('ocr_backend_url');

            if (apiKey) {
                AIService.initialize(apiKey);
            }

            // Use stored URL or default from app.json
            const backendUrl = ocrUrl || Constants.expoConfig?.extra?.ocrBackendUrl;
            if (backendUrl) {
                AIService.setOCRBackend(backendUrl);
                console.log('OCR Backend initialized:', backendUrl);
            }
        } catch (error) {
            console.error('Error initializing AI Service:', error);
        }

        setInitialRoute(user ? 'Main' : 'Login');
    };

    if (!initialRoute) return null; // Or a loading spinner

    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName={initialRoute} screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Main" component={MainTab} />
                <Stack.Screen name="Settings" component={SettingsScreen} />
                <Stack.Screen name="AllTransactions" component={AllTransactionsScreen} />
                <Stack.Screen name="Help" component={HelpScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
