import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Title, Text, Surface } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { theme } from '../constants/theme';
import { AIService } from '../services/ai';

const SettingsScreen = ({ navigation }: any) => {
    const [apiKey, setApiKey] = useState('');
    const [ocrBackendUrl, setOcrBackendUrl] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        try {
            const key = await AsyncStorage.getItem('openai_api_key');
            const url = await AsyncStorage.getItem('ocr_backend_url');

            if (key) {
                setApiKey(key);
                AIService.initialize(key);
            }

            // Use stored URL or default from app.json
            const defaultUrl = Constants.expoConfig?.extra?.ocrBackendUrl || '';
            const effectiveUrl = url || defaultUrl;

            setOcrBackendUrl(effectiveUrl);

            // Ensure service is initialized with the effective URL
            if (effectiveUrl) {
                AIService.setOCRBackend(effectiveUrl);
            }
        } catch (error) {
            console.error('Error loading settings:', error);
        }
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            if (apiKey.trim()) {
                await AsyncStorage.setItem('openai_api_key', apiKey);
                AIService.initialize(apiKey);
            } else {
                // If API key is cleared, remove it from storage and AIService
                await AsyncStorage.removeItem('openai_api_key');
                AIService.initialize(''); // Clear API key in service
            }

            if (ocrBackendUrl.trim()) {
                let urlToSave = ocrBackendUrl.trim();
                // Remove trailing slash
                if (urlToSave.endsWith('/')) {
                    urlToSave = urlToSave.slice(0, -1);
                }
                // Remove /ocr suffix if user accidentally added it
                if (urlToSave.toLowerCase().endsWith('/ocr')) {
                    urlToSave = urlToSave.slice(0, -4);
                }

                await AsyncStorage.setItem('ocr_backend_url', urlToSave);
                AIService.setOCRBackend(urlToSave);

                // Update state to reflect sanitized URL
                setOcrBackendUrl(urlToSave);
            } else {
                // If OCR backend URL is cleared, remove it from storage and AIService
                await AsyncStorage.removeItem('ocr_backend_url');
                AIService.setOCRBackend(''); // Clear OCR backend in service
            }

            Alert.alert('Sukses', 'Pengaturan berhasil disimpan!');
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', 'Gagal menyimpan pengaturan');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Title style={styles.title}>Pengaturan API</Title>
            </View>

            <View style={styles.content}>
                <Surface style={styles.card}>
                    <Text style={styles.label}>OpenAI API Key</Text>
                    <Text style={styles.description}>
                        Masukkan API Key OpenAI untuk mengaktifkan fitur OCR (scan struk) dan AI Assistant.
                    </Text>

                    <TextInput
                        label="API Key"
                        value={apiKey}
                        onChangeText={setApiKey}
                        style={styles.input}
                        mode="outlined"
                        outlineColor="#eee"
                        activeOutlineColor={theme.colors.primary}
                        placeholder="sk-..."
                        secureTextEntry
                    />

                    <Text style={styles.hint}>
                        Dapatkan API Key di: https://platform.openai.com/api-keys
                    </Text>
                </Surface>

                <Surface style={styles.card}>
                    <Text style={styles.label}>OCR Backend (GRATIS - Tesseract)</Text>
                    <Text style={styles.description}>
                        Gunakan backend Python Tesseract OCR gratis sebagai alternatif OpenAI.
                    </Text>

                    <TextInput
                        label="Backend URL"
                        value={ocrBackendUrl}
                        onChangeText={setOcrBackendUrl}
                        style={styles.input}
                        mode="outlined"
                        outlineColor="#eee"
                        activeOutlineColor={theme.colors.primary}
                        placeholder="http://192.168.1.100:5000"
                    />

                    <Text style={styles.hint}>
                        Contoh: http://192.168.1.100:5000 (IP komputer Anda)
                    </Text>

                    <Button
                        mode="contained"
                        onPress={handleSave}
                        loading={loading}
                        disabled={loading}
                        style={styles.saveButton}
                        contentStyle={{ height: 50 }}
                    >
                        Simpan Semua
                    </Button>
                </Surface>

                <Surface style={styles.infoCard}>
                    <Text style={styles.infoTitle}>ℹ️ Informasi</Text>
                    <Text style={styles.infoText}>
                        • API Key disimpan secara lokal di perangkat Anda{'\n'}
                        • Tanpa API Key, fitur OCR akan menggunakan data mock{'\n'}
                        • Biaya penggunaan API ditanggung oleh akun OpenAI Anda
                    </Text>
                </Surface>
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
        padding: 20,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    content: {
        padding: 20,
    },
    card: {
        padding: 20,
        backgroundColor: 'white',
        borderRadius: 12,
        elevation: 2,
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    description: {
        fontSize: 14,
        color: '#666',
        marginBottom: 15,
        lineHeight: 20,
    },
    input: {
        marginBottom: 10,
        backgroundColor: 'white',
    },
    hint: {
        fontSize: 12,
        color: '#999',
        marginBottom: 20,
    },
    saveButton: {
        borderRadius: 8,
        backgroundColor: theme.colors.primary,
    },
    infoCard: {
        padding: 15,
        backgroundColor: '#F0F3F7',
        borderRadius: 12,
        elevation: 1,
    },
    infoTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#333',
    },
    infoText: {
        fontSize: 13,
        color: '#666',
        lineHeight: 20,
    },
});

export default SettingsScreen;
