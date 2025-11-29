import React, { useEffect, useState, useCallback } from 'react';
import { View, ScrollView, StyleSheet, RefreshControl, TouchableOpacity } from 'react-native';
import { Title, Card, Text, Avatar, Chip, Surface } from 'react-native-paper';
import { StorageService } from '../services/storage';
import { Transaction, TransactionType } from '../types';
import { useFocusEffect } from '@react-navigation/native';
import { theme } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const AllTransactionsScreen = ({ navigation }: any) => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
    const [selectedFilter, setSelectedFilter] = useState<TransactionType | 'Semua'>('Semua');
    const [refreshing, setRefreshing] = useState(false);

    const loadData = async () => {
        const t = await StorageService.getTransactions();
        setTransactions(t);
        filterTransactions(t, selectedFilter);
    };

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await loadData();
        setRefreshing(false);
    }, []);

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const filterTransactions = (data: Transaction[], filter: TransactionType | 'Semua') => {
        if (filter === 'Semua') {
            setFilteredTransactions(data);
        } else {
            setFilteredTransactions(data.filter(t => t.jenis === filter));
        }
    };

    const handleFilterChange = (filter: TransactionType | 'Semua') => {
        setSelectedFilter(filter);
        filterTransactions(transactions, filter);
    };

    const groupTransactionsByDate = () => {
        const grouped: { [key: string]: Transaction[] } = {};
        filteredTransactions.forEach(t => {
            if (!grouped[t.tanggal]) {
                grouped[t.tanggal] = [];
            }
            grouped[t.tanggal].push(t);
        });
        return grouped;
    };

    const groupedTransactions = groupTransactionsByDate();
    const dates = Object.keys(groupedTransactions).sort((a, b) => b.localeCompare(a));

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color="#333" />
                    </TouchableOpacity>
                    <Title style={styles.title}>Semua Transaksi</Title>
                    <TouchableOpacity onPress={() => navigation.navigate('Main', { screen: 'Profile' })}>
                        <Avatar.Icon size={40} icon="account" style={{ backgroundColor: theme.colors.primary }} />
                    </TouchableOpacity>
                </View>

                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
                    <Chip
                        selected={selectedFilter === 'Semua'}
                        onPress={() => handleFilterChange('Semua')}
                        style={[styles.filterChip, selectedFilter === 'Semua' && styles.filterChipSelected]}
                        textStyle={selectedFilter === 'Semua' && styles.filterChipTextSelected}
                    >
                        Semua
                    </Chip>
                    <Chip
                        selected={selectedFilter === 'Pemasukan'}
                        onPress={() => handleFilterChange('Pemasukan')}
                        style={[styles.filterChip, selectedFilter === 'Pemasukan' && styles.filterChipSelected]}
                        textStyle={selectedFilter === 'Pemasukan' && styles.filterChipTextSelected}
                    >
                        Pemasukan
                    </Chip>
                    <Chip
                        selected={selectedFilter === 'Pengeluaran'}
                        onPress={() => handleFilterChange('Pengeluaran')}
                        style={[styles.filterChip, selectedFilter === 'Pengeluaran' && styles.filterChipSelected]}
                        textStyle={selectedFilter === 'Pengeluaran' && styles.filterChipTextSelected}
                    >
                        Pengeluaran
                    </Chip>
                    <Chip
                        selected={selectedFilter === 'Tabungan'}
                        onPress={() => handleFilterChange('Tabungan')}
                        style={[styles.filterChip, selectedFilter === 'Tabungan' && styles.filterChipSelected]}
                        textStyle={selectedFilter === 'Tabungan' && styles.filterChipTextSelected}
                    >
                        Tabungan
                    </Chip>
                </ScrollView>
            </View>

            <ScrollView
                style={styles.content}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            >
                {dates.length > 0 ? (
                    dates.map(date => (
                        <View key={date} style={styles.dateGroup}>
                            <Text style={styles.dateHeader}>{formatDate(date)}</Text>
                            {groupedTransactions[date].map((t, index) => (
                                <Card key={index} style={styles.transactionCard}>
                                    <Card.Content style={styles.transactionContent}>
                                        <View style={styles.transactionLeft}>
                                            <Avatar.Icon
                                                size={40}
                                                icon={t.jenis === 'Pemasukan' ? 'arrow-down' : t.jenis === 'Tabungan' ? 'wallet' : 'arrow-up'}
                                                style={{
                                                    backgroundColor: t.jenis === 'Pemasukan' ? '#E8F5E9' : t.jenis === 'Tabungan' ? '#FFF3E0' : '#FFEBEE'
                                                }}
                                                color={t.jenis === 'Pemasukan' ? theme.colors.income : t.jenis === 'Tabungan' ? '#FF9800' : theme.colors.expense}
                                            />
                                            <View style={styles.transactionInfo}>
                                                <Text style={styles.transactionItem}>{t.item}</Text>
                                                <Text style={styles.transactionNote}>{t.jenis}</Text>
                                                {t.catatan && <Text style={styles.transactionNote}>{t.catatan}</Text>}
                                            </View>
                                        </View>
                                        <Text style={[
                                            styles.transactionAmount,
                                            { color: t.jenis === 'Pemasukan' ? theme.colors.income : theme.colors.expense }
                                        ]}>
                                            {t.jenis === 'Pemasukan' ? '+' : '-'}Rp {t.jumlah.toLocaleString()}
                                        </Text>
                                    </Card.Content>
                                </Card>
                            ))}
                        </View>
                    ))
                ) : (
                    <View style={styles.emptyState}>
                        <Ionicons name="receipt-outline" size={64} color="#ccc" />
                        <Text style={styles.emptyText}>Belum ada transaksi</Text>
                    </View>
                )}
                <View style={{ height: 20 }} />
            </ScrollView>
        </View>
    );
};

const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (dateString === today.toISOString().split('T')[0]) {
        return 'Hari Ini';
    } else if (dateString === yesterday.toISOString().split('T')[0]) {
        return 'Kemarin';
    } else {
        const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('id-ID', options);
    }
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        backgroundColor: 'white',
        paddingTop: 60,
        paddingBottom: 15,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    backButton: {
        width: 40,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        flex: 1,
    },
    filterContainer: {
        flexDirection: 'row',
        marginTop: 10,
    },
    filterChip: {
        marginRight: 8,
        backgroundColor: '#f5f5f5',
    },
    filterChipSelected: {
        backgroundColor: theme.colors.primary,
    },
    filterChipTextSelected: {
        color: 'white',
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    dateGroup: {
        marginTop: 20,
    },
    dateHeader: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#666',
        marginBottom: 10,
    },
    transactionCard: {
        marginBottom: 10,
        backgroundColor: 'white',
        borderRadius: 10,
        elevation: 1,
    },
    transactionContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    transactionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    transactionInfo: {
        marginLeft: 12,
        flex: 1,
    },
    transactionItem: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
    transactionNote: {
        fontSize: 12,
        color: '#999',
        marginTop: 2,
    },
    transactionAmount: {
        fontWeight: 'bold',
        fontSize: 14,
        marginLeft: 10,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        color: '#999',
        marginTop: 10,
        fontSize: 16,
    },
});

export default AllTransactionsScreen;
