import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

const Placeholder = ({ title, icon }) => (
    <View style={styles.container}>
        <Text style={styles.text}>{title}</Text>
        <Text style={styles.subtext}>Coming Soon</Text>
    </View>
);

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center' },
    text: { color: COLORS.textPrimary, fontSize: 24, fontWeight: 'bold' },
    subtext: { color: COLORS.textSecondary, fontSize: 16, marginTop: 10 }
});

export const UsersScreen = () => <Placeholder title="User Management" />;
export const ProfileScreen = () => <Placeholder title="Profile Settings" />;
export const MyLoftScreen = () => <Placeholder title="My Loft" />;
export const CommunityScreen = () => <Placeholder title="Community Feed" />;
