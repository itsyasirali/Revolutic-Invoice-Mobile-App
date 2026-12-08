import React, { useContext } from 'react';
import { ScrollView } from 'react-native';
import { KeyboardAwareScrollView, type KeyboardAwareScrollViewProps } from 'react-native-keyboard-controller';
import { cssInterop } from 'nativewind';
import { KeyboardLiftedContext } from '@/components/ui/KeyboardLift';

cssInterop(KeyboardAwareScrollView, { className: 'style', contentContainerClassName: 'contentContainerStyle' });

type Props = KeyboardAwareScrollViewProps & { className?: string; children?: React.ReactNode };

/** ScrollView that keeps the focused input above the keyboard. */
const KeyboardScrollView: React.FC<Props> = (props) => {
  // A lifted container has already made room; Android scrolls to the focused input by itself
  if (useContext(KeyboardLiftedContext)) return <ScrollView keyboardShouldPersistTaps="handled" {...props} />;
  return <KeyboardAwareScrollView bottomOffset={24} keyboardShouldPersistTaps="handled" {...props} />;
};

export default KeyboardScrollView;
