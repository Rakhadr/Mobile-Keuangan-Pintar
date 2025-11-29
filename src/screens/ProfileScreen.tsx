import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Paragraph, Button, Avatar, Surface, List, Divider, Text } from 'react-native-paper';
import { StorageService } from '../services/storage';
import { User } from '../types';
import { theme } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

import { ExportService } from '../services/export';

const ProfileScreen = ({ navigation }: any) => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        const u = await StorageService.getUser();
        setUser(u);
    };

    const handleLogout = async () => {
        await StorageService.clearAll();
        navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
        });
    };

    const handleExport = async () => {
        if (!user) return;
        const transactions = await StorageService.getTransactions();
        await ExportService.generatePDF(user, transactions);
    };

    if (!user) return null;

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatarContainer}>
                    <Avatar.Text
                        size={80}
                        label={user.nama.substring(0, 2).toUpperCase()}
                        style={{ backgroundColor: 'white' }}
                        color={theme.colors.primary}
                    />
                </View>
                <Title style={styles.name}>{user.nama}</Title>
                <Paragraph style={styles.email}>{user.email}</Paragraph>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>{user.kategori_pengguna}</Text>
                </View>
            </View>

            <View style={styles.content}>
                <Surface style={styles.menuCard}>
                    <View style={styles.menuCardContent}>
                        <List.Item
                            title="Export Laporan Keuangan"
                            description="Unduh laporan dalam format PDF"
                            left={props => <List.Icon {...props} icon="file-document-outline" color={theme.colors.primary} />}
                            right={props => <List.Icon {...props} icon="chevron-right" />}
                            onPress={handleExport}
                        />
                        <Divider />
                        <List.Item
                            title="Pengaturan Akun"
                            description="Ubah profil dan kategori"
                            left={props => <List.Icon {...props} icon="account-cog-outline" color={theme.colors.primary} />}
                            right={props => <List.Icon {...props} icon="chevron-right" />}
                            onPress={() => navigation.navigate('Settings')}
                        />
                        <Divider />
                        <List.Item
                            title="Bantuan"
                            description="Pusat bantuan dan FAQ"
                            left={props => <List.Icon {...props} icon="help-circle-outline" color={theme.colors.primary} />}
                            right={props => <List.Icon {...props} icon="chevron-right" />}
                        />
                    </View>
                </Surface>

                <Button
                    mode="outlined"
                    onPress={handleLogout}
                    style={styles.logoutButton}
                    textColor={theme.colors.error}
                >
                    Keluar
                </Button>

                <Text style={styles.version}>Versi 1.0.0</Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        backgroundColor: theme.colors.primary,
        paddingVertical: 40,
        alignItems: 'center',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    avatarContainer: {
        padding: 3,
        backgroundColor: 'rgba(255,255,255,0.3)',
        borderRadius: 43,
        marginBottom: 10,
    },
    name: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    email: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
    },
    badge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        marginTop: 10,
    },
    badgeText: {
        color: 'white',
        fontSize: 12,
        fontWeight: '600',
    },
    content: {
        padding: 20,
    },
    menuCard: {
        backgroundColor: 'white',
        borderRadius: 12,
        elevation: 2,
        marginBottom: 20,
    },
    menuCardContent: {
        borderRadius: 12,
        overflow: 'hidden',
    },
    logoutButton: {
        borderColor: theme.colors.error,
        borderWidth: 1,
    },
    version: {
        textAlign: 'center',
        color: '#999',
        marginTop: 20,
        fontSize: 12,
    },
});

export default ProfileScreen;
