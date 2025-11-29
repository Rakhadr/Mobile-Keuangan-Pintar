import AsyncStorage from '@react-native-async-storage/async-storage';
import { Transaction, User } from '../types';

const USER_KEY = '@keuangan_pintar:user';
const TRANSACTIONS_KEY = '@keuangan_pintar:transactions';

export const StorageService = {
    saveUser: async (user: User): Promise<void> => {
        try {
            await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
        } catch (e) {
            console.error('Failed to save user', e);
        }
    },

    getUser: async (): Promise<User | null> => {
        try {
            const jsonValue = await AsyncStorage.getItem(USER_KEY);
            return jsonValue != null ? JSON.parse(jsonValue) : null;
        } catch (e) {
            console.error('Failed to fetch user', e);
            return null;
        }
    },

    saveTransaction: async (transaction: Transaction): Promise<void> => {
        try {
            const existingTransactions = await StorageService.getTransactions();
            const newTransaction = { ...transaction, id: Date.now() }; // Simple ID generation
            const updatedTransactions = [newTransaction, ...existingTransactions];
            await AsyncStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(updatedTransactions));
        } catch (e) {
            console.error('Failed to save transaction', e);
        }
    },

    getTransactions: async (): Promise<Transaction[]> => {
        try {
            const jsonValue = await AsyncStorage.getItem(TRANSACTIONS_KEY);
            return jsonValue != null ? JSON.parse(jsonValue) : [];
        } catch (e) {
            console.error('Failed to fetch transactions', e);
            return [];
        }
    },

    clearAll: async (): Promise<void> => {
        try {
            await AsyncStorage.multiRemove([USER_KEY, TRANSACTIONS_KEY]);
        } catch (e) {
            console.error('Failed to clear storage', e);
        }
    },
};
