import { withSpring, withTiming } from "react-native-reanimated";

export const springConfig = {
  damping: 20,
  stiffness: 90,
  mass: 1,
};

export const timingConfig = {
  duration: 300,
};

export const fadeIn = (value: number) => {
  "worklet";
  return withTiming(value, { duration: 400 });
};

export const slideIn = (value: number) => {
  "worklet";
  return withSpring(value, springConfig);
};
