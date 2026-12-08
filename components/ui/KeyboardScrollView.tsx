import React, { createContext, useContext, useState } from 'react';
import { KeyboardAwareScrollView, useKeyboardHandler, type KeyboardAwareScrollViewProps } from 'react-native-keyboard-controller';
import { runOnJS } from 'react-native-reanimated';
import { cssInterop } from 'nativewind';

cssInterop(KeyboardAwareScrollView, { className: 'style', contentContainerClassName: 'contentContainerStyle' });

/** True inside a container that already moves above the keyboard (StandardModal). */
export const KeyboardLiftedContext = createContext(false);

type Props = KeyboardAwareScrollViewProps & { className?: string; children?: React.ReactNode };

/** ScrollView that keeps the focused input above the keyboard. */
const KeyboardScrollView: React.FC<Props> = (props) => {
  const lifted = useContext(KeyboardLiftedContext);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useKeyboardHandler(
    {
      onStart: (e) => {
        'worklet';
        if (e.height > 0) runOnJS(setKeyboardHeight)(e.height);
      },
    },
    [],
  );

  return (
    <KeyboardAwareScrollView
      bottomOffset={24}
      keyboardShouldPersistTaps="handled"
      // A lifted container has already made room, so no extra blank space is added
      extraKeyboardSpace={lifted ? -keyboardHeight : 0}
      {...props}
    />
  );
};

export default KeyboardScrollView;
