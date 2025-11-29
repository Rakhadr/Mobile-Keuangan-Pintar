import React, { useState } from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Button, Text, ActivityIndicator, Surface } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { theme } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

import { AIService } from '../services/ai';

interface ReceiptScannerProps {
    onScanComplete: (data: any) => void;
}

const ReceiptScanner = ({ onScanComplete }: ReceiptScannerProps) => {
    const [image, setImage] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const pickImage = async (useCamera: boolean) => {
        console.log('pickImage called, useCamera:', useCamera);
        try {
            let result;

            if (useCamera) {
                console.log('Requesting camera permissions...');
                const permission = await ImagePicker.requestCameraPermissionsAsync();
                console.log('Camera permission:', permission);

                if (!permission.granted) {
                    alert('Izin kamera diperlukan untuk mengambil foto struk.');
                    return;
                }

                console.log('Launching camera...');
                result = await ImagePicker.launchCameraAsync({
                    mediaTypes: 'images',
                    allowsEditing: true,
                    aspect: [4, 3],
                    quality: 0.5,
                    base64: true,
                });
            } else {
                console.log('Launching image library...');
                result = await ImagePicker.launchImageLibraryAsync({
                    mediaTypes: 'images',
                    allowsEditing: true,
                    aspect: [4, 3],
                    quality: 0.5,
                    base64: true,
                });
            }

            console.log('ImagePicker result:', result.canceled ? 'canceled' : 'success');

            if (!result.canceled) {
                setImage(result.assets[0].uri);
                processImage(result.assets[0].base64);
            }
        } catch (error) {
            console.error('Error in pickImage:', error);
            alert('Terjadi kesalahan saat membuka kamera/galeri: ' + (error as any).message);
        }
    };

    const processImage = async (base64: string | null | undefined) => {
        if (!base64) return;

        setIsProcessing(true);

        try {
            // Use AI Service to analyze the receipt
            const data = await AIService.analyzeReceipt(base64);
            onScanComplete(data);
        } catch (error) {
            console.error('Error processing image:', error);
            alert('Gagal memproses gambar. Silakan coba lagi.');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Scan Struk / Nota</Text>

            {image ? (
                <View style={styles.previewContainer}>
                    <Image source={{ uri: image }} style={styles.preview} />
                    <TouchableOpacity
                        style={styles.removeButton}
                        onPress={() => setImage(null)}
                    >
                        <Ionicons name="close-circle" size={24} color="white" />
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => pickImage(true)}
                    >
                        <Surface style={styles.iconSurface}>
                            <Ionicons name="camera" size={24} color={theme.colors.primary} />
                        </Surface>
                        <Text style={styles.actionText}>Foto Struk</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => pickImage(false)}
                    >
                        <Surface style={styles.iconSurface}>
                            <Ionicons name="images" size={24} color={theme.colors.primary} />
                        </Surface>
                        <Text style={styles.actionText}>Galeri</Text>
                    </TouchableOpacity>
                </View>
            )}

            {isProcessing && (
                <View style={styles.processingOverlay}>
                    <Surface style={styles.processingCard}>
                        <ActivityIndicator animating={true} color={theme.colors.primary} />
                        <Text style={styles.processingText}>Menganalisis Struk...</Text>
                    </Surface>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#666',
        marginBottom: 10,
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: 15,
    },
    actionButton: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#eee',
        borderStyle: 'dashed',
    },
    iconSurface: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F0F3F7',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
        elevation: 0,
    },
    actionText: {
        fontSize: 12,
        color: '#666',
        fontWeight: '600',
    },
    previewContainer: {
        position: 'relative',
        height: 200,
        borderRadius: 12,
        overflow: 'hidden',
    },
    preview: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    removeButton: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 15,
    },
    processingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255,255,255,0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    processingCard: {
        padding: 20,
        borderRadius: 12,
        alignItems: 'center',
        elevation: 4,
        backgroundColor: 'white',
    },
    processingText: {
        marginTop: 10,
        fontSize: 14,
        fontWeight: '600',
        color: theme.colors.primary,
    },
});

export default ReceiptScanner;
