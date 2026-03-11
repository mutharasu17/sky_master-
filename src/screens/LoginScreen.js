import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    Animated,
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    Easing
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../constants/colors';
import { Mail, Lock, ArrowRight, ShieldCheck, Bird } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

// Custom Soaring Bird Animation (Lottie-style but native)
const BirdLoader = () => {
    const floatAnim = useRef(new Animated.Value(0)).current;
    const tiltAnim = useRef(new Animated.Value(0)).current;
    const streakAnim1 = useRef(new Animated.Value(0)).current;
    const streakAnim2 = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Soaring movement
        Animated.loop(
            Animated.sequence([
                Animated.timing(floatAnim, {
                    toValue: -15,
                    duration: 1500,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: true,
                }),
                Animated.timing(floatAnim, {
                    toValue: 0,
                    duration: 1500,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: true,
                })
            ])
        ).start();

        // Subtle Tilt
        Animated.loop(
            Animated.sequence([
                Animated.timing(tiltAnim, {
                    toValue: 1,
                    duration: 2000,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: true,
                }),
                Animated.timing(tiltAnim, {
                    toValue: -1,
                    duration: 2000,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: true,
                })
            ])
        ).start();

        // Wind Streaks
        const runStreak = (val, delay) => {
            val.setValue(0);
            Animated.loop(
                Animated.timing(val, {
                    toValue: 1,
                    duration: 1000,
                    delay,
                    easing: Easing.linear,
                    useNativeDriver: true,
                })
            ).start();
        };

        runStreak(streakAnim1, 0);
        runStreak(streakAnim2, 500);
    }, []);

    const rotation = tiltAnim.interpolate({
        inputRange: [-1, 1],
        outputRange: ['-5deg', '5deg']
    });

    const streakPos = (val) => val.interpolate({
        inputRange: [0, 1],
        outputRange: [40, -60]
    });

    const streakOpacity = (val) => val.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0, 0.4, 0]
    });

    return (
        <View style={styles.loaderContainer}>
            <View style={styles.soarArea}>
                {/* Wind Streaks */}
                <Animated.View style={[styles.streak, { top: 20, transform: [{ translateX: streakPos(streakAnim1) }], opacity: streakOpacity(streakAnim1) }]} />
                <Animated.View style={[styles.streak, { top: 45, transform: [{ translateX: streakPos(streakAnim2) }], opacity: streakOpacity(streakAnim2) }]} />
                <Animated.View style={[styles.streak, { top: 10, right: 0, transform: [{ translateX: streakPos(streakAnim1) }], opacity: streakOpacity(streakAnim1) }]} />

                {/* The Bird */}
                <Animated.View style={{ transform: [{ translateY: floatAnim }, { rotate: rotation }] }}>
                    <View style={styles.birdGlow} />
                    <Bird size={52} color={COLORS.primary} strokeWidth={2} />
                </Animated.View>

                {/* Propulsion Particles (Extra Pro Detail) */}
                <Animated.View style={[styles.propulsion, { transform: [{ translateY: floatAnim }], opacity: streakOpacity(streakAnim2) }]} />

                {/* Dynamic Shadow */}
                <Animated.View style={[styles.birdShadow, { transform: [{ scale: floatAnim.interpolate({ inputRange: [-15, 0], outputRange: [0.6, 1.2] }) }] }]} />
            </View>
        </View>
    );
};

// Abstract Background Component 
const BackgroundAnimation = () => {
    const anim1 = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(anim1, {
                    toValue: 1,
                    duration: 20000,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: true,
                }),
                Animated.timing(anim1, {
                    toValue: 0,
                    duration: 20000,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver: true,
                })
            ])
        ).start();
    }, []);

    return (
        <View style={StyleSheet.absoluteFill}>
            <View style={styles.darkBase} />
            <View style={styles.gridOverlay} />
            <Animated.View style={[
                styles.glowBlob,
                {
                    backgroundColor: 'rgba(0, 224, 150, 0.04)',
                    top: -100,
                    right: -50,
                    transform: [{ scale: anim1.interpolate({ inputRange: [0, 1], outputRange: [1, 1.5] }) }]
                }
            ]} />
        </View>
    );
};

