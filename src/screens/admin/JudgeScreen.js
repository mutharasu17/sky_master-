import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
    Animated,
    Easing,
    Dimensions,
    Vibration
} from 'react-native';
import { Timer, Eye, CircleCheck, Flame, ShieldAlert, Target } from 'lucide-react-native';
import { COLORS } from '../../constants/colors';
import { updateFlightStatus, logSighting } from '../../services/FirebaseService';

const { width } = Dimensions.get('window');

const JudgeScreen = () => {
    const [isRunning, setIsRunning] = useState(false);
    const [time, setTime] = useState(0);

    // Animation Values
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideUp = useRef(new Animated.Value(50)).current;

    useEffect(() => {
        // Entrance animation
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

    useEffect(() => {
        let interval;
        if (isRunning) {
            // Pulse animation for the timer
            Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.1,
                        duration: 500,
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 500,
                        useNativeDriver: true,
                    })
                ])
            ).start();

            interval = setInterval(() => {
                setTime((prev) => prev + 1);
            }, 1000);
        } else {
            pulseAnim.setValue(1);
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isRunning]);

    const formatTime = (seconds) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const handleStartStop = () => {
        Vibration.vibrate(50);
        setIsRunning(!isRunning);
    };

    const handleSighting = () => {
        Vibration.vibrate([0, 10, 50, 10]);
        logSighting('Bird-XH2', { latitude: 37.78825, longitude: -122.4324 });
        Alert.alert("Sighting Logged", "Target Bird XH2 position updated in real-time.");
    };

    const handleLanding = () => {
        Vibration.vibrate(100);
        setIsRunning(false);
        updateFlightStatus('Bird-XH2', 'Landed', time);
        Alert.alert("Landing Verified", `Race Completed\nFinal Time: ${formatTime(time)}`);
    };

    return (
        <View style={styles.container}>
            <Animated.View style={[styles.headerSection, { opacity: fadeAnim, transform: [{ translateY: slideUp }] }]}>
                <View style={styles.badge}>
                    <Flame size={14} color={COLORS.primary} />
                    <Text style={styles.badgeText}>ELITE LEVEL JUDGE</Text>
                </View>
                <Text style={styles.header}>Precision Tracker</Text>
                <View style={styles.targetInfo}>
                    <Target size={16} color={COLORS.textSecondary} />
                    <Text style={styles.subText}>Active Flight: <Text style={{ color: COLORS.textPrimary }}>Blue Bar (XH99)</Text></Text>
                </View>
            </Animated.View>

            <Animated.View style={[styles.timerContainer, { opacity: fadeAnim, transform: [{ scale: pulseAnim }] }]}>
                <View style={styles.glowRing} />
                <View style={styles.timerCircle}>
                    <Text style={styles.timerText}>
                        {formatTime(time).split(':').map((part, i) => (
                            <React.Fragment key={i}>
                                <Text style={styles.timerPart}>{part}</Text>
                                {i < 2 && <Text style={styles.timerSeparator}>:</Text>}
                            </React.Fragment>
                        ))}
                    </Text>
                </View>
            </Animated.View>

            <Animated.View style={[styles.controls, { opacity: fadeAnim, transform: [{ translateY: slideUp }] }]}>
                <TouchableOpacity
                    style={[styles.mainButton, isRunning && styles.mainButtonActive]}
                    onPress={handleStartStop}
                    activeOpacity={0.8}
                >
                    <View style={styles.buttonInner}>
                        <Timer color={isRunning ? COLORS.primary : COLORS.background} size={32} strokeWidth={2.5} />
                        <Text style={[styles.mainButtonText, isRunning && { color: COLORS.primary }]}>
                            {isRunning ? "MONITORING..." : "START SCAN"}
                        </Text>
                    </View>
                </TouchableOpacity>

                <View style={styles.row}>
                    <TouchableOpacity style={styles.actionButton} onPress={handleSighting}>
                        <View style={[styles.actionIconBg, { backgroundColor: 'rgba(255, 215, 0, 0.1)' }]}>
                            <Target color="#FFD700" size={24} />
                        </View>
                        <Text style={styles.actionText}>LOG TRACK</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionButton} onPress={handleLanding}>
                        <View style={[styles.actionIconBg, { backgroundColor: 'rgba(0, 224, 150, 0.1)' }]}>
                            <CircleCheck color={COLORS.primary} size={24} />
                        </View>
                        <Text style={styles.actionText}>VERIFY HIT</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.abortButton} onPress={() => Alert.alert("Abort", "Are you sure?")}>
                    <ShieldAlert size={16} color={COLORS.alert} />
                    <Text style={styles.abortText}>EMERGENCY ABORT</Text>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        padding: 25,
        paddingTop: 60,
    },
    headerSection: {
        alignItems: 'center',
        marginBottom: 40,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 224, 150, 0.1)',
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 20,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: 'rgba(0, 224, 150, 0.2)',
    },
    badgeText: {
        color: COLORS.primary,
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 1.5,
        marginLeft: 5,
    },
    header: {
        fontSize: 32,
        color: COLORS.textPrimary,
        fontWeight: '900',
        textAlign: 'center',
        letterSpacing: -0.5,
    },
    targetInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        gap: 6,
    },
    subText: {
        color: COLORS.textSecondary,
        fontSize: 14,
        fontWeight: '500',
    },
    timerContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 40,
    },
    glowRing: {
        position: 'absolute',
        width: 280,
        height: 280,
        borderRadius: 140,
        borderWidth: 1,
        borderColor: 'rgba(0, 224, 150, 0.15)',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 30,
    },
    timerCircle: {
        width: 250,
        height: 250,
        borderRadius: 125,
        backgroundColor: COLORS.surface,
        borderWidth: 4,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.4,
        shadowRadius: 20,
        elevation: 10,
    },
    timerText: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    timerPart: {
        fontSize: 52,
        color: COLORS.textPrimary,
        fontWeight: '900',
        fontVariant: ['tabular-nums'],
    },
    timerSeparator: {
        fontSize: 40,
        color: COLORS.primary,
        fontWeight: '900',
        marginHorizontal: 2,
    },
    controls: {
        gap: 20,
        marginBottom: 30,
    },
    mainButton: {
        backgroundColor: COLORS.textPrimary,
        borderRadius: 24,
        padding: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 8,
    },
    mainButtonActive: {
        backgroundColor: COLORS.surface,
        borderWidth: 2,
        borderColor: COLORS.primary,
    },
    buttonInner: {
        padding: 24,
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 15,
    },
    mainButtonText: {
        color: COLORS.background,
        fontSize: 22,
        fontWeight: '900',
        letterSpacing: 1,
    },
    row: {
        flexDirection: 'row',
        gap: 15,
    },
    actionButton: {
        flex: 1,
        backgroundColor: COLORS.surface,
        padding: 20,
        borderRadius: 24,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    actionIconBg: {
        width: 50,
        height: 50,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    actionText: {
        color: COLORS.textPrimary,
        fontWeight: '700',
        fontSize: 13,
        letterSpacing: 0.5,
    },
    abortButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
        gap: 8,
    },
    abortText: {
        color: COLORS.alert,
        fontSize: 11,
        fontWeight: '800',
        letterSpacing: 1,
    }
});

export default JudgeScreen;
