import React from 'react';
import { Image, View, useWindowDimensions } from 'react-native';
import { SplashScreen } from 'expo-router';

const SPLASH_BLUE = '#1AA3FF';

/** Full-width splash image shown while the session loads; hides the native splash once drawn */
const AppSplash: React.FC = () => {
  const { width } = useWindowDimensions();

  const handleLayout = () => {
    SplashScreen.hideAsync().catch(() => {});
  };

  return (
    <View onLayout={handleLayout} style={{ flex: 1, backgroundColor: SPLASH_BLUE, justifyContent: 'center' }}>
      <Image source={require('@/assets/images/icon.png')} style={{ width, height: width }} resizeMode="contain" />
    </View>
  );
};

export default AppSplash;
