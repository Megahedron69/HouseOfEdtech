import { NavigationContainerRef } from "@react-navigation/native";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { RootStackParamList } from "../navigation/types";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export type NotificationNavigationRef =
  NavigationContainerRef<RootStackParamList> | null;

const ensurePermissionsAsync = async () => {
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  if (existingStatus === "granted") return true;

  const { status } = await Notifications.requestPermissionsAsync();
  return status === "granted";
};

const configureAndroidChannelAsync = async () => {
  if (Platform.OS !== "android") return;

  await Notifications.setNotificationChannelAsync("default", {
    name: "Default",
    importance: Notifications.AndroidImportance.MAX,
    lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
    sound: "default",
  });
};

const ensureReadyAsync = async () => {
  const granted = await ensurePermissionsAsync();
  if (!granted) {
    throw new Error("Notification permission not granted");
  }
  await configureAndroidChannelAsync();
};

export const initializeNotifications = (
  navigationRef: NotificationNavigationRef
) => {
  const bootstrap = async () => {
    try {
      await ensureReadyAsync();
    } catch (error) {
      console.warn("Notifications not ready", error);
    }
  };

  bootstrap();

  const responseSub = Notifications.addNotificationResponseReceivedListener(
    (response) => {
      const screen = response.notification.request.content.data?.screen as
        | keyof RootStackParamList
        | undefined;
      if (screen && navigationRef?.isReady()) {
        navigationRef.navigate(screen);
      }
    }
  );

  return () => {
    responseSub.remove();
  };
};

export type NotificationRequest = {
  title: string;
  body: string;
  data?: Record<string, unknown>;
  delaySeconds?: number;
};

const withMinimumDelay = (delaySeconds?: number) => {
  if (delaySeconds === undefined) return 2;
  return Math.min(5, Math.max(2, delaySeconds));
};

export const scheduleNotification = async ({
  title,
  body,
  data,
  delaySeconds,
}: NotificationRequest) => {
  try {
    await ensureReadyAsync();
  } catch (error) {
    console.warn("Notification permission missing", error);
    return null;
  }

  const seconds = withMinimumDelay(delaySeconds);
  return Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
      data,
      sound: "default",
    },
    trigger: { type: "timeInterval", seconds },
  });
};
