import "react-native-gesture-handler";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import { Provider as PaperProvider } from "react-native-paper";

import { navigationRef } from "./src/navigation/navigationRef";
import { RootStackParamList } from "./src/navigation/types";
import WebViewScreen from "./src/screens/WebViewScreen";
import VideoScreen from "./src/screens/VideoScreen";
import { initializeNotifications } from "./src/services/notifications";
import { navigationTheme, paperTheme } from "./src/theme";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  useEffect(() => {
    const teardown = initializeNotifications(navigationRef);
    return () => teardown?.();
  }, []);

  return (
    <PaperProvider theme={paperTheme}>
      <NavigationContainer ref={navigationRef} theme={navigationTheme}>
        <StatusBar style="light" />
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: paperTheme.colors.surface },
            headerTintColor: paperTheme.colors.onSurface,
            contentStyle: { backgroundColor: paperTheme.colors.background },
          }}
        >
          <Stack.Screen
            name="WebView"
            component={WebViewScreen}
            options={{ title: "Discover" }}
          />
          <Stack.Screen
            name="Video"
            component={VideoScreen}
            options={{ title: "Video Player" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
