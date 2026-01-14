import React from 'react';
import Svg, { Path, Circle, Defs, LinearGradient, Stop, G } from 'react-native-svg';

interface WhuupsLogoProps {
    size?: number;
    variant?: 'dark' | 'light';
}

export const WhuupsLogo: React.FC<WhuupsLogoProps> = ({ size = 100, variant = 'dark' }) => {
    const strokeColor = variant === 'dark' ? '#60a5fa' : '#3b82f6';
    const fillColor = variant === 'dark' ? '#1a1a3a' : '#d4d4f0';

    return (
        <Svg width={size} height={size * 0.8} viewBox="0 0 120 96">
            <Defs>
                <LinearGradient id="shakaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <Stop offset="0%" stopColor={strokeColor} stopOpacity="1" />
                    <Stop offset="100%" stopColor="#3b82f6" stopOpacity="1" />
                </LinearGradient>
            </Defs>
            {/* Shaka hand - simplified iconic shape */}
            <G transform="translate(20, 5)">
                {/* Thumb */}
                <Path
                    d="M10 45 Q5 35, 15 25 Q20 20, 25 25 L30 40"
                    stroke="url(#shakaGradient)"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                />
                {/* Palm */}
                <Path
                    d="M30 40 L35 55 Q40 65, 55 65 L70 60"
                    stroke="url(#shakaGradient)"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                />
                {/* Pinky finger */}
                <Path
                    d="M70 60 Q85 55, 85 40 Q85 25, 75 15"
                    stroke="url(#shakaGradient)"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                />
                {/* Middle fingers curled */}
                <Path
                    d="M35 55 Q38 48, 45 50 Q52 52, 50 60"
                    stroke="url(#shakaGradient)"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                />
                <Path
                    d="M45 52 Q50 45, 58 48 Q65 52, 62 60"
                    stroke="url(#shakaGradient)"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                />
            </G>
        </Svg>
    );
};
