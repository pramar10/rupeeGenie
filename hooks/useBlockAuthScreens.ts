// src/hooks/useBlockAuthScreens.ts
import { useEffect } from "react";
import { router } from "expo-router";
import { useSelector } from "react-redux";
import type { RootState } from "@/redux/store";

export const useBlockAuthScreens = () => {
  const { isAuthenticated, checkingAuth } = useSelector(
    (state: RootState) => state.auth
  );

  useEffect(() => {
    // Wait until initial restoreSession is done
    if (checkingAuth) return;

    if (isAuthenticated) {
      // User is already logged in → send to home
      router.replace("/(protected)/(tabs)/(home)");
    }
  }, [isAuthenticated, checkingAuth]);
};