import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text, Title, Surface } from 'react-native-paper';
import { StorageService } from '../services/storage';
import { Transaction, TransactionType } from '../types';
import ReceiptScanner from '../components/ReceiptScanner';
import { theme } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const AddTransactionScreen = ({ navigation }: any) => {
    const [item, setItem] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState<TransactionType>('Pengeluaran');
    const [note, setNote] = useState('');

    const handleScanComplete = (data: any) => {
        if (data.item) setItem(data.item);
        if (data.amount) setAmount(data.amount.toString());
        if (data.type) setType(data.type);
        if (data.note) setNote(data.note);
    };

    const handleSave = async () => {
        if (!item || !amount) return;

        const user = await StorageService.getUser();
        if (!user) return;

        const transaction: Transaction = {
            email: user.email,
            tanggal: new Date().toISOString().split('T')[0],
            kategori_pengguna: user.kategori_pengguna,
            jenis: type,
            item: item,
            jumlah: parseFloat(amount),
            catatan: note,
        };

        await StorageService.saveTransaction(transaction);
        navigation.goBack();
    };

    const TransactionTypeButton = ({ value, label, icon }: { value: TransactionType, label: string, icon: any }) => {
        const isSelected = type === value;
        return (
            <TouchableOpacity
                style={[
                    styles.typeButton,
                    isSelected && { backgroundColor: theme.colors.primary + '15', borderColor: theme.colors.primary }
                ]}
                onPress={() => setType(value)}
            >
                <Ionicons
                    name={icon}
                    size={20}
                    color={isSelected ? theme.colors.primary : '#999'}
                />
                <Text style={[styles.typeText, isSelected && { color: theme.colors.primary, fontWeight: 'bold' }]}>
                    {label}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Title style={styles.title}>Tambah Transaksi</Title>
            </View>

            <View style={styles.content}>
                <ReceiptScanner onScanComplete={handleScanComplete} />

                <Surface style={styles.formCard}>
                    <Text style={styles.label}>Detail Transaksi</Text>

                    <TextInput
                        label="Nama Transaksi"
                        value={item}
                        onChangeText={setItem}
                        style={styles.input}
                        mode="outlined"
                        outlineColor="#eee"
                        activeOutlineColor={theme.colors.primary}
                        placeholder="Contoh: Makan Siang"
                    />

                    <TextInput
                        label="Jumlah (Rp)"
                        value={amount}
                        onChangeText={setAmount}
                        keyboardType="numeric"
                        style={styles.input}
                        mode="outlined"
                        outlineColor="#eee"
                        activeOutlineColor={theme.colors.primary}
                        left={<TextInput.Affix text="Rp" />}
                    />

                    <Text style={styles.label}>Jenis Transaksi</Text>
                    <View style={styles.typeContainer}>
                        <TransactionTypeButton value="Pengeluaran" label="Keluar" icon="arrow-up-circle" />
                        <TransactionTypeButton value="Pemasukan" label="Masuk" icon="arrow-down-circle" />
                        <TransactionTypeButton value="Tabungan" label="Tabung" icon="wallet" />
                    </View>

                    <TextInput
                        label="Catatan (Opsional)"
                        value={note}
                        onChangeText={setNote}
                        style={styles.input}
                        mode="outlined"
                        outlineColor="#eee"
                        activeOutlineColor={theme.colors.primary}
                        multiline
                        numberOfLines={3}
                    />

                    <Button
                        mode="contained"
                        onPress={handleSave}
                        style={styles.saveButton}
                        contentStyle={{ height: 50 }}
                    >
                        Simpan Transaksi
                    </Button>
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
    formCard: {
        padding: 20,
        backgroundColor: 'white',
        borderRadius: 12,
        elevation: 2,
    },
    label: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
        marginTop: 10,
    },
    input: {
        marginBottom: 15,
        backgroundColor: 'white',
    },
    typeContainer: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 15,
    },
    typeButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#eee',
        gap: 5,
    },
    typeText: {
        fontSize: 12,
        color: '#666',
    },
    saveButton: {
        marginTop: 20,
        borderRadius: 8,
        backgroundColor: theme.colors.primary,
    },
});

export default AddTransactionScreen;
