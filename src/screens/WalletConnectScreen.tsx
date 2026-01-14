import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    ScrollView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
    LogoBrand,
    ArrowLeftIcon,
    ChevronRightIcon,
    MetaMaskIcon,
    CoinbaseIcon,
    BaseIcon,
    WalletIcon,
    PrivyIcon,
} from '../components';
import { colors, spacing, borderRadius } from '../theme';
import type { RootStackParamList } from '../navigation';

type WalletConnectScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'WalletConnect'>;
};

interface WalletOption {
    id: string;
    name: string;
    icon: React.ReactNode;
    hasArrow?: boolean;
}

const walletOptions: WalletOption[] = [
    { id: 'metamask', name: 'MetaMask', icon: <MetaMaskIcon size={40} /> },
    { id: 'coinbase', name: 'Coinbase Wallet', icon: <CoinbaseIcon size={40} /> },
    { id: 'base', name: 'Base', icon: <BaseIcon size={40} /> },
    { id: 'other', name: 'Other wallets', icon: <WalletIcon size={40} color="#6b6b8a" />, hasArrow: true },
];

export const WalletConnectScreen: React.FC<WalletConnectScreenProps> = ({ navigation }) => {
    const handleBackPress = () => {
        navigation.goBack();
    };

    const handleWalletPress = (walletId: string) => {
        navigation.navigate('Home');
    };

    const handlePasskeyPress = () => {
        navigation.navigate('Home');
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.light.background} />

            <View style={styles.header}>
                <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
                    <ArrowLeftIcon size={24} color={colors.light.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Log in or sign up</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.logoContainer}>
                    <LogoBrand variant="light" size="small" showTagline />
                </View>

                <View style={styles.walletsContainer}>
                    {walletOptions.map((wallet) => (
                        <TouchableOpacity
                            key={wallet.id}
                            style={styles.walletButton}
                            onPress={() => handleWalletPress(wallet.id)}
                            activeOpacity={0.7}
                        >
                            <View style={styles.walletIconContainer}>{wallet.icon}</View>
                            <Text style={styles.walletName}>{wallet.name}</Text>
                            {wallet.hasArrow && (
                                <View style={styles.arrowContainer}>
                                    <ChevronRightIcon size={24} color={colors.light.text} />
                                </View>
                            )}
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity onPress={handlePasskeyPress} style={styles.passkeyButton}>
                    <Text style={styles.passkeyText}>I have a passkey</Text>
                </TouchableOpacity>

                <View style={styles.privyBadge}>
                    <Text style={styles.protectedText}>Protected by</Text>
                    <PrivyIcon size={18} />
                    <Text style={styles.privyText}>privy</Text>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <Text style={styles.footerText}>
                    By continuing you agree to our{' '}
                    <Text style={styles.linkText}>terms of use</Text> &{'\n'}
                    <Text style={styles.linkText}>Privacy Policy</Text>
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.light.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: spacing.lg,
        paddingTop: 50,
        paddingBottom: spacing.md,
    },
    backButton: {
        padding: spacing.sm,
        marginLeft: -spacing.sm,
    },
    headerTitle: {
        flex: 1,
        textAlign: 'center',
        fontSize: 16,
        fontWeight: '500',
        color: colors.light.text,
        marginLeft: -40,
    },
    headerSpacer: {
        width: 40,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: spacing.lg,
    },
    logoContainer: {
        alignItems: 'center',
        marginTop: spacing.md,
        marginBottom: spacing.xl,
    },
    walletsContainer: {
        gap: spacing.md,
    },
    walletButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.light.cardBackground,
        borderRadius: borderRadius.lg,
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.lg,
        borderWidth: 1,
        borderColor: colors.light.cardBorder,
    },
    walletIconContainer: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },
    walletName: {
        flex: 1,
        fontSize: 16,
        fontWeight: '500',
        color: colors.light.text,
        marginLeft: spacing.md,
    },
    arrowContainer: {
        marginLeft: spacing.sm,
    },
    passkeyButton: {
        alignItems: 'center',
        paddingVertical: spacing.xl,
    },
    passkeyText: {
        fontSize: 14,
        color: colors.light.textSecondary,
    },
    privyBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.xs,
    },
    protectedText: {
        fontSize: 14,
        color: colors.light.textSecondary,
    },
    privyText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.light.text,
    },
    footer: {
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.xl,
        alignItems: 'center',
    },
    footerText: {
        color: colors.light.textSecondary,
        fontSize: 13,
        textAlign: 'center',
        lineHeight: 20,
    },
    linkText: {
        textDecorationLine: 'underline',
    },
});
