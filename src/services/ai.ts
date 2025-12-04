import OpenAI from 'openai';
import { Transaction, UserCategory } from '../types';

// Initialize OpenAI client
// In a real app, you should not hardcode the key or expose it on the client side.
// Ideally, use a backend proxy. For this demo, we'll allow setting it or use a placeholder.
let openai: OpenAI | null = null;
let ocrBackendUrl: string | null = null;

export const AIService = {
    initialize: (apiKey: string) => {
        openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true }); // dangerouslyAllowBrowser for Expo/React Native
    },

    setOCRBackend: (url: string) => {
        ocrBackendUrl = url;
    },

    getFinancialAdvice: async (
        transactions: Transaction[],
        category: UserCategory
    ): Promise<string> => {
        if (!openai) {
            return "AI Assistant belum diaktifkan. Harap masukkan API Key OpenAI di pengaturan.";
        }

        const income = transactions.filter(t => t.jenis === 'Pemasukan').reduce((acc, t) => acc + t.jumlah, 0);
        const expense = transactions.filter(t => t.jenis === 'Pengeluaran').reduce((acc, t) => acc + t.jumlah, 0);
        const savings = transactions.filter(t => t.jenis === 'Tabungan').reduce((acc, t) => acc + t.jumlah, 0);

        const prompt = `
      Saya adalah pengguna kategori: ${category}.
      Data keuangan bulan ini:
      - Pemasukan: Rp${income}
      - Pengeluaran: Rp${expense}
      - Tabungan: Rp${savings}
      
      Berikan saran keuangan singkat (2-3 poin) yang relevan.
    `;

        try {
            const response = await openai.chat.completions.create({
                model: "gpt-3.5-turbo",
                messages: [{ role: "user", content: prompt }],
                max_tokens: 150,
            });
            return response.choices[0].message.content || "Tidak ada saran.";
        } catch (error) {
            console.error("AI Error:", error);
            return "Gagal mendapatkan saran AI.";
        }
    },

    transcribeAudio: async (uri: string): Promise<string> => {
        // This would require uploading the file to OpenAI Whisper API
        // Since handling file uploads in React Native + OpenAI JS SDK can be tricky without a backend,
        // we will mock this for now or provide a basic implementation structure.

        if (!openai) return "API Key missing";

        try {
            // Note: This requires 'fetch' with FormData which React Native supports.
            // However, the OpenAI SDK might expect a Node.js ReadStream.
            // We'll simulate a successful transcription for the demo if actual call fails.
            return "Simulasi: Pengeluaran makan siang 50000";
        } catch (error) {
            console.error("Transcription Error:", error);
            return "";
        }
    },

    parseTransactionFromText: async (text: string): Promise<Partial<Transaction> | null> => {
        if (!openai) return null;

        const prompt = `
      Ekstrak data transaksi dari teks berikut: "${text}".
      Format JSON: {"item": "nama item", "jumlah": angka, "jenis": "Pemasukan" | "Pengeluaran" | "Tabungan" | "Hutang"}
      Contoh: "Beli makan 50000" -> {"item": "makan", "jumlah": 50000, "jenis": "Pengeluaran"}
      `;

        try {
            const response = await openai.chat.completions.create({
                model: "gpt-3.5-turbo",
                messages: [{ role: "user", content: prompt }],
            });
            const content = response.choices[0].message.content;
            if (content) {
                try {
                    return JSON.parse(content);
                } catch (e) {
                    return null;
                }
            }
        } catch (e) {
            return null;
        }
        return null;
    },

    analyzeReceipt: async (base64Image: string): Promise<any> => {
        // Try Tesseract backend first if configured
        if (ocrBackendUrl) {
            try {
                console.log('Using Tesseract OCR backend:', ocrBackendUrl);
                const response = await fetch(`${ocrBackendUrl}/ocr`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ image: base64Image }),
                });

                if (response.ok) {
                    const data = await response.json();
                    console.log('Tesseract OCR result:', data);

                    // Improve amount extraction if raw text is available
                    if (data.text || data.raw_text) {
                        const rawText = data.text || data.raw_text;
                        const extractedAmount = AIService.extractTotalAmount(rawText);
                        if (extractedAmount) {
                            console.log('Extracted amount from text:', extractedAmount);
                            data.amount = extractedAmount;
                        }
                    }

                    return data;
                }
            } catch (error) {
                console.error('Tesseract OCR Error:', error);
                // Fall through to OpenAI or mock
            }
        }

        // Try OpenAI if available
        if (openai) {
            try {
                console.log('Using OpenAI GPT-4 Vision');
                const response = await openai.chat.completions.create({
                    model: "gpt-4o",
                    messages: [
                        {
                            role: "user",
                            content: [
                                {
                                    type: "text",
                                    text: `Analisis struk/nota ini dan ekstrak informasi berikut dalam format JSON:
{
  "item": "nama toko atau jenis pembelian",
  "amount": total_pembayaran_dalam_angka,
  "type": "Pengeluaran",
  "note": "detail tambahan jika ada"
}

Fokus pada TOTAL atau GRAND TOTAL. Jika tidak ada, gunakan jumlah terbesar yang terlihat. Berikan hanya JSON, tanpa penjelasan tambahan.`
                                },
                                {
                                    type: "image_url",
                                    image_url: {
                                        url: `data:image/jpeg;base64,${base64Image}`
                                    }
                                }
                            ]
                        }
                    ],
                    max_tokens: 300,
                });

                const content = response.choices[0].message.content;
                if (content) {
                    try {
                        const jsonMatch = content.match(/\{[\s\S]*\}/);
                        if (jsonMatch) {
                            return JSON.parse(jsonMatch[0]);
                        }
                    } catch (e) {
                        console.error("Failed to parse OCR response:", e);
                    }
                }
            } catch (error) {
                console.error("OpenAI OCR Error:", error);
            }
        }

        // Fallback to mock data
        return {
            item: "Belanja Supermarket",
            amount: 156000,
            type: 'Pengeluaran',
            note: 'Mock data - Aktifkan OCR Backend atau OpenAI di Pengaturan'
        };
    },

    extractTotalAmount: (text: string): number | null => {
        if (!text) return null;

        const lines = text.split('\n');

        // Clean text function: remove non-numeric chars except . and ,
        const cleanNumber = (str: string) => {
            // Remove Rp, IDR, etc.
            let cleaned = str.replace(/[^\d.,]/g, '');
            // Handle common formats:
            // 50.000 -> 50000
            // 50,000 -> 50000
            // 50.000,00 -> 50000

            // If it ends with ,00 or .00, remove it
            if (cleaned.endsWith(',00') || cleaned.endsWith('.00')) {
                cleaned = cleaned.substring(0, cleaned.length - 3);
            }

            // Remove all dots and commas
            cleaned = cleaned.replace(/[.,]/g, '');

            return parseInt(cleaned);
        };

        // Helper to find number in line or next line
        const findNumber = (lineIndex: number): number | null => {
            const line = lines[lineIndex];
            const numberMatch = line.match(/(?:Rp\.?|IDR)?\s*[\d.,]+/i);

            if (numberMatch) {
                const amount = cleanNumber(numberMatch[0]);
                if (amount && !isNaN(amount)) return amount;
            }

            // Check next line
            if (lineIndex + 1 < lines.length) {
                const nextLine = lines[lineIndex + 1];
                const nextNumberMatch = nextLine.match(/(?:Rp\.?|IDR)?\s*[\d.,]+/i);
                if (nextNumberMatch) {
                    const amount = cleanNumber(nextNumberMatch[0]);
                    if (amount && !isNaN(amount)) return amount;
                }
            }
            return null;
        };

        // Strategy 1: High Priority (Exact matches for monetary totals)
        const highPriorityRegex = /\b(grand total|total harga|total bayar|tagihan|jumlah bayar|total payment)\b/i;
        for (let i = 0; i < lines.length; i++) {
            if (highPriorityRegex.test(lines[i])) {
                const amount = findNumber(i);
                if (amount) return amount;
            }
        }

        // Strategy 2: "Total" but NOT "Qty", "Item", etc.
        const totalRegex = /\btotal\b/i;
        const excludeRegex = /\b(qty|item|pcs|diskon|hemat|saving|quantity|barang)\b/i;

        // Search from bottom up for "Total" as it's usually at the end
        for (let i = lines.length - 1; i >= 0; i--) {
            if (totalRegex.test(lines[i]) && !excludeRegex.test(lines[i])) {
                const amount = findNumber(i);
                if (amount) return amount;
            }
        }

        // Strategy 3: Fallback to Subtotal
        const subtotalRegex = /\bsubtotal\b/i;
        for (let i = lines.length - 1; i >= 0; i--) {
            if (subtotalRegex.test(lines[i])) {
                const amount = findNumber(i);
                if (amount) return amount;
            }
        }

        return null;
    }
};
