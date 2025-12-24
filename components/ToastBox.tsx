import { QuietDeskTheme } from "@/constants/theme";
import { Text, View } from "react-native";

export const ToastBox = ({ text1, text2 }: any) => {
    return (
        <View
            style={{
                backgroundColor: "#1A1A1A",
                paddingVertical: 18,
                paddingHorizontal: 22,
                borderRadius: 8,
                alignItems: "center",      // 👈 center horizontally
                justifyContent: "center",  // 👈 center vertically
                minWidth: 260,
            }}
        >
            <Text
                style={{
                    color: QuietDeskTheme.colors.accentPink,
                    fontSize: 18,
                    fontWeight: "700",
                    marginBottom: 6,
                    textAlign: "center",
                }}
            >
                ✓ {text1}
            </Text>

            <Text
                style={{
                    color: QuietDeskTheme.colors.textPrimary,
                    fontSize: 14,
                    textAlign: "center",
                    opacity: 0.9,
                }}
            >
                {text2}
            </Text>
        </View>
    );
};