const LoginScreen = () => {
    const { signIn, loading } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isFocused, setIsFocused] = useState(null);

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideUp = useRef(new Animated.Value(30)).current;
    const shimmerAnim = useRef(new Animated.Value(-150)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.spring(slideUp, {
                toValue: 0,
                friction: 8,
                useNativeDriver: true,
            })
        ]).start();

        const runShimmer = () => {
            shimmerAnim.setValue(-150);
            Animated.timing(shimmerAnim, {
                toValue: 400,
                duration: 3000,
                easing: Easing.linear,
                useNativeDriver: true,
            }).start(() => runShimmer());
        };
        runShimmer();
    }, []);

    const handleLogin = () => {
        signIn(email, password);
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <BackgroundAnimation />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.content}
            >
                <Animated.View style={[
                    styles.mainWrapper,
                    { opacity: fadeAnim, transform: [{ translateY: slideUp }] }
                ]}>
                    <BirdLoader />

                    <View style={styles.brandSection}>
                        <Text style={styles.mainTitle}>SkyMaster</Text>
                        <View style={styles.badgeRow}>
                            <View style={styles.activeDot} />
                            <Text style={styles.badgeText}>CORE LOGISTICS TERMINAL</Text>
                        </View>
                    </View>

                    <View style={styles.card}>
                        <View style={styles.fieldGroup}>
                            <Text style={styles.fieldLabel}>ID_OR_EMAIL</Text>
                            <View style={[styles.inputBox, isFocused === 'email' && styles.inputBoxActive]}>
                                <Mail size={16} color={isFocused === 'email' ? COLORS.primary : 'rgba(255,255,255,0.3)'} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="operator@system.io"
                                    placeholderTextColor="rgba(255,255,255,0.1)"
                                    value={email}
                                    onChangeText={setEmail}
                                    onFocus={() => setIsFocused('email')}
                                    onBlur={() => setIsFocused(null)}
                                    autoCapitalize="none"
                                />
                            </View>
                        </View>

                        <View style={[styles.fieldGroup, { marginTop: 20 }]}>
                            <Text style={styles.fieldLabel}>SECURE_PASS</Text>
                            <View style={[styles.inputBox, isFocused === 'password' && styles.inputBoxActive]}>
                                <Lock size={16} color={isFocused === 'password' ? COLORS.primary : 'rgba(255,255,255,0.3)'} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="••••••••••••"
                                    placeholderTextColor="rgba(255,255,255,0.1)"
                                    value={password}
                                    onChangeText={setPassword}
                                    onFocus={() => setIsFocused('password')}
                                    onBlur={() => setIsFocused(null)}
                                    secureTextEntry
                                />
                            </View>
                        </View>

                        <TouchableOpacity
                            style={[styles.actionBtn, (!email || !password) && styles.actionBtnDisabled]}
                            onPress={handleLogin}
                            disabled={loading || !email || !password}
                            activeOpacity={0.9}
                        >
                            <Animated.View style={[styles.shimmerLine, { transform: [{ translateX: shimmerAnim }, { skewX: '-20deg' }] }]} />
                            {loading ? (
                                <ActivityIndicator color="#000" />
                            ) : (
                                <View style={styles.btnContent}>
                                    <Text style={styles.btnText}>ESTABLISH CONNECTION</Text>
                                    <ArrowRight size={18} color="#000" strokeWidth={3} />
                                </View>
                            )}
                        </TouchableOpacity>
                    </View>

                    <View style={styles.footer}>
                        <View style={styles.securitySeal}>
                            <ShieldCheck size={12} color="rgba(0,224,150,0.4)" />
                            <Text style={styles.sealText}>AUTHENTICATION BYPASSED FOR DEMO</Text>
                        </View>

                        <View style={styles.demoLinkBox}>
                            <TouchableOpacity
                                onPress={() => {
                                    setEmail('admin@skymaster.com');
                                    setPassword('password');
                                    setTimeout(() => signIn('admin@skymaster.com', 'password'), 200);
                                }}
                                style={styles.demoBtn}
                            >
                                <Text style={styles.demoText}>ADMIN_PORTAL</Text>
                            </TouchableOpacity>
                            <View style={styles.sep} />
                            <TouchableOpacity
                                onPress={() => {
                                    setEmail('user@skymaster.com');
                                    setPassword('password');
                                    setTimeout(() => signIn('user@skymaster.com', 'password'), 200);
                                }}
                                style={styles.demoBtn}
                            >
                                <Text style={styles.demoText}>GUEST_ACCESS</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Animated.View>
            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#050505',
    },
    darkBase: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#050505',
    },
    gridOverlay: {
        ...StyleSheet.absoluteFillObject,
        opacity: 0.02,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
    },
    glowBlob: {
        position: 'absolute',
        width: 400,
        height: 400,
        borderRadius: 200,
    },
    loaderContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    soarArea: {
        width: 120,
        height: 80,
        justifyContent: 'center',
        alignItems: 'center',
    },
    streak: {
        position: 'absolute',
        width: 15,
        height: 2,
        backgroundColor: COLORS.primary,
        borderRadius: 1,
    },
    birdGlow: {
        position: 'absolute',
        width: 80,
        height: 80,
        backgroundColor: COLORS.primary,
        borderRadius: 40,
        opacity: 0.08,
        left: -14,
        top: -14,
    },
    propulsion: {
        position: 'absolute',
        bottom: 20,
        width: 2,
        height: 15,
        backgroundColor: COLORS.primary,
        opacity: 0.2,
        borderRadius: 1,
    },
    birdShadow: {
        position: 'absolute',
        bottom: -10,
        width: 30,
        height: 4,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 10,
        opacity: 0.3,
    },
    content: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
    },
    mainWrapper: {
        width: '100%',
        maxWidth: 400,
        alignSelf: 'center',
    },
    brandSection: {
        alignItems: 'center',
        marginBottom: 40,
    },
    mainTitle: {
        fontSize: 38,
        fontWeight: '900',
        color: '#fff',
        letterSpacing: -1.5,
    },
    badgeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 8,
        opacity: 0.5,
    },
    activeDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.primary,
    },
    badgeText: {
        color: '#fff',
        fontSize: 9,
        fontWeight: '900',
        letterSpacing: 2,
    },
    card: {
        backgroundColor: 'rgba(255,255,255,0.01)',
        borderRadius: 16,
        padding: 24,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    fieldGroup: {
        gap: 8,
    },
    fieldLabel: {
        fontSize: 9,
        color: 'rgba(255,255,255,0.3)',
        fontWeight: '900',
        letterSpacing: 1.5,
    },
    inputBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.02)',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
        paddingHorizontal: 16,
        height: 54,
        gap: 12,
    },
    inputBoxActive: {
        borderColor: 'rgba(0,224,150,0.4)',
        backgroundColor: 'rgba(0,224,150,0.02)',
    },
    input: {
        flex: 1,
        color: '#fff',
        fontSize: 15,
        fontWeight: '500',
    },
    actionBtn: {
        backgroundColor: COLORS.primary,
        borderRadius: 8,
        marginTop: 30,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    actionBtnDisabled: {
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    shimmerLine: {
        position: 'absolute',
        top: 0,
        width: 150,
        height: '100%',
        backgroundColor: 'rgba(255,255,255,0.3)',
    },
    btnContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        zIndex: 2,
    },
    btnText: {
        color: '#000',
        fontWeight: '900',
        fontSize: 12,
        letterSpacing: 1.5,
    },
    footer: {
        marginTop: 40,
        alignItems: 'center',
    },
    securitySeal: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 20,
        opacity: 0.3,
    },
    sealText: {
        color: '#fff',
        fontSize: 8,
        fontWeight: '900',
        letterSpacing: 1,
    },
    demoLinkBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    demoBtn: {
        padding: 8,
    },
    demoText: {
        color: COLORS.primary,
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 1,
        opacity: 0.7,
    },
    sep: {
        width: 3,
        height: 3,
        borderRadius: 2,
        backgroundColor: 'rgba(255,255,255,0.1)',
    }
});

export default LoginScreen;
