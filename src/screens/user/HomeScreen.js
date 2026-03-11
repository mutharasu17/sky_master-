import React, { useEffect, useRef, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
    FlatList,
    SafeAreaView,
    StatusBar,
    Platform,
    Animated as RNAnimated // Using standard RN Animated to avoid Reanimated/Worklets version conflicts
} from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { LinearGradient } from 'expo-linear-gradient';
import { Search, Bell, Trophy, Navigation, Wind, Home } from 'lucide-react-native';
import { COLORS } from '../../constants/colors';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.8;
const SPACING = 10;
const ITEM_SIZE = CARD_WIDTH + SPACING * 2;

// Custom Pulsing Marker using standard Animated
const PulsingMarker = ({ active }) => {
    const pulseAnim = useRef(new RNAnimated.Value(0)).current;

    useEffect(() => {
        if (active) {
            RNAnimated.loop(
                RNAnimated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 2000,
                    useNativeDriver: true,
                })
            ).start();
        } else {
            pulseAnim.setValue(0);
        }
    }, [active]);

    const scale = pulseAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 3],
    });

    const opacity = pulseAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.7, 0],
    });

    if (!active) {
        return (
            <View style={styles.restingMarker}>
                <Home size={16} color={COLORS.textSecondary} />
            </View>
        );
    }

    return (
        <View style={styles.markerContainer}>
            <RNAnimated.View
                style={[
                    styles.pulseCircle,
                    {
                        transform: [{ scale }],
                        opacity
                    }
                ]}
            />
            <View style={styles.activeDot} />
        </View>
    );
};

