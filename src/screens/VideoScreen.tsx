import React, { useCallback, useMemo, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import {
  Button,
  Card,
  Chip,
  Icon,
  IconButton,
  ProgressBar,
  SegmentedButtons,
  Text,
  useTheme,
} from "react-native-paper";
import { AVPlaybackStatusSuccess, ResizeMode, Video } from "expo-av";

const STREAMS = {
  primary: {
    label: "Mux Demo",
    uri: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
  },
  alt: {
    label: "Shaka Demo",
    uri: "https://storage.googleapis.com/shaka-demo-assets/angel-one-hls/hls.m3u8",
  },
};

type StreamKey = keyof typeof STREAMS;

const VideoScreen = () => {
  const theme = useTheme();
  const videoRef = useRef<Video | null>(null);
  const [status, setStatus] = useState<AVPlaybackStatusSuccess | null>(null);
  const [activeStream, setActiveStream] = useState<StreamKey>("primary");

  const isPlaying = status?.isLoaded ? status.isPlaying : false;
  const isMuted = status?.isLoaded ? status.isMuted : false;

  const progress = useMemo(() => {
    if (!status?.isLoaded || !status.durationMillis) return 0;
    return status.positionMillis / status.durationMillis;
  }, [status]);

  const togglePlayPause = useCallback(async () => {
    if (!videoRef.current || !status?.isLoaded) return;
    if (status.isPlaying) {
      await videoRef.current.pauseAsync();
    } else {
      await videoRef.current.playAsync();
    }
  }, [status]);

  const toggleMute = useCallback(async () => {
    if (!videoRef.current || !status?.isLoaded) return;
    await videoRef.current.setIsMutedAsync(!status.isMuted);
  }, [status]);

  const seekBy = useCallback(
    async (deltaMs: number) => {
      if (!videoRef.current || !status?.isLoaded) return;
      const next = Math.max(0, status.positionMillis + deltaMs);
      await videoRef.current.setPositionAsync(next);
    },
    [status]
  );

  const openFullscreen = useCallback(async () => {
    if (!videoRef.current) return;
    await videoRef.current.presentFullscreenPlayer();
  }, []);

  const handleStreamChange = useCallback(
    async (nextKey: StreamKey) => {
      setActiveStream(nextKey);
      await videoRef.current?.loadAsync(
        { uri: STREAMS[nextKey].uri },
        { shouldPlay: true, isMuted, positionMillis: 0 },
        true
      );
    },
    [isMuted]
  );

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Card mode="elevated" style={styles.card}>
        <Card.Title
          title="HLS Video Player"
          subtitle="Native controls + custom actions"
          left={(props) => <Icon {...props} source="movie-open" />}
        />
        <Card.Content>
          <SegmentedButtons
            value={activeStream}
            onValueChange={(val) => handleStreamChange(val as StreamKey)}
            buttons={Object.entries(STREAMS).map(([key, stream]) => ({
              value: key,
              label: stream.label,
              icon: key === "primary" ? "video-wireless" : "earth",
            }))}
            style={styles.segmented}
          />

          <View style={styles.playerWrapper}>
            <Video
              ref={videoRef}
              source={{ uri: STREAMS[activeStream].uri }}
              style={styles.video}
              useNativeControls
              resizeMode={ResizeMode.CONTAIN}
              isLooping
              onPlaybackStatusUpdate={(s) => {
                if (s.isLoaded) setStatus(s);
              }}
              posterSource={require("../../assets/splash-icon.png")}
            />
          </View>

          <ProgressBar
            progress={progress}
            color={theme.colors.secondary}
            style={styles.progress}
          />

          <View style={styles.controls}>
            <IconButton
              icon="rewind-10"
              size={28}
              onPress={() => seekBy(-10000)}
            />
            <IconButton
              icon={isPlaying ? "pause-circle" : "play-circle"}
              size={36}
              onPress={togglePlayPause}
            />
            <IconButton
              icon="fast-forward-10"
              size={28}
              onPress={() => seekBy(10000)}
            />
            <IconButton
              icon={isMuted ? "volume-off" : "volume-high"}
              size={28}
              onPress={toggleMute}
            />
            <IconButton icon="fullscreen" size={28} onPress={openFullscreen} />
          </View>

          {/* <Chip icon="clock-outline" style={styles.hint}>
            Streams stay HLS; try switching sources while playing.
          </Chip> */}

          <View style={styles.bottomActions}>
            <Button
              mode="contained"
              icon="skip-backward"
              onPress={() => seekBy(-30000)}
            >
              -30s
            </Button>
            <Button
              mode="contained"
              icon="skip-forward"
              onPress={() => seekBy(30000)}
            >
              +30s
            </Button>
          </View>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    flex: 1,
  },
  segmented: {
    marginBottom: 8,
  },
  playerWrapper: {
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#334155",
    backgroundColor: "#0f172a",
  },
  video: {
    width: "100%",
    height: 260,
    backgroundColor: "#0f172a",
  },
  progress: {
    marginVertical: 10,
    height: 8,
    borderRadius: 8,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  hint: {
    alignSelf: "flex-start",
    marginBottom: 12,
  },
  bottomActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
});

export default VideoScreen;
