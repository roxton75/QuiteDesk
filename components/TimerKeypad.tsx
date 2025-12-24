// import React, { useState, useRef } from "react";
// import {
//     View,
//     Text,
//     Pressable,
//     StyleSheet,
//     Vibration,
//     Animated,
//     //Easing
// } from "react-native";
// import * as Haptics from "expo-haptics";
// import { QuietDeskTheme } from "@/constants/theme";
// import { Ionicons } from "@expo/vector-icons";

// interface KeyButtonProps {
//     val: string;
//     onPress: () => void;
//     playSound: (k: "appointed" | "start" | "tap" | "timesUp" | "toggle") => Promise<void>;
//     soundOn?: boolean;
// }

// const vibrate = () => {
//     try {
//         Haptics.selectionAsync();
//     } catch {
//         Vibration.vibrate(5);
//     }
// };

// function KeyButton({ val, onPress, playSound, soundOn }: KeyButtonProps) {
//     const scale = useRef(new Animated.Value(1)).current;
//     const [pressed, setPressed] = useState(false);

//     const animatePress = () => {
//         Animated.sequence([
//             Animated.timing(scale, {
//                 toValue: 0.9,
//                 duration: 70,
//                 useNativeDriver: true,
//             }),
//             Animated.timing(scale, {
//                 toValue: 1,
//                 duration: 90,
//                 useNativeDriver: true,
//             }),
//         ]).start();
//     };

//     return (
//         <Pressable
//             android_ripple={{ color: "#ffffff22", borderless: false }}
//             onPress={async () => {
//                 animatePress();

//                 if (soundOn) await playSound("tap");  
//                 vibrate();                             

//                 onPress();                              // numeric input logic
//             }}

//             onPressIn={() => setPressed(true)}
//             onPressOut={() => setPressed(false)}
//             style={({ pressed: p }) => [
//                 styles.key,
//                 (pressed || p) && { backgroundColor: "#3a3a3a" },
//             ]}
//         >
//             <Animated.View style={{ transform: [{ scale }] }}>
//                 <Text style={styles.keyText}>{val}</Text>
//             </Animated.View>
//         </Pressable>
//     );
// }

// export default function TimerKeypad({ onConfirm, onClose, playSound, soundOn}: {
//     onConfirm: (hrs: number, mins: number) => void;
//     onClose?: () => void;
//     playSound: (key: "appointed" | "start" | "tap" | "timesUp" | "toggle") => Promise<void>;
//     soundOn: boolean;
// }) {
//     const [hours, setHours] = useState("");
//     const [minutes, setMinutes] = useState("");
//     const [mode, setMode] = useState<"hr" | "min">("min");

//     const backspaceScale = useRef(new Animated.Value(1)).current;
//     const hrScale = useRef(new Animated.Value(1)).current;
//     const minScale = useRef(new Animated.Value(1)).current;



//     //const holdTimeout = useRef<NodeJS.Timeout | null>(null);

//     const handleDigitPress = (digit: string) => {
//         vibrate();

//         if (mode === "hr") {
//             if (hours.length >= 2) return;
//             const newVal = hours + digit;
//             setHours(newVal);

//             if (newVal.length === 2) setMode("min"); // auto-jump
//         } else {
//             if (minutes.length >= 2) return;
//             setMinutes(minutes + digit);
//         }
//     };

//     const animateBackspace = () => {
//         Animated.sequence([
//             Animated.timing(backspaceScale, {
//                 toValue: 0.9,
//                 duration: 70,
//                 useNativeDriver: true,
//             }),
//             Animated.timing(backspaceScale, {
//                 toValue: 1,
//                 duration: 90,
//                 useNativeDriver: true,
//             }),
//         ]).start();
//     };

//     const animateToggle = (ref: Animated.Value) => {
//         Animated.sequence([
//             Animated.timing(ref, {
//                 toValue: 0.9,
//                 duration: 60,
//                 useNativeDriver: true,
//             }),
//             Animated.timing(ref, {
//                 toValue: 1,
//                 duration: 80,
//                 useNativeDriver: true,
//             }),
//         ]).start();
//     };


//     const handleBackspacePress = () => {
//         vibrate();
//         if (mode === "hr") {
//             if (hours.length > 0) setHours(hours.slice(0, -1));
//         } else {
//             if (minutes.length > 0) setMinutes(minutes.slice(0, -1));
//         }
//     };

//     // ===============================
//     // Press & Hold Delete Logic (Fixed)
//     // ===============================
//     const holdTimeoutRef = useRef<number | null>(null);

//     const handleBackspacePressIn = () => {
//         holdTimeoutRef.current = setTimeout(() => {
//             vibrate();
//             setHours("");
//             setMinutes("");
//         }, 500) as unknown as number;
//     };

