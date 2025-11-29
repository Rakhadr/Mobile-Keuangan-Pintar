import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Transaction, User } from '../types';

export const ExportService = {
    generatePDF: async (user: User, transactions: Transaction[]) => {
        const html = `
      <html>
        <head>
          <style>
            body { font-family: 'Helvetica'; padding: 20px; }
            h1 { text-align: center; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; }
            .summary { margin-top: 20px; }
          </style>
        </head>
        <body>
          <h1>Laporan Keuangan - ${user.nama}</h1>
          <p>Kategori: ${user.kategori_pengguna}</p>
          <p>Tanggal Cetak: ${new Date().toLocaleDateString()}</p>
          
          <table>
            <tr>
              <th>Tanggal</th>
              <th>Jenis</th>
              <th>Item</th>
              <th>Jumlah</th>
              <th>Catatan</th>
            </tr>
            ${transactions.map(t => `
              <tr>
                <td>${t.tanggal}</td>
                <td>${t.jenis}</td>
                <td>${t.item}</td>
                <td>Rp ${t.jumlah.toLocaleString()}</td>
                <td>${t.catatan || '-'}</td>
              </tr>
            `).join('')}
          </table>
          
          <div class="summary">
            <h3>Ringkasan</h3>
            <p>Total Pemasukan: Rp ${transactions.filter(t => t.jenis === 'Pemasukan').reduce((acc, t) => acc + t.jumlah, 0).toLocaleString()}</p>
            <p>Total Pengeluaran: Rp ${transactions.filter(t => t.jenis === 'Pengeluaran').reduce((acc, t) => acc + t.jumlah, 0).toLocaleString()}</p>
          </div>
        </body>
      </html>
    `;

        try {
            const { uri } = await Print.printToFileAsync({ html });
            await Sharing.shareAsync(uri, { UTI: '.pdf', mimeType: 'application/pdf' });
        } catch (error) {
            console.error('Failed to generate PDF', error);
        }
    }
};
