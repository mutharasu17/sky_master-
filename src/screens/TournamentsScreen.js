import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Animated,
    Dimensions,
    ImageBackground
} from 'react-native';
import { Trophy, Users, Clock, ChevronRight, Activity } from 'lucide-react-native';
import { COLORS } from '../constants/colors';

const { width } = Dimensions.get('window');

const TOURNAMENTS = [
    {
        id: '1',
        title: 'Skyward Masters 2026',
        distance: '450km',
        participants: 124,
        status: 'LIVE',
        progress: 0.65,
        prize: '$5,000'
    },
    {
        id: '2',
        title: 'Falcon Peak Sprint',
        distance: '120km',
        participants: 45,
        status: 'UPCOMING',
        progress: 0,
        prize: '$1,200',
        startTime: 'In 2h 45m'
    },
    {
        id: '3',
        title: 'Coastal Endurance',
        distance: '800km',
        participants: 89,
        status: 'UPCOMING',
        progress: 0,
        prize: '$10,000',
        startTime: 'Tomorrow'
    }
];

const TournamentCard = ({ item, index }) => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(30)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 600,
                delay: index * 150,
                useNativeDriver: true,
            }),
            Animated.spring(slideAnim, {
                toValue: 0,
                delay: index * 150,
                friction: 8,
                useNativeDriver: true,
            })
        ]).start();
    }, []);

    return (
        <Animated.View style={[styles.card, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
            <View style={styles.cardHeader}>
                <View>
                    <Text style={styles.tournamentTitle}>{item.title}</Text>
                    <View style={styles.badgeRow}>
                        <View style={[styles.statusBadge, { backgroundColor: item.status === 'LIVE' ? 'rgba(0, 224, 150, 0.15)' : 'rgba(255, 255, 255, 0.05)' }]}>
                            <View style={[styles.statusDot, { backgroundColor: item.status === 'LIVE' ? COLORS.primary : COLORS.textSecondary }]} />
                            <Text style={[styles.statusText, { color: item.status === 'LIVE' ? COLORS.primary : COLORS.textSecondary }]}>{item.status}</Text>
                        </View>
                        <Text style={styles.distanceText}>{item.distance}</Text>
                    </View>
                </View>
                <TouchableOpacity style={styles.detailsBtn}>
                    <ChevronRight color={COLORS.textSecondary} size={20} />
                </TouchableOpacity>
            </View>

            {item.status === 'LIVE' && (
                <View style={styles.progressSection}>
                    <View style={styles.progressInfo}>
                        <Text style={styles.progressLabel}>Race Completion</Text>
                        <Text style={styles.progressValue}>{Math.round(item.progress * 100)}%</Text>
                    </View>
                    <View style={styles.progressBarBg}>
                        <View style={[styles.progressBarFill, { width: `${item.progress * 100}%` }]} />
                    </View>
                </View>
            )}

            <View style={styles.cardFooter}>
                <View style={styles.footerItem}>
                    <Users size={16} color={COLORS.textSecondary} />
                    <Text style={styles.footerText}>{item.participants}</Text>
                </View>
                <View style={styles.footerItem}>
                    <Trophy size={16} color="#FFD700" />
                    <Text style={styles.footerText}>{item.prize}</Text>
                </View>
                {item.startTime && (
                    <View style={styles.footerItem}>
                        <Clock size={16} color={COLORS.textSecondary} />
                        <Text style={styles.footerText}>{item.startTime}</Text>
                    </View>
                )}
            </View>
        </Animated.View>
    );
};

const TournamentsScreen = () => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Tournaments</Text>
                <TouchableOpacity style={styles.createBtn}>
                    <Activity size={20} color={COLORS.background} />
                    <Text style={styles.createBtnText}>New League</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={TOURNAMENTS}
                keyExtractor={item => item.id}
                renderItem={({ item, index }) => <TournamentCard item={item} index={index} />}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: COLORS.textPrimary,
    },
    createBtn: {
        backgroundColor: COLORS.primary,
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 12,
        gap: 8,
    },
    createBtnText: {
        color: COLORS.background,
        fontWeight: '800',
        fontSize: 14,
    },
    listContent: {
        padding: 20,
        paddingTop: 10,
    },
    card: {
        backgroundColor: COLORS.surface,
        borderRadius: 24,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255, 0.05)',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 15,
        elevation: 5,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    tournamentTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginBottom: 8,
    },
    badgeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 12,
        gap: 6,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    statusText: {
        fontSize: 11,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
    distanceText: {
        color: COLORS.textSecondary,
        fontSize: 13,
        fontWeight: '500',
    },
    detailsBtn: {
        backgroundColor: 'rgba(255,255,255, 0.05)',
        padding: 8,
        borderRadius: 12,
    },
    progressSection: {
        marginTop: 20,
    },
    progressInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    progressLabel: {
        color: COLORS.textSecondary,
        fontSize: 12,
        fontWeight: '600',
    },
    progressValue: {
        color: COLORS.primary,
        fontSize: 12,
        fontWeight: '800',
    },
    progressBarBg: {
        height: 6,
        backgroundColor: 'rgba(255,255,255, 0.05)',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: COLORS.primary,
        borderRadius: 3,
    },
    cardFooter: {
        flexDirection: 'row',
        marginTop: 20,
        paddingTop: 15,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255, 0.05)',
        gap: 20,
    },
    footerItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    footerText: {
        color: COLORS.textSecondary,
        fontSize: 13,
        fontWeight: '600',
    }
});

export default TournamentsScreen;
