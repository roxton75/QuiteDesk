import SessionDialog from "@/components/SessionDialog";
import { useTask } from "@/components/TaskContext";
import TimerKeypad from "@/components/TimerKeypad";
import { QuietDeskTheme } from "@/constants/theme";
import { homeStyles as styles } from "@/styles/home.styles";
import { Ionicons } from "@expo/vector-icons";
import { Audio } from "expo-av";
import * as Haptics from "expo-haptics";
import { Accelerometer } from "expo-sensors";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  Easing,
  Image,
  Platform,
  Pressable,
  Animated as RNAnimated,
  Switch,
  Text,
  TouchableWithoutFeedback,
  Vibration,
  View,
} from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";

import { getSettings, initSettingsDB } from "@/database/settingsDB";
import { initTaskDB } from "@/database/tasksDB";

import { useFocusEffect } from "@react-navigation/native";

type SoundKey =
| "appointed"
| "start"
| "tap"
| "timesUp"
| "reset"
| "toggle"
| "pause";

export default function HomeScreen() {
  const [totalTime, setTotalTime] = useState(15);
  const [isAutoStart, setIsAutoStart] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [seconds, setSeconds] = useState(totalTime);
  const [fill, setFill] = useState(0);

  // const layoutAnim = useRef(new RNAnimated.Value(0)).current;

  const [vibrationsEnabled, setVibrationsEnabled] = useState(true);

  
  // UI interactions → respects settings
  const vibrateUI = () => {
    if (!vibrationsEnabled) return;

    try {
      Haptics.selectionAsync();
    } catch {
      Vibration.vibrate(10);
    }
  };

  // Critical events → ALWAYS vibrate
  const vibrateCritical = () => {
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {
      Vibration.vibrate(400);
    }
  };

  useEffect(() => {
    initTaskDB();
    initSettingsDB();
  }, []);

  // near top of HomeScreen
  const [showDialog, setShowDialog] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [currentTaskName, setCurrentTaskName] = useState(
    "Reading Chapter 3 📖"
  );

  const [timerFormat, setTimerFormat] = useState<"normal" | "extended">(
    "normal"
  );
  const [timerStyle, setTimerStyle] = useState<"row" | "column">("row");

  const { assignedTask } = useTask();

  // const isColumn = timerStyle === "column";

  // const timerFontSize = isColumn ? 44 : 56;
  // const timerLineHeight = isColumn ? 48 : 64;

  // useEffect(() => {
  //   RNAnimated.timing(layoutAnim, {
  //     toValue: timerStyle === "row" ? 0 : 1,
  //     duration: 260,
  //     easing: Easing.out(Easing.ease),
  //     useNativeDriver: true,
  //   }).start();
  // }, [layoutAnim, timerStyle]);

  const prevFormatRef = useRef<"normal" | "extended">(timerFormat);

  useFocusEffect(
    useCallback(() => {
      const s = getSettings();
      if (!s) return;

      const prevFormat = prevFormatRef.current;
      const nextFormat = s.timerFormat;

      // 🔁 EXTENDED → NORMAL conversion
      if (prevFormat === "extended" && nextFormat === "normal") {
        const totalSeconds = seconds; // 👈 FIX HERE
        const totalMinutes = Math.floor(totalSeconds / 60);
        const convertedSeconds = totalMinutes * 60;

        setSeconds(convertedSeconds);
        setTotalTime(convertedSeconds);
      }

      setTimerFormat(nextFormat);
      setVibrationsEnabled(Boolean(s.vibrations));
      setTimerStyle(s.timerStyle);

      prevFormatRef.current = nextFormat;
    }, [seconds])
  );

  // inside HomeScreen function, near top:
  const soundsRef = useRef<Record<string, Audio.Sound | null>>({
    appointed: null,
    start: null,
    tap: null,
    timesUp: null,
    reset: null,
    toggle: null,
    pause: null,
  });

  const playIOSSound = async (key: SoundKey) => {
    if (!soundOn) return;

    if (Platform.OS === "ios") {
      // iOS needs a tiny delay or it clips short sounds
      await new Promise((res) => setTimeout(res, 5));
    }

    await playSound(key);
  };

  // preload once
  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
        });

        const load = async (file: any) => {
          const { sound } = await Audio.Sound.createAsync(file);
          return sound;
        };

        // Load all sounds
        const appointed = await load(require("@/assets/sounds/appointed.mp3"));
        const start = await load(require("@/assets/sounds/start.mp3"));
        const tap = await load(require("@/assets/sounds/tap.mp3"));
        const timesUp = await load(require("@/assets/sounds/times-up.mp3"));
        const reset = await load(require("@/assets/sounds/reset.mp3"));
        const toggle = await load(require("@/assets/sounds/toggle.mp3"));

        const pauseObj = await Audio.Sound.createAsync(
          require("@/assets/sounds/pause.mp3")
        );
        const pause = pauseObj.sound;

        if (!mounted) return;

        // SAVE ALL SOUNDS WITHOUT OVERWRITING
        soundsRef.current.appointed = appointed;
        soundsRef.current.start = start;
        soundsRef.current.tap = tap;
        soundsRef.current.timesUp = timesUp;
        soundsRef.current.reset = reset;
        soundsRef.current.toggle = toggle;
        soundsRef.current.pause = pause; // 👉 was missing

        // Volume settings
        tap.setVolumeAsync(0.35);
        toggle.setVolumeAsync(0.3);
        reset.setVolumeAsync(0.15);
        pause.setVolumeAsync(0.45);
        appointed.setVolumeAsync(0.45);
        start.setVolumeAsync(0.45);
        timesUp.setVolumeAsync(0.6);
      } catch (err) {
        console.log("sound load error:", err);
      }
    })();

    return () => {
      mounted = false;
      (async () => {
        try {
          await Promise.all(
            // eslint-disable-next-line react-hooks/exhaustive-deps
            Object.values(soundsRef.current)
              .filter(Boolean)
              .map((sound) => sound!.unloadAsync())
          );
        } catch {}
      })();
    };
  }, []);

  const quotes = [
    "Stay still. The calm mind wins the day 🌿",
    "Slow progress is still progress.",
    "Peace is not found in noise, but in focus.",
    "Breathe deeply, focus clearly.",
    "In stillness, we find our strength.",
    "Focus is the new productivity.",
    "Let your mind be a quiet desk.",
    "Clarity comes from calmness.",
    "A focused mind is a powerful mind.",
    "Serenity is the key to success.",
  ];

  const scaleAnim = useRef(new RNAnimated.Value(1)).current;
  const glowAnim = useRef(new RNAnimated.Value(1)).current;

  const [quote, setQuote] = useState("");

  const [focusMode, setFocusMode] = useState(false);

  const controlPanelY = useRef(new RNAnimated.Value(0)).current;

  const [showKeypad, setShowKeypad] = useState(false);

  // const vibrate = () => {
  //   try {
  //     Haptics.selectionAsync();
  //   } catch {
  //     Vibration.vibrate(1);
  //   }
  // };

  const playSound = async (key: SoundKey) => {
    try {
      if (!soundOn) return;

      const s = soundsRef.current[key];
      if (!s) return;

      await s.replayAsync();
    } catch (e) {
      console.log("Sound error:", e);
    }
  };

  // Control panel states
  const [soundOn, setSoundOn] = useState(true);
  const [goalActive, setGoalActive] = useState(false);
  const [locked, setLocked] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [timerActive, setTimerActive] = useState(false);
  const isUIBlocked = locked;

  const soundScale = useRef(new RNAnimated.Value(1)).current;
  const goalScale = useRef(new RNAnimated.Value(1)).current;
  const timerScale = useRef(new RNAnimated.Value(1)).current;
  const lockScale = useRef(new RNAnimated.Value(1)).current;

  const handleIconPressIn = (animRef: any) => {
    RNAnimated.spring(animRef, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const handleIconPressOut = (animRef: any) => {
    RNAnimated.spring(animRef, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handleFocusToggle = () => {
    setFocusMode((prev) => {
      const next = !prev;

      if (next) moveControlPanelUp();
      else moveControlPanelDown();

      return next;
    });
  };

  const handleSoundToggle = () => {
    setSoundOn(!soundOn);
    setSoundOn((s) => {
      const next = !soundOn;
      // if turning ON, play tap once to confirm
      if (next) playSound("tap");
      vibrateUI();
      setSoundOn(next);
      return next;
    });

    //Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    // safeHaptic(() => Haptics.selectionAsync());
  };

  const handleGoalToggle = () => {
    setGoalActive(!goalActive);
    //Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    // safeHaptic(() => Haptics.selectionAsync());
  };

  const handleLockToggle = () => {
    setLocked(!locked);
    //    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    // safeHaptic(() => Haptics.selectionAsync());
  };

  // Timer logic

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isRunning) {
      setTimerActive(true);
      interval = setInterval(() => {
        setSeconds((prev) => {
          if (prev > 0) {
            const newTime = prev - 1;
            setFill(
              totalTime > 0 ? ((totalTime - newTime) / totalTime) * 100 : 0
            );
            return newTime;
          } else {
            // 🔥 AUTO-START DISABLE AFTER ONE COMPLETED LOOP
            clearInterval(interval!);
            setIsRunning(false);
            setTimerActive(false);

      vibrateCritical();

            if (soundOn) playSound("timesUp");

            // turn off auto-start
            setIsAutoStart(false);

            setTimeout(() => {
              setTimerActive(false);
              setSeconds(totalTime);
              setFill(0);
              // show dialog (only dialog box blurred)
              setShowDialog(true);
            }, 1000);

            return prev;
          }
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning, totalTime]);

  useEffect(() => {
    const random = quote[Math.floor(Math.random() * quote.length)];
    setQuote(random);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ----------- ADVANCED AUTO-START LOGIC (velocity + stability) -------------
  useEffect(() => {
    let subscription: any = null;
    let faceDownDelayTimer: ReturnType<typeof setTimeout> | null = null;
    let lastFlipTime = 0;
    let stableFaceDownCount = 0;
    let stableFaceUpCount = 0;

    // previous reading for velocity calc
    let prevZ: number | null = null;
    let prevTime: number | null = null;

    // thresholds
    const FACE_DOWN_THRESHOLD = -0.6;
    const FACE_UP_THRESHOLD = 0.6;
    const DEBOUNCE_MS = 500;
    const REQUIRED_STABLE_READINGS = 3;

    // velocity threshold (z units per ms). Tweak if too sensitive.
    const VELOCITY_THRESHOLD = 0.0008; // example: 0.0008 z/ms => 0.8 z/s

    if (isAutoStart) {
      Accelerometer.setUpdateInterval(150);

      subscription = Accelerometer.addListener(async ({ z }) => {
        const now = Date.now();

        // debounce quick repeats
        if (now - lastFlipTime < DEBOUNCE_MS) return;

        // compute velocity
        let velocity = 0;
        if (prevZ !== null && prevTime !== null) {
          const dz = z - prevZ;
          const dt = Math.max(1, now - prevTime); // ms
          velocity = Math.abs(dz) / dt; // z per ms
        }
        prevZ = z;
        prevTime = now;

        const faceDown = z < FACE_DOWN_THRESHOLD;
        const faceUp = z > FACE_UP_THRESHOLD;

        // initialize counts if needed
        if (!faceDown && !faceUp) {
          // in ambiguous zone; reset stable counters but keep prevZ/time
          stableFaceDownCount = 0;
          stableFaceUpCount = 0;
          return;
        }

        // ---------- FACE-DOWN detection (fast or stable) ----------
        if (faceDown) {
          stableFaceDownCount++;
          stableFaceUpCount = 0; // reset opposite counter

          const stableEnough = stableFaceDownCount >= REQUIRED_STABLE_READINGS;
          const fastEnough = velocity >= VELOCITY_THRESHOLD;

          // if already running, nothing to do for auto-start
          if (isRunning) {
            // update lastFlipTime to avoid immediate re-trigger
            lastFlipTime = now;
            return;
          }

          // require either a stable detection or a sufficiently fast flip
          if (stableEnough || fastEnough) {
            // start delay once
            if (!faceDownDelayTimer) {
              faceDownDelayTimer = setTimeout(async () => {
                try {
                  await Haptics.selectionAsync();
                } catch {}
                if (soundOn) await playSound("start");
                setIsRunning(true);
                faceDownDelayTimer = null;
                lastFlipTime = Date.now();
                stableFaceDownCount = 0;
              }, 1000);
            }
          }

          return;
        }

        // ---------- FACE-UP detection (fast or stable) -> auto-pause ----------
        if (faceUp) {
          stableFaceUpCount++;
          stableFaceDownCount = 0;

          const stableEnough = stableFaceUpCount >= REQUIRED_STABLE_READINGS;
          const fastEnough = velocity >= VELOCITY_THRESHOLD;

          // cancel any pending auto-start
          if (faceDownDelayTimer) {
            clearTimeout(faceDownDelayTimer);
            faceDownDelayTimer = null;
          }

          // If timer is running and either condition met, pause
          if (isRunning && (stableEnough || fastEnough)) {
            if (soundOn) playSound("pause");
            setIsRunning(false);
            lastFlipTime = Date.now();
            stableFaceUpCount = 0;
          }

          return;
        }
      });
    }

    return () => {
      if (subscription) subscription.remove();
      if (faceDownDelayTimer) {
        clearTimeout(faceDownDelayTimer);
        faceDownDelayTimer = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAutoStart, isRunning, soundOn]);

  // Format hh:mm:ss
  const formatTime = (time: number) => {
    const totalMinutes = Math.floor(time / 60);
    const secs = time % 60;

    if (timerFormat === "extended") {
      const hrs = Math.floor(time / 3600);
      const mins = Math.floor((time % 3600) / 60);

      return `${hrs.toString().padStart(2, "0")}:${mins
        .toString()
        .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }

    // NORMAL → MM:SS (hours folded into minutes)
    return `${totalMinutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  // Animates the tap feedback
  const handlePressIn = () => {
    RNAnimated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  // const triggerFeedback = () => {
  //   if (Platform.OS === "android") {
  //     Vibration.vibrate(150);
  //   } else {
  //     Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  //   }
  // };

  useEffect(() => {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(random);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePressOut = () => {
    RNAnimated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handlePress = () => {
    triggerGlow();

    if (!isRunning) {
      // ▶ starting
      if (soundOn) playSound("start");
    } else {
      // ⏸ pausing
      if (soundOn) playSound("pause");
    }

    setIsRunning((prev) => !prev);
  };

  // Handle long hold (reset)
  const handleLongPress = async () => {
    vibrateCritical();

    // 🔊 Reset sound
    if (soundOn) await playSound("reset");

    // Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    // Vibration.vibrate(1000);
    // safeHaptic(() => Haptics.selectionAsync());
    vibrateCritical();

    triggerGlow();

    setSeconds(totalTime);
    setFill(0);
    setIsRunning(false);
  };

  const moveControlPanelUp = () => {
    RNAnimated.timing(controlPanelY, {
      toValue: -85, // adjust this until it reaches switch row position
      duration: 450,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  };

  const moveControlPanelDown = () => {
    RNAnimated.timing(controlPanelY, {
      toValue: 0,
      duration: 350,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  };

  const triggerGlow = () => {
    glowAnim.setValue(0);
    RNAnimated.timing(glowAnim, {
      toValue: 1,
      duration: 800,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={{ flex: 1 }}>
      {/* INPUT BLOCKER WHEN LOCKED */}
      {isUIBlocked && (
        <View
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            //backgroundColor: "rgba(0, 0, 0, 0.66)", // optional dim
            zIndex: 999,
          }}
          pointerEvents="box-none"
        />
      )}

      {/* Dark overlay ONLY when focusMode ON */}
      {focusMode && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: QuietDeskTheme.colors.background,
            zIndex: 1, // stays below everything important
          }}
          pointerEvents="none"
        />
      )}

      {/* Main UI */}
      <View style={styles.container}>
        <Text style={styles.heading}>Focus Timer</Text>

        <RNAnimated.View
          style={[
            styles.timerContainer,
            {
              zIndex: 10,
              elevation: 10,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <Pressable
            disabled={false} // timer always allowed
            onPress={handlePress}
            onLongPress={() => {
              playIOSSound("reset");
              handleLongPress();
            }}
            delayLongPress={1200}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
          >
            <View>
              <RNAnimated.View
                style={[
                  styles.glow,
                  {
                    opacity: glowAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.4, 0],
                    }),
                    transform: [
                      {
                        scale: glowAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [1, 1.8],
                        }),
                      },
                    ],
                  },
                ]}
              />

              <AnimatedCircularProgress
                size={300}
                width={8}
                fill={fill}
                tintColor={QuietDeskTheme.colors.accentPink}
                backgroundColor="#181818"
                rotation={0}
                lineCap="round"
              />
              <View style={styles.timerOverlay}>
                {timerStyle === "row" ? (
                  // <Text
                  //   style={[
                  //     styles.timerText,
                  //     {
                  //       color: isRunning
                  //         ? QuietDeskTheme.colors.textSecondary
                  //         : QuietDeskTheme.colors.textPrimary,
                  //     },
                  //   ]}
                  // >
                  //   {getTimeParts(seconds).join(":")}
                  // </Text>
                  <Text
                    style={[
                      styles.timerText,
                      {
                        color: isRunning
                          ? QuietDeskTheme.colors.textSecondary
                          : QuietDeskTheme.colors.textPrimary,
                      },
                    ]}
                  >
                    {formatTime(seconds)}
                  </Text>
                ) : (
                  <View style={{ alignItems: "center" }}>
                    {formatTime(seconds)
                      .split(":")
                      .map((part, idx) => (
                        <Text
                          key={idx}
                          style={[
                            styles.timerText,
                            {
                              lineHeight: 64,
                              color: isRunning
                                ? QuietDeskTheme.colors.textSecondary
                                : QuietDeskTheme.colors.textPrimary,
                            },
                          ]}
                        >
                          {part}
                        </Text>
                      ))}
                  </View>
                )}
              </View>
            </View>
          </Pressable>
        </RNAnimated.View>

        <Text style={styles.onGoing}>Ongoing Task</Text>
        <Text style={styles.currentTask}>
          {assignedTask ? assignedTask.title : "No task assigned"}
        </Text>

        <View style={styles.toggleRow}>
          <Text
            style={[
              styles.toggleLabel1,
              {
                color: isAutoStart
                  ? QuietDeskTheme.colors.textPrimary
                  : QuietDeskTheme.colors.textSecondary,
              },
            ]}
          >
            Auto Start on Flip
          </Text>

          <Switch
            trackColor={{ false: "#2E2E2E", true: "#124052ff" }}
            thumbColor={isAutoStart ? QuietDeskTheme.colors.softBlue : "#888"}
            ios_backgroundColor="#2E2E2E"
            disabled={focusMode}
            onValueChange={(v) => {
              playIOSSound("toggle");
              vibrateUI();
              setIsAutoStart(v);
            }}
            value={isAutoStart}
          />
        </View>

        <RNAnimated.View
          style={[
            styles.controlPanel,
            {
              zIndex: 50,
              elevation: 50,
              backgroundColor: focusMode
                ? "transparent"
                : styles.controlPanel.backgroundColor,
              transform: [{ translateY: controlPanelY }],
            },
          ]}
        >
          {/* 🔊 Sound Toggle */}
          <Pressable
            disabled={isUIBlocked}
            onPress={() => {
              //playSound("tap");
              handleSoundToggle();
              //if (soundOn) playSound("tap");
              // playIOSSound("tap");
              vibrateUI();
              setSoundOn((s) => !s);
            }}
            onPressIn={() => handleIconPressIn(soundScale)}
            onPressOut={() => handleIconPressOut(soundScale)}
          >
            <RNAnimated.View
              style={[
                styles.iconBox,
                {
                  backgroundColor: focusMode
                    ? "transparent"
                    : QuietDeskTheme.colors.iconBox,
                  zIndex: 20,
                  elevation: 10,
                  transform: [{ scale: soundScale }],
                },
              ]}
            >
              <Ionicons
                name={soundOn ? "volume-high-outline" : "volume-mute-outline"}
                size={38}
                color={
                  soundOn
                    ? QuietDeskTheme.colors.orange
                    : QuietDeskTheme.colors.textSecondary
                }
              />
            </RNAnimated.View>
          </Pressable>

          {/* 🔒 Lock Mode */}
          <Pressable
            onPress={() => {
              handleLockToggle();
              playIOSSound("tap");
              //if (soundOn) playSound("tap");
              vibrateUI();
            
              //setSoundOn((s) => !s);
            }}
            onPressIn={() => handleIconPressIn(lockScale)}
            onPressOut={() => handleIconPressOut(lockScale)}
          >
            <RNAnimated.View
              style={[
                styles.iconBox,
                {
                  backgroundColor: focusMode
                    ? "transparent"
                    : QuietDeskTheme.colors.iconBox,
                  zIndex: 20,
                  elevation: 10,
                  transform: [{ scale: lockScale }],
                },
              ]}
            >
              <Ionicons
                name={locked ? "lock-closed-outline" : "lock-open-outline"}
                size={38}
                color={
                  locked
                    ? QuietDeskTheme.colors.accentPink
                    : QuietDeskTheme.colors.textSecondary
                }
              />
            </RNAnimated.View>
          </Pressable>

          {/* ⏱ Timer Settings */}
          <Pressable
            disabled={isUIBlocked || focusMode}
            onPress={async () => {
              //if (soundOn) await playSound("tap");
              vibrateUI();
              playIOSSound("tap");
              setShowKeypad(true);
              //setIsRunning(true);
            }}
            onPressIn={() => handleIconPressIn(timerScale)}
            onPressOut={() => handleIconPressOut(timerScale)}
          >
            <RNAnimated.View
              style={[
                styles.iconBox,
                {
                  backgroundColor: focusMode
                    ? "transparent"
                    : QuietDeskTheme.colors.iconBox,
                  zIndex: 20,
                  elevation: 10,
                  transform: [{ scale: timerScale }],
                },
              ]}
            >
              <Ionicons
                name="timer-outline"
                size={38}
                color={
                  isRunning
                    ? QuietDeskTheme.colors.neongreen
                    : QuietDeskTheme.colors.textSecondary
                }
              />
            </RNAnimated.View>
          </Pressable>

          {/* 🎯 Focus Goal */}
          <Pressable
            disabled={isUIBlocked}
            onPress={() => {
              //if (soundOn) playSound("tap");
             vibrateUI();
              playIOSSound("tap");
              handleFocusToggle();
              //setSoundOn((s) => !s);
              handleGoalToggle();
            }}
            onPressIn={() => handleIconPressIn(goalScale)}
            onPressOut={() => handleIconPressOut(goalScale)}
          >
            <RNAnimated.View
              style={[
                styles.iconBox,
                {
                  backgroundColor: focusMode
                    ? "transparent"
                    : QuietDeskTheme.colors.iconBox,
                  zIndex: 20,
                  elevation: 10,
                  transform: [{ scale: goalScale }],
                },
              ]}
            >
              <Image
                source={
                  goalActive
                    ? require("@/assets/images/bullseyeBlue.png")
                    : require("@/assets/images/bullseye.png")
                }
                style={styles.goalIcon}
              />
            </RNAnimated.View>
          </Pressable>
        </RNAnimated.View>

        <View style={styles.quoteCard}>
          <Text style={styles.quoteText}>{quote}</Text>
        </View>

        {showKeypad && (
          <TouchableWithoutFeedback onPress={() => setShowKeypad(false)}>
            <View style={styles.keypadOverlay}>
              <TouchableWithoutFeedback>
                <TimerKeypad
                  onConfirm={(hrs, mins) => {
                    const total = hrs * 3600 + mins * 60;
                    setTotalTime(total);
                    setSeconds(total);
                    setFill(0);
                    setShowKeypad(false);
                  }}
                  onClose={() => setShowKeypad(false)}
                  playSound={playSound}
                  soundOn={soundOn}
                />
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        )}

        <SessionDialog
          visible={showDialog}
          taskName={currentTaskName}
          onClose={() => setShowDialog(false)}
        />
      </View>
    </View>
    //</ScrollView>
  );
}
