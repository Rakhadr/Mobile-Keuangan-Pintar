export type UserCategory = 'Keluarga' | 'Pribadi' | 'Siswa' | 'Mahasiswa' | 'Pedagang' | 'UMKM' | 'Pengusaha' | 'Pebisnis';

export type TransactionType = 'Pemasukan' | 'Pengeluaran' | 'Tabungan' | 'Hutang' | 'Lainnya';

export interface User {
  id?: number;
  nama: string;
  email: string;
  kategori_pengguna: UserCategory;
  created_at?: string;
}

export interface Transaction {
  id?: number; // Optional because it's auto-generated
  email: string;
  tanggal: string;
  kategori_pengguna: UserCategory;
  jenis: TransactionType;
  item: string;
  jumlah: number;
  catatan?: string;
}