//     const handleBackspacePressOut = () => {
//         if (holdTimeoutRef.current !== null) {
//             clearTimeout(holdTimeoutRef.current as any);
//             holdTimeoutRef.current = null;
//         }
//         handleBackspacePress(); // normal backspace
//     };

//     const key = (val: string, onPress: () => void) => (
//         <KeyButton
//             val={val}
//             onPress={onPress}
//             playSound={playSound}
//             soundOn={soundOn}
//         />
//     );

  

//     const modeButton = (label: "hr" | "min") => {
//         const scaleRef = label === "hr" ? hrScale : minScale;

//         return (
//             <Pressable
//                 onPress={async () => {
//                     animateToggle(scaleRef);
//                     vibrate();
//                     if (soundOn) await playSound("toggle");  // ⭐ use toggle sound
//                     setMode(label);
//                 }}
//             >
//                 <Animated.View
//                     style={[
//                         styles.key,
//                         { transform: [{ scale: scaleRef }] },
//                         mode === label && {
//                             borderColor: QuietDeskTheme.colors.softBlue,
//                         }
//                     ]}
//                 >
//                     <Text
//                         style={[
//                             styles.keyText,
//                             mode === label && { color: QuietDeskTheme.colors.softBlue }
//                         ]}
//                     >
//                         {label}
//                     </Text>
//                 </Animated.View>
//             </Pressable>
//         );
//     };


//     return (
//         <View style={styles.wrapper}>
//             <Text style={styles.title}>Set Timer</Text>

//             <View style={styles.displayBox}>
//                 <Text style={styles.displayText}>
//                     {hours.padStart(2, "0")} : {minutes.padStart(2, "0")}
//                 </Text>
//             </View>

//             {/* Grid */}
//             <View style={styles.grid}>
//                 {/* Row 1 */}
//                 {key("1", () => handleDigitPress("1"))}
//                 {key("2", () => handleDigitPress("2"))}
//                 {key("3", () => handleDigitPress("3"))}

                

//                 {/* Row 2 */}
//                 {key("4", () => handleDigitPress("4"))}
//                 {key("5", () => handleDigitPress("5"))}
//                 {key("6", () => handleDigitPress("6"))}

               

//                 {/* Row 3 */}
//                 {key("7", () => handleDigitPress("7"))}
//                 {key("8", () => handleDigitPress("8"))}
//                 {key("9", () => handleDigitPress("9"))}

//                 {/* hr */}
//                 {modeButton("hr")}

//                 <Pressable
//                     onPress={async () => {
//                         animateBackspace();               // 🔥 bounce animation
//                         if (soundOn) await playSound("tap"); // 🔊 tap sound
//                         vibrate();                           // 🫨 haptic
//                         handleBackspacePress();              // ← existing delete logic
//                     }}
//                     onPressIn={handleBackspacePressIn}
//                     onPressOut={handleBackspacePressOut}
//                 >
//                     <Animated.View
//                         style={[
//                             styles.key,
//                             { transform: [{ scale: backspaceScale }] }  // 🔥 connect animated scale
//                         ]}
//                     >
//                         <Ionicons
//                             name="backspace-outline"
//                             size={28}
//                             color={QuietDeskTheme.colors.textPrimary}
//                         />
//                     </Animated.View>
//                 </Pressable>


//                 {/* min */}
//                 {modeButton("min")}

//             </View>

