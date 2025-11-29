import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Title, Text, Surface, List } from 'react-native-paper';
import { theme } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const HelpScreen = ({ navigation }: any) => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <Title style={styles.title}>Bantuan</Title>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView style={styles.content}>
                <Surface style={styles.card}>
                    <Text style={styles.sectionTitle}>🚀 Memulai</Text>
                    <Text style={styles.sectionText}>
                        Selamat datang di Keuangan Pintar! Aplikasi ini membantu Anda mengelola keuangan pribadi dengan mudah dan efisien.
                    </Text>
                </Surface>

                <Surface style={styles.card}>
                    <Text style={styles.sectionTitle}>📝 Cara Menambah Transaksi</Text>
                    <View style={styles.stepContainer}>
                        <Text style={styles.stepNumber}>1</Text>
                        <Text style={styles.stepText}>Tap tombol <Text style={styles.bold}>+ (Plus)</Text> di bagian bawah layar atau tab <Text style={styles.bold}>Input</Text></Text>
                    </View>
                    <View style={styles.stepContainer}>
                        <Text style={styles.stepNumber}>2</Text>
                        <Text style={styles.stepText}>Isi detail transaksi: nama, jumlah, jenis (Pemasukan/Pengeluaran/Tabungan), dan catatan</Text>
                    </View>
                    <View style={styles.stepContainer}>
                        <Text style={styles.stepNumber}>3</Text>
                        <Text style={styles.stepText}>Tap <Text style={styles.bold}>Simpan Transaksi</Text> untuk menyimpan</Text>
                    </View>
                </Surface>

                <Surface style={styles.card}>
                    <Text style={styles.sectionTitle}>📸 Scan Struk dengan OCR</Text>
                    <View style={styles.stepContainer}>
                        <Text style={styles.stepNumber}>1</Text>
                        <Text style={styles.stepText}>Di halaman Input, tap tombol <Text style={styles.bold}>Scan Struk</Text></Text>
                    </View>
                    <View style={styles.stepContainer}>
                        <Text style={styles.stepNumber}>2</Text>
                        <Text style={styles.stepText}>Pilih foto struk dari galeri atau ambil foto baru</Text>
                    </View>
                    <View style={styles.stepContainer}>
                        <Text style={styles.stepNumber}>3</Text>
                        <Text style={styles.stepText}>Aplikasi akan otomatis membaca dan mengisi detail transaksi</Text>
                    </View>
                    <View style={styles.stepContainer}>
                        <Text style={styles.stepNumber}>4</Text>
                        <Text style={styles.stepText}>Periksa dan edit jika perlu, lalu simpan</Text>
                    </View>
                    <Text style={styles.note}>
                        💡 <Text style={styles.bold}>Tips:</Text> Pastikan struk terlihat jelas dan tidak buram untuk hasil terbaik
                    </Text>
                </Surface>

                <Surface style={styles.card}>
                    <Text style={styles.sectionTitle}>📊 Melihat Ringkasan Keuangan</Text>
                    <Text style={styles.sectionText}>
                        Di halaman <Text style={styles.bold}>Ringkasan</Text>, Anda dapat melihat:
                    </Text>
                    <View style={styles.bulletContainer}>
                        <Text style={styles.bullet}>• Total saldo (Pemasukan - Pengeluaran)</Text>
                        <Text style={styles.bullet}>• Grafik analisis keuangan</Text>
                        <Text style={styles.bullet}>• Daftar transaksi terakhir</Text>
                    </View>
                    <Text style={styles.sectionText}>
                        Tap <Text style={styles.bold}>Lihat Semua</Text> untuk melihat seluruh riwayat transaksi dengan filter.
                    </Text>
                </Surface>

                <Surface style={styles.card}>
                    <Text style={styles.sectionTitle}>📄 Export Laporan PDF</Text>
                    <View style={styles.stepContainer}>
                        <Text style={styles.stepNumber}>1</Text>
                        <Text style={styles.stepText}>Buka halaman <Text style={styles.bold}>Profil</Text></Text>
                    </View>
                    <View style={styles.stepContainer}>
                        <Text style={styles.stepNumber}>2</Text>
                        <Text style={styles.stepText}>Tap <Text style={styles.bold}>Export Laporan Keuangan</Text></Text>
                    </View>
                    <View style={styles.stepContainer}>
                        <Text style={styles.stepNumber}>3</Text>
                        <Text style={styles.stepText}>File PDF akan otomatis tersimpan dan dapat dibagikan</Text>
                    </View>
                </Surface>

                <Surface style={styles.card}>
                    <Text style={styles.sectionTitle}>⚙️ Pengaturan OCR Backend</Text>
                    <Text style={styles.sectionText}>
                        Untuk menggunakan fitur scan struk gratis dengan Tesseract OCR:
                    </Text>
                    <View style={styles.stepContainer}>
                        <Text style={styles.stepNumber}>1</Text>
                        <Text style={styles.stepText}>Buka <Text style={styles.bold}>Profil</Text> → <Text style={styles.bold}>Pengaturan Akun</Text></Text>
                    </View>
                    <View style={styles.stepContainer}>
                        <Text style={styles.stepNumber}>2</Text>
                        <Text style={styles.stepText}>Masukkan URL backend OCR Anda</Text>
                    </View>
                    <View style={styles.stepContainer}>
                        <Text style={styles.stepNumber}>3</Text>
                        <Text style={styles.stepText}>Tap <Text style={styles.bold}>Simpan Semua</Text></Text>
                    </View>
                </Surface>

                <Surface style={styles.card}>
                    <Text style={styles.sectionTitle}>❓ FAQ</Text>

                    <Text style={styles.faqQuestion}>Apakah data saya aman?</Text>
                    <Text style={styles.faqAnswer}>
                        Ya, semua data disimpan secara lokal di perangkat Anda dan tidak dikirim ke server eksternal.
                    </Text>

                    <Text style={styles.faqQuestion}>Apakah OCR gratis?</Text>
                    <Text style={styles.faqAnswer}>
                        Ya, jika Anda menggunakan backend Tesseract OCR. Alternatif OpenAI memerlukan API key berbayar.
                    </Text>

                    <Text style={styles.faqQuestion}>Bagaimana cara menghapus transaksi?</Text>
                    <Text style={styles.faqAnswer}>
                        Saat ini fitur hapus transaksi belum tersedia. Fitur ini akan ditambahkan di versi mendatang.
                    </Text>
                </Surface>

                <Surface style={styles.card}>
                    <Text style={styles.sectionTitle}>📧 Butuh Bantuan Lebih Lanjut?</Text>
                    <Text style={styles.sectionText}>
                        Jika Anda mengalami masalah atau memiliki pertanyaan, silakan hubungi tim support kami.
                    </Text>
                </Surface>

                <View style={{ height: 20 }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 60,
        paddingBottom: 20,
        paddingHorizontal: 20,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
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
    content: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        marginBottom: 15,
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
    },
    sectionText: {
        fontSize: 14,
        color: '#666',
        lineHeight: 22,
        marginBottom: 10,
    },
    stepContainer: {
        flexDirection: 'row',
        marginBottom: 12,
        alignItems: 'flex-start',
    },
    stepNumber: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: theme.colors.primary,
        color: 'white',
        textAlign: 'center',
        lineHeight: 24,
        fontWeight: 'bold',
        fontSize: 12,
        marginRight: 12,
    },
    stepText: {
        flex: 1,
        fontSize: 14,
        color: '#666',
        lineHeight: 22,
    },
    bold: {
        fontWeight: 'bold',
        color: '#333',
    },
    note: {
        fontSize: 13,
        color: '#666',
        backgroundColor: '#FFF9E6',
        padding: 12,
        borderRadius: 8,
        marginTop: 10,
        lineHeight: 20,
    },
    bulletContainer: {
        marginBottom: 10,
    },
    bullet: {
        fontSize: 14,
        color: '#666',
        lineHeight: 24,
        marginLeft: 10,
    },
    faqQuestion: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 10,
        marginBottom: 6,
    },
    faqAnswer: {
        fontSize: 14,
        color: '#666',
        lineHeight: 22,
        marginBottom: 10,
    },
});

export default HelpScreen;
