import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../theme';

interface LogoBrandProps {
    variant?: 'dark' | 'light';
    size?: 'large' | 'small';
    showTagline?: boolean;
}

const logoImage = require('../../assets/logo.png');

export const LogoBrand: React.FC<LogoBrandProps> = ({
    variant = 'dark',
    size = 'large',
    showTagline = true,
}) => {
    const logoWidth = size === 'large' ? 200 : 140;
    const logoHeight = size === 'large' ? 120 : 80;

    return (
        <View style={styles.container}>
            <Image
                source={logoImage}
                style={{ width: logoWidth, height: logoHeight }}
                resizeMode="contain"
            />
            {showTagline && (
                <Text style={[
                    styles.subtitle,
                    { color: variant === 'dark' ? colors.dark.textSecondary : colors.light.textSecondary }
                ]}>
                    Connect your wallet to continue
                </Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
    },
    subtitle: {
        fontSize: 16,
        marginTop: spacing.md,
    },
});
