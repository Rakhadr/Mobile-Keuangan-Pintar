import { DefaultTheme } from 'react-native-paper';

export const theme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        primary: '#03AC0E', // Tokopedia Green
        accent: '#42b549',
        background: '#F0F3F7', // Light Gray Background
        surface: '#FFFFFF',
        text: '#212121', // Dark Gray Text
        error: '#D6001C',
        placeholder: '#9FA6B0',
        income: '#03AC0E',
        expense: '#E02954',
        savings: '#FF8B00',
        debt: '#9FA6B0',
        notification: '#E02954',
    },
    roundness: 8,
};