const HomeScreen = () => {
    const mapRef = useRef(null);
    const flatListRef = useRef(null);

    // Lofts Data
    const lofts = [
        { id: 1, title: 'Loft SkyKing', lat: 37.78825, lng: -122.4324, pigeons: 24, status: 'Active' },
        { id: 2, title: 'Tumbler Base', lat: 37.78725, lng: -122.4344, pigeons: 12, status: 'Resting' },
        { id: 3, title: 'Falcon Watch', lat: 37.78925, lng: -122.4304, pigeons: 45, status: 'Resting' },
    ];

    const onScroll = (event) => {
        const index = Math.round(event.nativeEvent.contentOffset.x / ITEM_SIZE);
        const loft = lofts[index];
        if (loft && mapRef.current) {
            mapRef.current.animateToRegion({
                latitude: loft.lat,
                longitude: loft.lng,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
            }, 1000);
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <MapView
                ref={mapRef}
                style={styles.map}
                provider={PROVIDER_DEFAULT}
                initialRegion={{
                    latitude: 37.78825,
                    longitude: -122.4324,
                    latitudeDelta: 0.02,
                    longitudeDelta: 0.02,
                }}
                customMapStyle={mapStyle}
            >
                {lofts.map(loft => (
                    <Marker
                        key={loft.id}
                        coordinate={{ latitude: loft.lat, longitude: loft.lng }}
                        title={loft.title}
                    >
                        <PulsingMarker active={loft.status === 'Active'} />
                    </Marker>
                ))}
            </MapView>

            {/* Header with Gradient Backdrop */}
            <View style={styles.headerContainer}>
                <LinearGradient
                    colors={['rgba(0,0,0,0.95)', 'rgba(0,0,0,0.7)', 'transparent']}
                    style={styles.headerGradient}
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 1 }}
                />
                <SafeAreaView>
                    <View style={styles.headerContent}>
                        <View>
                            <Text style={styles.headerTitle}>SkyMaster Live</Text>
                            <Text style={styles.headerSubtitle}>Welcome back, Captain</Text>
                        </View>
                        <View style={styles.headerIcons}>
                            <TouchableOpacity style={styles.iconBtn}>
                                <Search color="white" size={20} />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.iconBtn}>
                                <Bell color="white" size={20} />
                                <View style={styles.badge} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Glassmorphic Status Bar */}
                    <View style={styles.glassStats}>
                        <View style={styles.statItem}>
                            <Trophy size={18} color={COLORS.primary} />
                            <View style={styles.statText}>
                                <Text style={styles.statVal}>2</Text>
                                <Text style={styles.statLab}>Active</Text>
                            </View>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.statItem}>
                            <Navigation size={18} color="#FFD700" />
                            <View style={styles.statText}>
                                <Text style={styles.statVal}>4</Text>
                                <Text style={styles.statLab}>Birds</Text>
                            </View>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.statItem}>
                            <Wind size={18} color="#00CFFF" />
                            <View style={styles.statText}>
                                <Text style={styles.statVal}>12 km/h</Text>
                                <Text style={styles.statLab}>NE Wind</Text>
                            </View>
                        </View>
                    </View>
                </SafeAreaView>
            </View>

            {/* Horizontal Loft Carousel */}
            <View style={styles.bottomCarousel}>
                <Text style={styles.carouselTitle}>Nearby Lofts</Text>
                <FlatList
                    ref={flatListRef}
                    data={lofts}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    snapToInterval={ITEM_SIZE}
                    decelerationRate="fast"
                    contentContainerStyle={styles.carouselList}
                    onMomentumScrollEnd={onScroll}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            activeOpacity={0.9}
                            style={styles.card}
                            onPress={() => {
                                mapRef.current.animateToRegion({
                                    latitude: item.lat,
                                    longitude: item.lng,
                                    latitudeDelta: 0.01,
                                    longitudeDelta: 0.01,
                                }, 1000);
                            }}
                        >
                            <View style={styles.cardInfo}>
                                <Text style={styles.cardTitle}>{item.title}</Text>
                                <Text style={[
                                    styles.cardStatus,
                                    { color: item.status === 'Active' ? COLORS.primary : COLORS.textSecondary }
                                ]}>
                                    {item.status}
                                </Text>
                            </View>
                            <View style={styles.cardBirds}>
                                <Text style={styles.birdCount}>{item.pigeons}</Text>
                                <Text style={styles.birdLabel}>Birds</Text>
                            </View>
                        </TouchableOpacity>
                    )}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    map: {
        flex: 1,
    },
    headerContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10,
    },
    headerGradient: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 250,
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'android' ? 45 : 10,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '900',
        color: '#FFF',
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: COLORS.primary,
        fontWeight: '600',
        marginTop: -4,
    },
    headerIcons: {
        flexDirection: 'row',
        gap: 12,
    },
    iconBtn: {
        backgroundColor: 'rgba(255,255,255,0.12)',
        padding: 10,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    badge: {
        position: 'absolute',
        top: 10,
        right: 10,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.alert,
        borderWidth: 1.5,
        borderColor: '#000',
    },
    glassStats: {
        flexDirection: 'row',
        marginHorizontal: 20,
        marginTop: 25,
        padding: 18,
        borderRadius: 24,
        backgroundColor: 'rgba(25, 25, 25, 0.85)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
        alignItems: 'center',
        justifyContent: 'space-around',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 15,
        elevation: 10,
    },
    statItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    statText: {
        justifyContent: 'center',
    },
    statVal: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '800',
    },
    statLab: {
        color: COLORS.textSecondary,
        fontSize: 10,
        textTransform: 'uppercase',
        letterSpacing: 0.8,
        fontWeight: '700',
    },
    divider: {
        width: 1,
        height: 30,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    bottomCarousel: {
        position: 'absolute',
        bottom: 50,
        left: 0,
        right: 0,
    },
    carouselTitle: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: '800',
        marginLeft: 20,
        marginBottom: 15,
        textShadowColor: 'rgba(0,0,0,0.8)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    carouselList: {
        paddingHorizontal: SPACING,
    },
    card: {
        width: CARD_WIDTH,
        marginHorizontal: SPACING,
        backgroundColor: 'rgba(18, 18, 18, 0.95)',
        borderRadius: 28,
        padding: 22,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.12)',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.4,
        shadowRadius: 20,
        elevation: 15,
    },
    cardInfo: {
        gap: 6,
    },
    cardTitle: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    cardStatus: {
        fontSize: 14,
        fontWeight: '700',
    },
    cardBirds: {
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.08)',
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 18,
    },
    birdCount: {
        color: COLORS.primary,
        fontSize: 22,
        fontWeight: '900',
    },
    birdLabel: {
        color: COLORS.textSecondary,
        fontSize: 11,
        fontWeight: '800',
        marginTop: -2,
    },
    markerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 50,
        height: 50,
    },
    pulseCircle: {
        position: 'absolute',
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: COLORS.primary,
    },
    activeDot: {
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: COLORS.primary,
        borderWidth: 2.5,
        borderColor: 'white',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 5,
        elevation: 5,
    },
    restingMarker: {
        backgroundColor: 'rgba(35, 35, 35, 0.95)',
        padding: 10,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.15)',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 8,
    }
});

const mapStyle = [
    { elementType: "geometry", stylers: [{ color: "#1a1a1a" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#1a1a1a" }] },
    { featureType: "administrative", elementType: "geometry", stylers: [{ color: "#333333" }] },
    { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
    { featureType: "road", elementType: "geometry.fill", stylers: [{ color: "#2c2c2c" }] },
    { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#8a8a8a" }] },
    { featureType: "water", elementType: "geometry", stylers: [{ color: "#000000" }] }
];

export default HomeScreen;
