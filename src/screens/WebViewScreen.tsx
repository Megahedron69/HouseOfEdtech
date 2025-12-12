import React, { useCallback, useMemo, useRef, useState } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import { Button, Card, Chip, Icon, Text, useTheme } from "react-native-paper";
import { WebView } from "react-native-webview";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { scheduleNotification } from "../services/notifications";
import { RootStackParamList } from "../navigation/types";

const SITE_URL = "https://houseofedtech.in/";

const WebViewScreen = () => {
  const theme = useTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasSentLoadNotification, setHasSentLoadNotification] = useState(false);
  const webViewRef = useRef<WebView>(null);

  const webViewHeight = useMemo(
    () => Dimensions.get("window").height * 0.55,
    []
  );

  const handleFirstLoad = useCallback(async () => {
    setIsLoaded(true);
    if (!hasSentLoadNotification) {
      setHasSentLoadNotification(true);
      await scheduleNotification({
        title: "House of EdTech is ready",
        body: "Explore the site, then hop over to the video stream when you are ready.",
        data: { screen: "WebView" },
        delaySeconds: 2,
      });
    }
  }, [hasSentLoadNotification]);

  const notifyLatest = useCallback(async () => {
    await scheduleNotification({
      title: "Fresh update queued",
      body: "Your quick digest will ping in a couple of seconds.",
      delaySeconds: 2,
    });
  }, []);

  const notifyVideoCTA = useCallback(async () => {
    await scheduleNotification({
      title: "Jump into the livestream",
      body: "Tap to open the video player with HLS controls.",
      data: { screen: "Video" },
      delaySeconds: 4,
    });
  }, []);

  const openVideoPage = useCallback(() => {
    navigation.navigate("Video");
  }, [navigation]);

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Card mode="elevated" style={styles.card}>
        <Card.Title
          title="House of EdTech"
          subtitle="Embedded site"
          left={(props) => <Icon {...props} source="web" />}
        />

        <Card.Content>
          <Chip
            icon="clock"
            compact
            style={styles.chip}
            selectedColor={theme.colors.secondary}
          >
            Loads optimized, cached webview
          </Chip>

          <View style={[styles.webviewWrapper, { height: webViewHeight }]}>
            <WebView
              ref={webViewRef}
              source={{ uri: SITE_URL }}
              startInLoadingState
              cacheMode="LOAD_DEFAULT"
              javaScriptEnabled
              domStorageEnabled
              setBuiltInZoomControls={false}
              onLoadEnd={handleFirstLoad}
              renderLoading={() => (
                <View style={styles.loader}>
                  <Icon
                    source="progress-helper"
                    size={40}
                    color={theme.colors.secondary}
                  />
                  <Text style={styles.loaderText}>Warming up the site...</Text>
                </View>
              )}
            />
          </View>

          <Text style={styles.helperText} variant="bodyMedium">
            Buttons below trigger native notifications (2-5s delay) and let you
            jump to the video experience.
          </Text>
        </Card.Content>
      </Card>

      <View style={styles.actions}>
        <Button
          mode="contained"
          icon="bell"
          style={styles.button}
          onPress={notifyLatest}
        >
          Notify in 2s
        </Button>

        <Button
          mode="contained-tonal"
          icon="video"
          style={styles.button}
          onPress={notifyVideoCTA}
        >
          Notify & open video
        </Button>
      </View>

      <Button
        mode="contained"
        icon="play-circle"
        onPress={openVideoPage}
        style={styles.fullWidthButton}
      >
        Go to Video Player
      </Button>

      {!isLoaded && (
        <Text variant="labelSmall" style={styles.loadingHint}>
          Loading the site... notifications stay native (not handled inside the
          web view).
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  card: {
    flex: 1,
  },
  chip: {
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  webviewWrapper: {
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#334155",
    backgroundColor: "#0f172a",
  },
  loader: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  loaderText: {
    color: "#94a3b8",
  },
  helperText: {
    marginTop: 10,
    color: "#cbd5e1",
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
  },
  fullWidthButton: {
    width: "100%",
  },
  loadingHint: {
    textAlign: "center",
    color: "#94a3b8",
  },
});

export default WebViewScreen;
