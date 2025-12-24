// components/SessionDialog.tsx
import React, { useEffect, useRef } from "react";
import {
    View,
    Text,
    Pressable,
    StyleSheet,
    Animated,
    Easing,
    Dimensions,
    Platform,
} from "react-native";
import { BlurView } from "expo-blur";
import { QuietDeskTheme } from "@/constants/theme";

const SCREEN_HEIGHT = Dimensions.get("window").height;

type Props = {
    visible: boolean;
    taskName?: string;
    onClose: () => void;
};

export default function SessionDialog({ visible, taskName, onClose }: Props) {
    const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (visible) {
            // slide up + fade overlay in
            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 220,
                    easing: Easing.out(Easing.quad),
                    useNativeDriver: true,
                }),
                Animated.spring(translateY, {
                    toValue: 0,
                    friction: 10,
                    tension: 60,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            // slide down + fade overlay out
            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 0,
                    duration: 180,
                    easing: Easing.in(Easing.quad),
                    useNativeDriver: true,
                }),
                Animated.timing(translateY, {
                    toValue: SCREEN_HEIGHT,
                    duration: 200,
                    easing: Easing.in(Easing.quad),
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [visible, opacity, translateY]);

    if (!visible) return null;

    const handleClose = () => {
        // animate down first, then call onClose after animation
        Animated.parallel([
            Animated.timing(opacity, {
                toValue: 0,
                duration: 180,
                easing: Easing.in(Easing.quad),
                useNativeDriver: true,
            }),
            Animated.timing(translateY, {
                toValue: SCREEN_HEIGHT,
                duration: 220,
                easing: Easing.in(Easing.quad),
                useNativeDriver: true,
            }),
        ]).start(() => {
            // give native driver a tick before toggling state
            setTimeout(onClose, 10);
        });
    };

    return (
        <Animated.View style={[styles.overlay, { opacity }]}>
            {/* dim background (not blurred) */}
            <View style={styles.dimmer} />

            {/* animated container -> slides up/down */}
            <Animated.View
                style={[
                    styles.containerWrapper,
                    { transform: [{ translateY }] },
                ]}
                pointerEvents="box-none"
            >
                {/* The frosted box: only this uses BlurView */}
                <BlurView
                    intensity={60}
                    tint="dark"
                    style={styles.blurBox}
                // on Android, expo-blur falls back gracefully
                >
                    <Text style={styles.title}>Session Done</Text>
                    <Text numberOfLines={2} style={styles.task}>
                        {taskName ?? ""}
                    </Text>

                    <Pressable style={styles.okButton} onPress={handleClose}>
                        <Text style={styles.okText}>OK</Text>
                    </Pressable>
                </BlurView>
            </Animated.View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 999,
        justifyContent: "center",
        alignItems: "center",
    },
    dimmer: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0,0,0,0.45)",
    },
    containerWrapper: {
        width: "100%",
        alignItems: "center",
        paddingHorizontal: 20,
    },
    blurBox: {
        width: "85%",
        maxWidth: 420,
        backgroundColor: Platform.OS === "android" ? "rgba(30,30,30,0.85)" : "transparent",
        borderRadius: 16,
        paddingVertical: 18,
        paddingHorizontal: 18,
        alignItems: "center",
        // subtle shadow (iOS)
        shadowColor: "#000",
        shadowOpacity: 0.25,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 8 },
    },
    title: {
        color: QuietDeskTheme.colors.textPrimary,
        fontSize: 20,
        fontWeight: "700",
        textAlign: "center",
        zIndex: 999,
        marginBottom: 8,
    },
    task: {
        color: QuietDeskTheme.colors.softBlue,
        fontSize: 15,
        zIndex: 999,
        textAlign: "center",
        marginBottom: 18,
        opacity: 0.95,
    },
    okButton: {
        backgroundColor: '#242424ff',
        paddingVertical: 10,
        paddingHorizontal: 36,
        borderColor: QuietDeskTheme.colors.accentPink,
        borderWidth: 1.5,
        borderRadius: 8,
        zIndex: 999,
        alignSelf: "center",
    },
    okText: {
        color: QuietDeskTheme.colors.accentPink,
        fontWeight: "700",
        fontSize: 15,
        zIndex: 999,
    },
});
