import React from 'react';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

interface IconProps {
    size?: number;
    color?: string;
}

export const ArrowLeftIcon: React.FC<IconProps> = ({ size = 24, color = '#000' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M19 12H5M12 19l-7-7 7-7" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

export const ChevronRightIcon: React.FC<IconProps> = ({ size = 24, color = '#000' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M9 18l6-6-6-6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

export const WalletIcon: React.FC<IconProps> = ({ size = 24, color = '#000' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M21 12V7H7a2 2 0 01-2-2V4a2 2 0 012-2h11a2 2 0 012 2v3M3 11v8a2 2 0 002 2h14a2 2 0 002-2v-1" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <Circle cx="18" cy="14" r="2" fill={color} />
    </Svg>
);

export const MetaMaskIcon: React.FC<IconProps> = ({ size = 24 }) => (
    <Svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <Rect width="40" height="40" rx="8" fill="#F5841F" />
        <Path d="M28 12L22 17l1.5-4L28 12z" fill="#E17726" stroke="#E17726" strokeWidth="0.5" />
        <Path d="M12 12l6 5-1.5-4L12 12z" fill="#E27625" stroke="#E27625" strokeWidth="0.5" />
        <Path d="M26 23l-2 4.5 5.5-1.5L31 23h-5z" fill="#E27625" stroke="#E27625" strokeWidth="0.5" />
        <Path d="M9 23l1.5 3 5.5 1.5-2-4.5H9z" fill="#E27625" stroke="#E27625" strokeWidth="0.5" />
        <Path d="M16 18l-1.5 2.5 4.5.5-.5-5-2.5 2z" fill="#E27625" stroke="#E27625" strokeWidth="0.5" />
        <Path d="M24 18l-2.5-2-.5 5 4.5-.5L24 18z" fill="#E27625" stroke="#E27625" strokeWidth="0.5" />
        <Path d="M16 27.5l3-1.5-2.5-2-.5 3.5z" fill="#E27625" stroke="#E27625" strokeWidth="0.5" />
        <Path d="M21 26l3 1.5-.5-3.5-2.5 2z" fill="#E27625" stroke="#E27625" strokeWidth="0.5" />
    </Svg>
);

export const CoinbaseIcon: React.FC<IconProps> = ({ size = 24 }) => (
    <Svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <Rect width="40" height="40" rx="8" fill="#0052FF" />
        <Circle cx="20" cy="20" r="12" fill="#0052FF" />
        <Circle cx="20" cy="20" r="8" fill="#fff" />
        <Rect x="16" y="16" width="8" height="8" rx="2" fill="#0052FF" />
    </Svg>
);

export const BaseIcon: React.FC<IconProps> = ({ size = 24 }) => (
    <Svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <Rect width="40" height="40" rx="8" fill="#0052FF" />
        <Circle cx="20" cy="20" r="12" fill="#0052FF" stroke="#fff" strokeWidth="2" />
        <Path d="M20 12v16M12 20h16" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </Svg>
);

export const PrivyIcon: React.FC<IconProps> = ({ size = 24 }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="10" fill="#1a1a2e" />
        <Circle cx="12" cy="12" r="4" fill="#fff" />
    </Svg>
);
