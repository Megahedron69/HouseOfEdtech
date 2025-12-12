import {
  NavigationContainerRef,
  createNavigationContainerRef,
} from "@react-navigation/native";
import { RootStackParamList } from "./types";

export const navigationRef: NavigationContainerRef<RootStackParamList> =
  createNavigationContainerRef<RootStackParamList>();
