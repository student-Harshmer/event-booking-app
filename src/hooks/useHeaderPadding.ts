import { StatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const useHeaderPadding = () => {
  const { top } = useSafeAreaInsets();
  return top + (StatusBar?.currentHeight ?? 0);
}