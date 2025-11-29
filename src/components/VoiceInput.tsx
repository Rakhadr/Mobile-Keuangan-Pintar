import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text, ActivityIndicator } from 'react-native-paper';
import { useAudioRecorder, RecordingPresets, requestRecordingPermissionsAsync } from 'expo-audio';

interface VoiceInputProps {
    onTranscription: (text: string) => void;
}

const VoiceInput = ({ onTranscription }: VoiceInputProps) => {
    const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isRecording, setIsRecording] = useState(false);

    async function toggleRecording() {
        if (isRecording) {
            try {
                await recorder.stop();
                setIsRecording(false);

                const uri = recorder.uri;
                if (uri) {
                    setIsProcessing(true);
                    // Simulate transcription or call API
                    // const text = await AIService.transcribeAudio(uri);

                    // Mock for demo purposes since we don't have a backend/API key setup by default
                    setTimeout(() => {
                        const mockText = "Pengeluaran Makanan 25000";
                        onTranscription(mockText);
                        setIsProcessing(false);
                    }, 1500);
                }
            } catch (err) {
                console.error('Failed to stop recording', err);
                setIsRecording(false);
            }
        } else {
            try {
                const { granted } = await requestRecordingPermissionsAsync();
                if (granted) {
                    await recorder.prepareToRecordAsync();
                    recorder.record();
                    setIsRecording(true);
                }
            } catch (err) {
                console.error('Failed to start recording', err);
            }
        }
    }

    return (
        <View style={styles.container}>
            {isProcessing ? (
                <View style={styles.processing}>
                    <ActivityIndicator animating={true} />
                    <Text>Memproses suara...</Text>
                </View>
            ) : (
                <Button
                    icon={isRecording ? "stop" : "microphone"}
                    mode={isRecording ? "contained" : "outlined"}
                    onPress={toggleRecording}
                    buttonColor={isRecording ? "red" : undefined}
                    textColor={isRecording ? "white" : undefined}
                >
                    {isRecording ? "Berhenti Rekam" : "Input Suara"}
                </Button>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 10,
        alignItems: 'center',
    },
    processing: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
});

export default VoiceInput;
