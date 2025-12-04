import React, { useEffect, useState, useCallback } from 'react';
import { View, ScrollView, StyleSheet, Dimensions, RefreshControl, TouchableOpacity, Image } from 'react-native';
import { Title, Card, Paragraph, FAB, Text, Surface, Avatar } from 'react-native-paper';
import { PieChart } from 'react-native-chart-kit';
import { StorageService } from '../services/storage';
import { Transaction, User } from '../types';
import { useFocusEffect } from '@react-navigation/native';
import { theme } from '../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

const screenWidth = Dimensions.get('window').width;

const DashboardScreen = ({ navigation }: any) => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [user, setUser] = useState<User | null>(null);
    const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });
    const [refreshing, setRefreshing] = useState(false);

    const loadData = async () => {
        const u = await StorageService.getUser();
        const t = await StorageService.getTransactions();
        setUser(u);
        setTransactions(t);
        calculateSummary(t);
    };

    const onRefresh = React.useCallback(async () => {
        setRefreshing(true);
        await loadData();
        setRefreshing(false);
    }, []);

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const calculateSummary = (data: Transaction[]) => {
        let income = 0;
        let expense = 0;
        data.forEach(t => {
            if (t.jenis === 'Pemasukan') income += t.jumlah;
            if (t.jenis === 'Pengeluaran') expense += t.jumlah;
        });
        setSummary({ income, expense, balance: income - expense });
    };

    const chartData = [
        {
            name: 'Pemasukan',
            population: summary.income,
            color: theme.colors.income,
            legendFontColor: '#7F7F7F',
            legendFontSize: 12,
        },
        {
            name: 'Pengeluaran',
            population: summary.expense,
            color: theme.colors.expense,
            legendFontColor: '#7F7F7F',
            legendFontSize: 12,
        },
    ];

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[theme.colors.primary, '#028a0b']}
                style={styles.headerGradient}
            >
                <View style={styles.headerContent}>
                    <View>
                        <Text style={styles.greeting}>Halo, {user?.nama}</Text>
                        <Text style={styles.userCategory}>{user?.kategori_pengguna}</Text>
                    </View>
                    <Image
                        source={require('../../assets/icon.png')}
                        style={styles.headerIcon}
                    />
                </View>

                <Surface style={styles.balanceCard}>
                    <Text style={styles.balanceLabel}>Total Saldo</Text>
                    <Text style={[styles.balanceValue, { color: summary.balance >= 0 ? theme.colors.primary : theme.colors.expense }]}>
                        Rp {summary.balance.toLocaleString()}
                    </Text>
                    <View style={styles.balanceRow}>
                        <View style={styles.balanceItem}>
                            <Text style={styles.balanceItemLabel}>Pemasukan</Text>
                            <Text style={[styles.balanceItemValue, { color: theme.colors.income }]}>
                                +Rp {summary.income.toLocaleString()}
                            </Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.balanceItem}>
                            <Text style={styles.balanceItemLabel}>Pengeluaran</Text>
                            <Text style={[styles.balanceItemValue, { color: theme.colors.expense }]}>
                                -Rp {summary.expense.toLocaleString()}
                            </Text>
                        </View>
                    </View>
                </Surface>
            </LinearGradient>

            <ScrollView
                style={styles.content}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            >
                <View style={styles.chartContainer}>
                    <Title style={styles.sectionTitle}>Analisis Keuangan</Title>
                    {summary.income > 0 || summary.expense > 0 ? (
                        <View style={{ alignItems: 'center' }}>
                            <PieChart
                                data={chartData}
                                width={screenWidth}
                                height={220}
                                chartConfig={{
                                    backgroundColor: '#ffffff',
                                    backgroundGradientFrom: '#ffffff',
                                    backgroundGradientTo: '#ffffff',
                                    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                                }}
                                accessor="population"
                                backgroundColor="transparent"
                                paddingLeft={(screenWidth / 4).toString()}
                                hasLegend={false}
                                absolute
                            />
                            <View style={styles.legendContainer}>
                                {chartData.map((item, index) => (
                                    <View key={index} style={styles.legendItem}>
                                        <View style={[styles.legendColor, { backgroundColor: item.color }]} />
                                        <Text style={styles.legendLabel}>
                                            {item.name}: Rp {item.population.toLocaleString('id-ID')}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    ) : (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyText}>Belum ada data transaksi</Text>
                        </View>
                    )}
                </View>

                <View style={styles.recentTransactions}>
                    <View style={styles.sectionHeader}>
                        <Title style={styles.sectionTitle}>Transaksi Terakhir</Title>
                        <TouchableOpacity onPress={() => navigation.navigate('AllTransactions')}>
                            <Text style={styles.seeAll}>Lihat Semua</Text>
                        </TouchableOpacity>
                    </View>

                    {transactions.slice(0, 5).map((t, index) => (
                        <Card key={index} style={styles.transactionCard}>
                            <Card.Content style={styles.transactionContent}>
                                <View style={styles.transactionLeft}>
                                    <Avatar.Icon
                                        size={40}
                                        icon={t.jenis === 'Pemasukan' ? 'arrow-down' : 'arrow-up'}
                                        style={{ backgroundColor: t.jenis === 'Pemasukan' ? '#E8F5E9' : '#FFEBEE' }}
                                        color={t.jenis === 'Pemasukan' ? theme.colors.income : theme.colors.expense}
                                    />
                                    <View style={styles.transactionInfo}>
                                        <Text style={styles.transactionItem}>{t.item}</Text>
                                        <Text style={styles.transactionDate}>{t.tanggal} • {t.jenis}</Text>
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
                <View style={{ height: 80 }} />
            </ScrollView>

            <FAB
                style={styles.fab}
                icon="plus"
                color="white"
                onPress={() => navigation.navigate('AddTransaction')}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    headerGradient: {
        paddingTop: 60,
        paddingBottom: 80,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    headerIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    greeting: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    userCategory: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
    },
    balanceCard: {
        position: 'absolute',
        bottom: -50,
        left: 20,
        right: 20,
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    balanceLabel: {
        fontSize: 12,
        color: '#666',
        marginBottom: 4,
    },
    balanceValue: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    balanceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    balanceItem: {
        flex: 1,
    },
    balanceItemLabel: {
        fontSize: 11,
        color: '#999',
    },
    balanceItemValue: {
        fontSize: 14,
        fontWeight: '600',
    },
    divider: {
        width: 1,
        backgroundColor: '#eee',
        marginHorizontal: 15,
    },
    content: {
        marginTop: 60,
        paddingHorizontal: 20,
    },
    chartContainer: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 15,
        marginBottom: 20,
        elevation: 2,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    seeAll: {
        color: theme.colors.primary,
        fontWeight: '600',
    },
    recentTransactions: {
        marginBottom: 20,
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
    },
    transactionInfo: {
        marginLeft: 12,
    },
    transactionItem: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
    transactionDate: {
        fontSize: 12,
        color: '#999',
        marginTop: 2,
    },
    transactionAmount: {
        fontWeight: 'bold',
        fontSize: 14,
    },
    emptyState: {
        height: 150,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        color: '#999',
    },
    fab: {
        position: 'absolute',
        margin: 16,
        right: 0,
        bottom: 0,
        backgroundColor: theme.colors.primary,
    },
    legendContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginTop: 20,
        gap: 15,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    legendColor: {
        width: 12,
        height: 12,
        borderRadius: 6,
        marginRight: 8,
    },
    legendLabel: {
        fontSize: 12,
        color: '#666',
    },
});

export default DashboardScreen;
