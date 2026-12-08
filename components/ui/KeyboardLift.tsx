import React, { createContext } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { useReanimatedKeyboardAnimation } from 'react-native-keyboard-controller';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

/** True inside a container that already moves above the keyboard. */
export const KeyboardLiftedContext = createContext(false);

/** Makes room for the keyboard, frame by frame, so its content ends above it. */
const KeyboardLift: React.FC<{ style?: StyleProp<ViewStyle>; children: React.ReactNode }> = ({ style = { flex: 1 }, children }) => {
  const { height } = useReanimatedKeyboardAnimation();
  // height is negative while the keyboard is open
  const lift = useAnimatedStyle(() => ({ paddingBottom: -height.value }));
  return (
    <KeyboardLiftedContext.Provider value>
      <Animated.View style={[style, lift]}>{children}</Animated.View>
    </KeyboardLiftedContext.Provider>
  );
};

export default KeyboardLift;
