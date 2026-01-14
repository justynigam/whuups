import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    ScrollView,
    Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { colors, spacing, borderRadius, gradients } from '../theme';
import type { RootStackParamList } from '../navigation';

type HomeScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

const SearchIcon: React.FC<{ size?: number; color?: string }> = ({ size = 24, color = '#fff' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx="11" cy="11" r="7" stroke={color} strokeWidth="2" />
        <Path d="M16 16L20 20" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </Svg>
);

const BellIcon: React.FC<{ size?: number; color?: string }> = ({ size = 24, color = '#fff' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <Path d="M13.73 21a2 2 0 01-3.46 0" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </Svg>
);

const HeartIcon: React.FC<{ size?: number; color?: string }> = ({ size = 20, color = '#fff' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke={color} strokeWidth="2" />
    </Svg>
);

const CommentIcon: React.FC<{ size?: number; color?: string }> = ({ size = 20, color = '#fff' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" stroke={color} strokeWidth="2" />
    </Svg>
);

const ShareIcon: React.FC<{ size?: number; color?: string }> = ({ size = 20, color = '#fff' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const TalksIcon: React.FC<{ size?: number; color?: string; active?: boolean }> = ({ size = 24, color = '#fff', active }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={active ? color : 'none'}>
        <Path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke={color} strokeWidth="2" />
    </Svg>
);

const FlipsIcon: React.FC<{ size?: number; color?: string }> = ({ size = 24, color = '#fff' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Rect x="3" y="3" width="7" height="7" stroke={color} strokeWidth="2" />
        <Rect x="14" y="3" width="7" height="7" stroke={color} strokeWidth="2" />
        <Rect x="3" y="14" width="7" height="7" stroke={color} strokeWidth="2" />
        <Rect x="14" y="14" width="7" height="7" stroke={color} strokeWidth="2" />
    </Svg>
);

const NetworkIcon: React.FC<{ size?: number; color?: string }> = ({ size = 24, color = '#fff' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
);

const ChatIcon: React.FC<{ size?: number; color?: string }> = ({ size = 24, color = '#fff' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" stroke={color} strokeWidth="2" />
    </Svg>
);

interface PostData {
    id: string;
    author: string;
    time: string;
    followers: string;
    content: string;
    hashtags: string;
    hasImage: boolean;
    likes: number;
    comments: number;
    verified: boolean;
}

const SAMPLE_POSTS: PostData[] = [
    {
        id: '1',
        author: 'Future Stars Cricket League',
        time: '1 min ago',
        followers: '500',
        content: '🏏Where tomorrow\'s cricket legends take their first swing! Join the league that empowers young talent to shine on the biggest stage.',
        hashtags: '#🏏FutureStarsCricket #⭐NextGenChampions #🔥PlayBold #💪DreamBig #YoungTalent',
        hasImage: true,
        likes: 0,
        comments: 0,
        verified: true,
    },
    {
        id: '2',
        author: 'Olivia Grace',
        time: '1 min ago',
        followers: '',
        content: '🏏Where tomorrow\'s cricket legends take their first swing! Join the league that empowers young talent to shine on the biggest stage.',
        hashtags: '#🏏FutureStarsCricket #⭐NextGenChampions #🔥PlayBold #💪DreamBig #YoungTalent',
        hasImage: false,
        likes: 0,
        comments: 0,
        verified: true,
    },
];

const ClockIcon: React.FC<{ size?: number; color?: string }> = ({ size = 14, color = '#888' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" />
        <Path d="M12 6v6l4 2" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </Svg>
);

const PeopleIcon: React.FC<{ size?: number; color?: string }> = ({ size = 14, color = '#888' }) => (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <Circle cx="9" cy="7" r="4" stroke={color} strokeWidth="2" />
        <Path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </Svg>
);

const PostCard: React.FC<{ post: PostData }> = ({ post }) => (
    <View style={styles.postCard}>
        <View style={styles.postHeader}>
            <LinearGradient
                colors={['#ff6b6b', '#4ecdc4', '#45b7d1']}
                style={styles.avatar}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <Text style={styles.avatarEmoji}>🏏</Text>
            </LinearGradient>
            <View style={styles.postInfo}>
                <View style={styles.authorRow}>
                    <Text style={styles.authorName} numberOfLines={1}>{post.author}</Text>
                    {post.verified && (
                        <View style={styles.verifiedBadge}>
                            <Svg width={12} height={12} viewBox="0 0 24 24" fill="#3b82f6">
                                <Path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                <Circle cx="12" cy="12" r="10" fill="#3b82f6" />
                                <Path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </Svg>
                        </View>
                    )}
                </View>
                <View style={styles.metaRow}>
                    <ClockIcon size={12} color="#888" />
                    <Text style={styles.metaText}>{post.time}</Text>
                    {post.followers && (
                        <>
                            <PeopleIcon size={12} color="#888" />
                            <Text style={styles.metaText}>{post.followers}</Text>
                        </>
                    )}
                </View>
            </View>
            <TouchableOpacity style={styles.followButton}>
                <Text style={styles.followButtonText}>Follow</Text>
            </TouchableOpacity>
        </View>

        <Text style={styles.postContent}>{post.content}</Text>
        <Text style={styles.postHashtags}>{post.hashtags}</Text>

        {post.hasImage && (
            <View style={styles.postImageContainer}>
                <LinearGradient colors={['#1a1a4a', '#4a2060']} style={styles.postImagePlaceholder}>
                    <Text style={styles.placeholderText}>🏏</Text>
                </LinearGradient>
            </View>
        )}

        <View style={styles.engagementRow}>
            <TouchableOpacity style={styles.engagementButton}>
                <HeartIcon size={18} color="#888" />
                <Text style={styles.engagementText}>{post.likes}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.engagementButton}>
                <CommentIcon size={18} color="#888" />
                <Text style={styles.engagementText}>{post.comments}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.engagementButton}>
                <ShareIcon size={18} color="#888" />
            </TouchableOpacity>
        </View>
    </View>
);

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
    const [activeTab, setActiveTab] = React.useState('talks');

    const handleLogout = () => {
        navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
    };

    return (
        <LinearGradient colors={gradients.dark} style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            <View style={styles.header}>
                <Image
                    source={require('../../assets/homelogo.png')}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <View style={styles.headerActions}>
                    <TouchableOpacity style={styles.headerButton}>
                        <SearchIcon size={22} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.headerButton}>
                        <BellIcon size={22} color="#fff" />
                        <View style={styles.notificationBadge}>
                            <Text style={styles.badgeText}>12</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView style={styles.feed} showsVerticalScrollIndicator={false}>
                {SAMPLE_POSTS.map((post) => (
                    <PostCard key={post.id} post={post} />
                ))}
                <View style={styles.feedBottom} />
            </ScrollView>

            <TouchableOpacity style={styles.fab}>
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>

            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('talks')}>
                    <Image
                        source={require('../../assets/container.png')}
                        style={[styles.navIcon, activeTab === 'talks' && styles.navIconActive]}
                    />
                    <Text style={[styles.navText, activeTab === 'talks' && styles.navTextActive]}>Talks</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('flips')}>
                    <Image
                        source={require('../../assets/Vector.png')}
                        style={[styles.navIcon, activeTab === 'flips' && styles.navIconActive]}
                    />
                    <Text style={[styles.navText, activeTab === 'flips' && styles.navTextActive]}>Flips</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('network')}>
                    <Image
                        source={require('../../assets/network.png')}
                        style={[styles.navIcon, activeTab === 'network' && styles.navIconActive]}
                    />
                    <Text style={[styles.navText, activeTab === 'network' && styles.navTextActive]}>Network</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('chat')}>
                    <Image
                        source={require('../../assets/chat.png')}
                        style={[styles.navIcon, activeTab === 'chat' && styles.navIconActive]}
                    />
                    <Text style={[styles.navText, activeTab === 'chat' && styles.navTextActive]}>Chat</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={handleLogout}>
                    <Image
                        source={require('../../assets/navdownprofile.png')}
                        style={styles.navProfileIcon}
                    />
                    <Text style={styles.navText}>Profile</Text>
                </TouchableOpacity>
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
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 50,
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.md,
    },
    logo: {
        width: 120,
        height: 40,
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
    },
    headerButton: {
        position: 'relative',
        padding: spacing.xs,
    },
    notificationBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: '#3b82f6',
        borderRadius: 10,
        minWidth: 18,
        height: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },
    badgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '600',
    },
    feed: {
        flex: 1,
        paddingHorizontal: spacing.md,
    },
    feedBottom: {
        height: 100,
    },
    postCard: {
        marginBottom: spacing.lg,
    },
    postHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: spacing.sm,
    },
    avatarEmoji: {
        fontSize: 24,
    },
    avatarText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
    postInfo: {
        flex: 1,
    },
    authorRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    authorName: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
        maxWidth: 180,
    },
    verifiedBadge: {
        marginLeft: 4,
    },
    verifiedText: {
        color: '#fff',
        fontSize: 10,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 2,
    },
    metaText: {
        color: '#888',
        fontSize: 12,
        marginRight: 8,
    },
    followButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#3b82f6',
        paddingVertical: 6,
        paddingHorizontal: 16,
        borderRadius: 20,
    },
    followButtonText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '500',
    },
    postContent: {
        color: '#fff',
        fontSize: 15,
        lineHeight: 22,
        marginBottom: spacing.xs,
    },
    postHashtags: {
        color: '#3b82f6',
        fontSize: 14,
        marginBottom: spacing.md,
    },
    postImageContainer: {
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        marginBottom: spacing.md,
    },
    postImagePlaceholder: {
        width: '100%',
        height: 200,
        alignItems: 'center',
        justifyContent: 'center',
    },
    placeholderText: {
        fontSize: 48,
    },
    engagementRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.lg,
    },
    engagementButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
    },
    engagementText: {
        color: '#888',
        fontSize: 14,
    },
    fab: {
        position: 'absolute',
        right: spacing.lg,
        bottom: 100,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#3b82f6',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 8,
        shadowColor: '#3b82f6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
    },
    fabText: {
        color: '#fff',
        fontSize: 28,
        fontWeight: '400',
        marginTop: -2,
    },
    bottomNav: {
        flexDirection: 'row',
        backgroundColor: '#0a0a2a',
        paddingTop: spacing.md,
        paddingBottom: 30,
        paddingHorizontal: spacing.md,
        borderTopWidth: 1,
        borderTopColor: '#1a1a4a',
    },
    navItem: {
        flex: 1,
        alignItems: 'center',
        gap: 4,
    },
    navText: {
        color: '#888',
        fontSize: 11,
    },
    navTextActive: {
        color: '#3b82f6',
    },
    profileAvatar: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#3b82f6',
        alignItems: 'center',
        justifyContent: 'center',
    },
    profileAvatarText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
    navIcon: {
        width: 24,
        height: 24,
        tintColor: '#888',
    },
    navIconActive: {
        tintColor: '#3b82f6',
    },
    navProfileIcon: {
        width: 28,
        height: 28,
        borderRadius: 14,
    },
});