//             <Pressable
//                 style={styles.confirmBtn}
//                 onPress={async () => {
//                     if (soundOn) await playSound("appointed");
//                     vibrate();
//                     const hrs = parseInt(hours || "0");
//                     const mins = parseInt(minutes || "0");
//                     onConfirm(hrs, mins);
//                 }}
//             >
//                 <Text style={styles.confirmText}>Set Timer</Text>
//             </Pressable>



            
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     wrapper: {
//         width: 330,
//         backgroundColor: QuietDeskTheme.colors.card,
//         padding: 20,
//         borderRadius: 20,
//         alignItems: "center",
//     },

//     title: {
//         color: QuietDeskTheme.colors.textPrimary,
//         fontSize: 20,
//         fontWeight: "700",
//         marginBottom: 10,
//     },

//     displayBox: {
//         backgroundColor: "#1d1d1dff",
//         width: "85%",
//         borderColor: QuietDeskTheme.colors.card,
//         borderWidth: 2,
//         paddingVertical: 14,
//         borderRadius: 14,
//         marginBottom: 25,
//     },

//     displayText: {
//         textAlign: "center",
//         color: QuietDeskTheme.colors.textPrimary,
//         fontSize: 38,
//         letterSpacing: 2,
//         fontWeight: "700",
//     },

//     grid: {
//         width: "100%",
//         flexDirection: "row",
//         flexWrap: "wrap",
//         justifyContent: "center",
//     },

//     key: {
//         width: 70,
//         height: 70,
//         margin: 5,
//         borderRadius: 14,
//         backgroundColor: "#1d1d1dff",
//         justifyContent: "center",
//         alignItems: "center",
//         borderWidth: 2,
//         borderColor: "transparent",
//     },

//     keyText: {
//         fontSize: 26,
//         fontWeight: "700",
//         color: QuietDeskTheme.colors.textPrimary,
//     },

//     confirmBtn: {
//         marginTop: 16,
//         backgroundColor: "#1d1d1dff",
//         borderColor: QuietDeskTheme.colors.accentPink,
//         borderWidth: 2,  
//         paddingVertical: 20,
//         paddingHorizontal: 85,
//         borderRadius: 12,
//     },

//     confirmText: {
//         color: QuietDeskTheme.colors.accentPink,
//         fontSize: 16,
//         fontWeight: "700",
//     },

//     // closeBtn: {
//     //     marginTop: 12,
//     //     padding: 6,
//     // },
// });

/* TimerKeypad.tsx */
import React, { useRef, useState } from "react";
import {
    View,
    Text,
    Pressable,
    StyleSheet,
    Vibration,
    Animated,
    //Image,
} from "react-native";
import * as Haptics from "expo-haptics";
import { QuietDeskTheme } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";

type SoundKey = "appointed" | "start" | "tap" | "timesUp" | "reset" | "toggle" | "pause";

interface TimerKeypadProps {
    onConfirm: (hrs: number, mins: number) => void;
    onClose?: () => void;
    playSound?: (k: SoundKey) => Promise<void>;
    soundOn?: boolean;
}

interface KeyButtonProps {
    val: string;
    onPress: () => void;
    playSound?: (k: SoundKey) => Promise<void>;
    soundOn?: boolean;
}

// small reusable key button with bounce
function KeyButton({ val, onPress, playSound, soundOn }: KeyButtonProps) {
    const scale = useRef(new Animated.Value(1)).current;

    const animatePress = () => {
        Animated.sequence([
            Animated.timing(scale, { toValue: 0.92, duration: 70, useNativeDriver: true }),
            Animated.timing(scale, { toValue: 1, duration: 90, useNativeDriver: true }),
        ]).start();
    };

    const vibrate = () => {
        try { Haptics.selectionAsync(); } catch { Vibration.vibrate(5); }
    };

    return (
        <Pressable
            android_ripple={{ color: "#ffffff12", borderless: false }}
            onPress={async () => {
                animatePress();
                vibrate();
                if (soundOn) await playSound?.("tap");
                onPress();
            }}
            style={({ pressed }) => [styles.key, pressed && styles.keyPressed]}
        >
            <Animated.View style={{ transform: [{ scale }] }}>
                <Text style={styles.keyText}>{val}</Text>
            </Animated.View>
        </Pressable>
    );
}

export default function TimerKeypad({ onConfirm, onClose, playSound, soundOn }: TimerKeypadProps) {
    const [hours, setHours] = useState("");
    const [minutes, setMinutes] = useState("");
    const [mode, setMode] = useState<"hr" | "min">("min");

    // press & hold clear
    const holdTimeoutRef = useRef<number | null>(null);

    const vibrate = () => {
        try { Haptics.selectionAsync(); } catch { Vibration.vibrate(5); }
    };

    const handleDigitPress = (digit: string) => {
        if (mode === "hr") {
            if (hours.length >= 2) return;
            const next = hours + digit;
            setHours(next);
            if (next.length === 2) setMode("min");
        } else {
            if (minutes.length >= 2) return;
            setMinutes(minutes + digit);
        }
    };

    const handleBackspace = () => {
        if (mode === "hr") {
            if (hours.length > 0) setHours(hours.slice(0, -1));
        } else {
            if (minutes.length > 0) setMinutes(minutes.slice(0, -1));
        }
    };

    const handleClearPressIn = () => {
        // start hold -> after 600ms clear everything
        holdTimeoutRef.current = setTimeout(() => {
            vibrate();
            setHours("");
            setMinutes("");
        }, 600) as unknown as number;
    };

    const handleClearPressOut = () => {
        if (holdTimeoutRef.current !== null) {
            clearTimeout(holdTimeoutRef.current as any);
            holdTimeoutRef.current = null;
            // normal single backspace
            vibrate();
            handleBackspace();
        }
    };

    const toggleMode = async () => {
        const next = mode === "hr" ? "min" : "hr";
        setMode(next);
        try { Haptics.selectionAsync(); } catch { Vibration.vibrate(5); }
        if (soundOn) await playSound?.("toggle");
    };

    const confirm = () => {
        const hrs = parseInt(hours || "0", 10);
        const mins = parseInt(minutes || "0", 10);
        onConfirm(hrs, mins);
        try { Haptics.selectionAsync(); } catch { Vibration.vibrate(5); }
        if (soundOn) playSound?.("appointed");
    };

    // key factory for convenience
    const key = (val: string, cb: () => void) => (
        <KeyButton key={val} val={val} onPress={cb} playSound={playSound} soundOn={soundOn} />
    );

    return (
        <View style={styles.wrapper}>
            <Text style={styles.title}>Set Timer</Text>

            <View style={styles.displayBox}>
                <Text style={styles.displayText}>
                    {hours.padStart(2, "0")} : {minutes.padStart(2, "0")}
                </Text>
            </View>

            <View style={styles.grid}>
                {/* row 1 */}
                {key("1", () => handleDigitPress("1"))}
                {key("2", () => handleDigitPress("2"))}
                {key("3", () => handleDigitPress("3"))}

                {/* row 2 */}
                {key("4", () => handleDigitPress("4"))}
                {key("5", () => handleDigitPress("5"))}
                {key("6", () => handleDigitPress("6"))}

                {/* row 3 */}
                {key("7", () => handleDigitPress("7"))}
                {key("8", () => handleDigitPress("8"))}
                {key("9", () => handleDigitPress("9"))}

                {/* bottom row: mode toggle | 0 | clear/backspace */}
                <Pressable
                    style={[styles.key, styles.toggleKey]}
                    onPress={toggleMode}
                    onPressIn={() => {
                        try { Haptics.selectionAsync(); } catch { Vibration.vibrate(5); }
                    }}
                >
                    <Text style={[styles.keyText, mode === "hr" ? { color: QuietDeskTheme.colors.softBlue } : { color: QuietDeskTheme.colors.textPrimary }]}>
                        {mode.toUpperCase()}
                    </Text>
                </Pressable>

                {key("0", () => handleDigitPress("0"))}

                <Pressable
                    style={styles.key}
                    onPressIn={handleClearPressIn}
                    onPressOut={handleClearPressOut}
                    android_ripple={{ color: "#ffffff12", borderless: false }}
                >
                    <Ionicons name="backspace-outline" size={26} color={QuietDeskTheme.colors.textPrimary} />
                </Pressable>
            </View>

            <Pressable style={styles.confirmBtn} onPress={confirm}>
                <Text style={styles.confirmText}>Set Timer</Text>
            </Pressable>

            {/* {onClose && (
                <Pressable style={styles.closeBtn} onPress={onClose}>
                    <Text style={{ color: QuietDeskTheme.colors.textSecondary }}>Close</Text>
                </Pressable>
            )} */}
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        width: 330,
        backgroundColor: QuietDeskTheme.colors.card,
        padding: 18,
        borderRadius: 18,
        alignItems: "center",
    },
    title: {
        color: QuietDeskTheme.colors.textPrimary,
        fontSize: 20,
        fontWeight: "700",
        marginBottom: 8,
    },
    displayBox: {
        backgroundColor: "#1d1d1dff",
        width: "92%",
        borderColor: QuietDeskTheme.colors.softBlue,
        borderWidth: 2,
        paddingVertical: 12,
        borderRadius: 12,
        marginBottom: 12,
    },
    displayText: {
        textAlign: "center",
        color: QuietDeskTheme.colors.textPrimary,
        fontSize: 34,
        letterSpacing: 1.5,
        fontWeight: "700",
    },
    grid: {
        width: "100%",
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        marginTop: 6,
    },
    key: {
        width: 70,
        height: 70,
        margin: 6,
        borderRadius: 14,
        backgroundColor: "#1d1d1dff",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "transparent",
    },
    keyPressed: {
        backgroundColor: "#3a3a3a",
    },
    keyText: {
        fontSize: 26,
        fontWeight: "700",
        color: QuietDeskTheme.colors.textPrimary,
    },
    toggleKey: {
        // slightly different look for toggle
        backgroundColor: "#141414",
    },
    confirmBtn: {
        marginTop: 14,
        backgroundColor: "#1d1d1dff",
        borderColor: QuietDeskTheme.colors.accentPink,
        borderWidth: 2,
        paddingVertical: 16,
        paddingHorizontal: 40,
        borderRadius: 12,
    },
    confirmText: {
        color: QuietDeskTheme.colors.accentPink,
        fontSize: 16,
        fontWeight: "700",
    },
    
});
