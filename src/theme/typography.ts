import { StyleSheet } from 'react-native';

export const typography = StyleSheet.create({
    h1: { fontSize: 32, fontWeight: '700', letterSpacing: 1 },
    h2: { fontSize: 24, fontWeight: '600' },
    h3: { fontSize: 18, fontWeight: '600' },
    body: { fontSize: 16, fontWeight: '400' },
    bodySmall: { fontSize: 14, fontWeight: '400' },
    caption: { fontSize: 12, fontWeight: '400' },
    button: { fontSize: 16, fontWeight: '600' },
});

export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

export const borderRadius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
};
