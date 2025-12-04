import React, { useState } from 'react';
import { View, StyleSheet, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, Title, Text, Surface } from 'react-native-paper';
import { StorageService } from '../services/storage';
import { User, UserCategory } from '../types';
import { theme } from '../constants/theme';

const LoginScreen = ({ navigation }: any) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [category, setCategory] = useState<UserCategory>('Pribadi');

    const handleLogin = async () => {
        if (!name || !email) return;

        const user: User = {
            nama: name,
            email: email,
            kategori_pengguna: category,
            created_at: new Date().toISOString(),
        };

        await StorageService.saveUser(user);
        navigation.replace('Main');
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            <View style={styles.header}>
                <Image source={require('../../assets/icon.png')} style={styles.logo} />
                <Title style={styles.title}>Keuangan Pintar</Title>
                <Text style={styles.subtitle}>Kelola keuanganmu dengan mudah</Text>
            </View>

            <Surface style={styles.card}>
                <Text style={styles.label}>Nama Lengkap</Text>
                <TextInput
                    value={name}
                    onChangeText={setName}
                    style={styles.input}
                    mode="outlined"
                    outlineColor="#eee"
                    activeOutlineColor={theme.colors.primary}
                    placeholder="Masukkan nama anda"
                />

                <Text style={styles.label}>Email</Text>
                <TextInput
                    value={email}
                    onChangeText={setEmail}
                    style={styles.input}
                    mode="outlined"
                    outlineColor="#eee"
                    activeOutlineColor={theme.colors.primary}
                    placeholder="email@contoh.com"
                    autoCapitalize="none"
                    keyboardType="email-address"
                />

                <Button
                    mode="contained"
                    onPress={handleLogin}
                    style={styles.button}
                    contentStyle={{ height: 50 }}
                >
                    Masuk
                </Button>
            </Surface>

            <Text style={styles.footer}>
                Dengan masuk, anda menyetujui Syarat & Ketentuan kami.
            </Text>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        justifyContent: 'center',
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    logo: {
        width: 100,
        height: 100,
        marginBottom: 20,
        borderRadius: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: theme.colors.primary,
    },
    subtitle: {
        color: '#666',
        fontSize: 16,
    },
    card: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 12,
        elevation: 2,
    },
    label: {
        fontWeight: 'bold',
        marginBottom: 5,
        color: '#333',
    },
    input: {
        marginBottom: 15,
        backgroundColor: 'white',
    },
    button: {
        marginTop: 10,
        backgroundColor: theme.colors.primary,
        borderRadius: 8,
    },
    footer: {
        textAlign: 'center',
        marginTop: 20,
        color: '#999',
        fontSize: 12,
    },
});

export default LoginScreen;
