import { Ionicons } from "@expo/vector-icons";
import { MotiView, MotiText, AnimatePresence } from "moti";
import { Easing } from "react-native-reanimated";

export const AnimatedMorphingButton = ({ isLoading, isSuccess }) => {
  return (
    <MotiView
      from={{ width: "100%" }}
      animate={{
        width: isLoading || isSuccess ? 60 : "100%",
        borderRadius: isLoading || isSuccess ? 60 : 16,
      }}
      transition={{
        type: "timing",
        duration: 600,
        easing: Easing.out(Easing.exp),
      }}
      style={{
        height: 56,
        backgroundColor: "#00D6E7",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 26,
      }}
    >
      {/** LOADING DOTS */}
      {isLoading && !isSuccess && (
        <MotiView
          style={{ flexDirection: "row", gap: 6 }}
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {[0, 1, 2].map((i) => (
            <MotiView
              key={i}
              from={{ scale: 0.4, opacity: 0.4 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                loop: true,
                repeatReverse: true,
                delay: i * 150,
              }}
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: "#0A0F14",
              }}
            />
          ))}
        </MotiView>
      )}

      {/** SUCCESS CHECKMARK */}
      {isSuccess && (
        <MotiView
          from={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "timing", duration: 500 }}
        >
          <Ionicons name='checkmark' size={34} color='#0A0F14' />
        </MotiView>
      )}

      {/** DEFAULT TEXT */}
      {!isLoading && !isSuccess && (
        <MotiText
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            fontSize: 17,
            fontWeight: "600",
            color: "#0A0F14",
          }}
        >
          Log In
        </MotiText>
      )}
    </MotiView>
  );
};