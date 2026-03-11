import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Animated,
    Dimensions,
    FlatList
} from 'react-native';
import {
    LayoutDashboard,
    TrendingUp,
    Users,
    CircleAlert,
    ChevronRight,
    Plus,
    Activity,
    Zap
} from 'lucide-react-native';
import { COLORS } from '../../constants/colors';

const { width } = Dimensions.get('window');

const STATS = [
    { id: '1', label: 'Active Birds', value: '1,284', icon: Activity, color: COLORS.primary },
    { id: '2', label: 'Live Races', value: '3', icon: Zap, color: '#FFD700' },
    { id: '3', label: 'Total Users', value: '452', icon: Users, color: '#00CFFF' },
    { id: '4', label: 'Alerts', value: '12', icon: CircleAlert, color: COLORS.alert },
];

const DashboardScreen = () => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideUp = useRef(new Animated.Value(30)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.spring(slideUp, {
                toValue: 0,
                friction: 8,
                useNativeDriver: true,
            })
        ]).start();
    }, []);

    const renderStat = ({ item, index }) => (
        <Animated.View style={[
            styles.statCard,
            {
                opacity: fadeAnim,
                transform: [{ translateY: slideUp }],
                backgroundColor: 'rgba(30, 30, 30, 0.8)'
            }
        ]}>
            <View style={[styles.statIconContainer, { backgroundColor: `${item.color}15` }]}>
                <item.icon size={20} color={item.color} />
            </View>
            <Text style={styles.statValue}>{item.value}</Text>
            <Text style={styles.statLabel}>{item.label}</Text>
        </Animated.View>
    );

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
                    <View>
                        <Text style={styles.greeting}>Command Center</Text>
                        <Text style={styles.subGreeting}>System Status: <Text style={{ color: COLORS.primary }}>OPTIMAL</Text></Text>
                    </View>
                    <TouchableOpacity style={styles.addBtn}>
                        <Plus size={24} color={COLORS.background} />
                    </TouchableOpacity>
                </Animated.View>

                {/* Staggered Stats Grid */}
                <View style={styles.statsGrid}>
                    {STATS.map((stat, index) => (
                        <View key={stat.id} style={styles.statWrapper}>
                            {renderStat({ item: stat, index })}
                        </View>
                    ))}
                </View>

                <Animated.View style={[styles.section, { opacity: fadeAnim, transform: [{ translateY: slideUp }] }]}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Performance Analytics</Text>
                        <TrendingUp size={18} color={COLORS.primary} />
                    </View>
                    <View style={styles.chartPlaceholder}>
                        <View style={styles.chartBarRow}>
                            {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                                <View key={i} style={[styles.chartBar, { height: h }]} />
                            ))}
                        </View>
                        <View style={styles.chartLabels}>
                            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((l, i) => (
                                <Text key={i} style={styles.chartLabelText}>{l}</Text>
                            ))}
                        </View>
                    </View>
                </Animated.View>

                <Animated.View style={[styles.section, { opacity: fadeAnim, transform: [{ translateY: slideUp }] }]}>
                    <Text style={styles.sectionTitle}>Recent Activity</Text>
                    {[1, 2, 3].map((item) => (
                        <TouchableOpacity key={item} style={styles.activityItem}>
                            <View style={styles.activityDot} />
                            <View style={styles.activityContent}>
                                <Text style={styles.activityText}>New tournament "Coastal sprint" created by <Text style={{ color: COLORS.primary }}>Admin-01</Text></Text>
                                <Text style={styles.activityTime}>2 minutes ago</Text>
                            </View>
                            <ChevronRight size={16} color={COLORS.textSecondary} />
                        </TouchableOpacity>
                    ))}
                </Animated.View>

                <View style={{ height: 100 }} />
            </ScrollView>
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
        paddingHorizontal: 25,
        paddingTop: 60,
        paddingBottom: 30,
    },
    greeting: {
        fontSize: 28,
        fontWeight: '900',
        color: COLORS.textPrimary,
        letterSpacing: -0.5,
    },
    subGreeting: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: 4,
        fontWeight: '500',
    },
    addBtn: {
        backgroundColor: COLORS.primary,
        width: 50,
        height: 50,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 15,
        marginBottom: 30,
    },
    statWrapper: {
        width: '50%',
        padding: 10,
    },
    statCard: {
        padding: 20,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    statIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    statValue: {
        fontSize: 24,
        fontWeight: '900',
        color: COLORS.textPrimary,
    },
    statLabel: {
        fontSize: 12,
        color: COLORS.textSecondary,
        fontWeight: '600',
        marginTop: 4,
    },
    section: {
        paddingHorizontal: 25,
        marginBottom: 30,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: COLORS.textPrimary,
        marginBottom: 15,
    },
    chartPlaceholder: {
        backgroundColor: COLORS.surface,
        borderRadius: 24,
        padding: 25,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    chartBarRow: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        height: 100,
        marginBottom: 15,
    },
    chartBar: {
        width: 30,
        backgroundColor: COLORS.primary,
        borderRadius: 8,
        opacity: 0.8,
    },
    chartLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    chartLabelText: {
        color: COLORS.textSecondary,
        fontSize: 10,
        fontWeight: '700',
        width: 30,
        textAlign: 'center',
    },
    activityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        padding: 15,
        borderRadius: 20,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    activityDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.primary,
        marginRight: 15,
    },
    activityContent: {
        flex: 1,
        marginRight: 10,
    },
    activityText: {
        color: COLORS.textPrimary,
        fontSize: 13,
        lineHeight: 18,
    },
    activityTime: {
        color: COLORS.textSecondary,
        fontSize: 11,
        marginTop: 4,
    }
});

export default DashboardScreen;
