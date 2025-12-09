import { ThemeProvider } from "@/context/ThemeContext";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import React, { useCallback, useEffect, useState } from "react";
import { View } from "react-native";
import { store } from "../redux/store";
import { Provider, useSelector, useDispatch } from "react-redux";
import { getAccessToken } from "@/utils/secureStorage";
import { restoreSession } from "@/redux/slices/authSlices";
import ToastManager from "toastify-react-native";

SplashScreen.preventAutoHideAsync();

type RootState = ReturnType<typeof store.getState>;
const useAppSelector: typeof useSelector = useSelector;
const useAppDispatch = () => useDispatch<typeof store.dispatch>();

// ---- Inner component that knows about Redux/auth ----
const AppNavigator: React.FC<{ onLayoutRootView: () => void }> = ({
  onLayoutRootView,
}) => {
  const dispatch = useAppDispatch();
  const [authChecked, setAuthChecked] = useState(false);
  const isAuthenticated = useAppSelector(
    (state: RootState) => state.auth?.isAuthenticated
  );
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = await getAccessToken();
        // you can also get user JSON if you stored it
        if (token) {
          dispatch(restoreSession({ token }));
        }
      } finally {
        setAuthChecked(true);
      }
    };

    initAuth();
  }, [dispatch]);

  // Keep splash screen while we don't know auth state
  if (!authChecked) {
    return null;
  }
  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <Stack
        screenOptions={{ headerShown: false }}
        initialRouteName={isAuthenticated ? "(protected)" : "(auth)"}
      >
        <Stack.Screen name='(auth)' options={{ headerShown: false }} />
        <Stack.Screen name='(protected)' options={{ headerShown: false }} />
      </Stack>
      <StatusBar style='light' />
      <ToastManager />
    </View>
  );
};

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    InterRegular: require("../assets/fonts/Inter-Regular.ttf"),
    InterMedium: require("../assets/fonts/Inter-Medium.ttf"),
    InterBold: require("../assets/fonts/Inter-Bold.ttf"),
  });

  // Hide splash AFTER fonts are ready and first layout is done
  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await Promise.resolve(); // slight delay ensures proper mount
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <Provider store={store}>
      <ThemeProvider>
        <AppNavigator onLayoutRootView={onLayoutRootView} />
      </ThemeProvider>
    </Provider>
  );
}
