import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LogoBrand, ArrowLeftIcon, PrivyIcon } from '../components';
import { colors, spacing, gradients } from '../theme';
import type { RootStackParamList } from '../navigation';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

type LoginScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
};

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
    const handleLoginPress = () => {
        navigation.navigate('WalletConnect');
    };

    const handleRegisterPress = () => {
        navigation.navigate('WalletConnect');
    };

    const handleBackPress = () => {
        navigation.goBack();
    };

    return (
        <LinearGradient
            colors={gradients.dark}
            locations={[0.32, 1]}
            style={styles.container}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
        >
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            <View style={styles.header}>
                <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
                    <ArrowLeftIcon size={24} color={colors.white} />
                </TouchableOpacity>
                <TouchableOpacity onPress={handleRegisterPress}>
                    <Text style={styles.registerText}>Register</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.logoContainer}>
                <LogoBrand variant="dark" size="large" showTagline />
            </View>

            <View style={styles.spacer} />

            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    style={styles.loginButton}
                    onPress={handleLoginPress}
                    activeOpacity={0.85}
                >
                    <View style={styles.privyIconWrapper}>
                        <PrivyIcon size={20} />
                    </View>
                    <Text style={styles.loginButtonText}>Login via Privy</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.bottomSpacer} />

            <View style={styles.footer}>
                <Text style={styles.footerText}>
                    By continuing you agree to our{' '}
                    <Text style={styles.linkText}>terms of use</Text> &{'\n'}
                    <Text style={styles.linkText}>Privacy Policy</Text>
                </Text>
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: spacing.lg,
        paddingTop: 50,
        paddingBottom: spacing.md,
    },
    backButton: {
        padding: spacing.sm,
        marginLeft: -spacing.sm,
    },
    registerText: {
        color: colors.white,
        fontSize: 16,
        fontWeight: '500',
    },
    logoContainer: {
        alignItems: 'center',
        paddingTop: SCREEN_HEIGHT * 0.05,
    },
    spacer: {
        flex: 0.3,
    },
    buttonContainer: {
        paddingHorizontal: 20,
        alignItems: 'center',
    },
    loginButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.button.primary,
        borderRadius: 10,
        paddingVertical: 16,
        paddingHorizontal: 40,
        borderWidth: 1.5,
        borderColor: colors.button.border,
        shadowColor: colors.button.border,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 12,
        elevation: 10,
        minWidth: 280,
    },
    privyIconWrapper: {
        marginRight: spacing.md,
    },
    loginButtonText: {
        color: colors.button.text,
        fontSize: 17,
        fontWeight: '600',
    },
    bottomSpacer: {
        flex: 1,
    },
    footer: {
        paddingHorizontal: spacing.lg,
        paddingBottom: 40,
        alignItems: 'center',
    },
    footerText: {
        color: colors.dark.textSecondary,
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 22,
    },
    linkText: {
        textDecorationLine: 'underline',
    },
});
