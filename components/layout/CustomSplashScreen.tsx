import React, { useEffect, useRef } from 'react';
import { View, Text, Image, Animated, Easing, StatusBar } from 'react-native';
import { SplashScreen } from 'expo-router';
import { colors } from '@/lib/colors';

// Same logo, centre position and background as the native splash (app.json)
const LOGO_SIZE = 200;

/**
 * In-app splash, shown while the session and fonts load. It continues straight
 * from the native splash (same blue background and logo) so there is no flash.
 */
const CustomSplashScreen = () => {
  const text = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(text, { toValue: 1, duration: 350, delay: 150, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [text]);

  return (
    <View
      onLayout={() => SplashScreen.hideAsync().catch(() => {})}
      style={{ flex: 1, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 }}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

      {/* Logo is visible from the first frame, so it continues the native splash */}
      <Image
        source={require('../../assets/images/adaptive-icon.png')}
        style={{ width: LOGO_SIZE, height: LOGO_SIZE }}
        resizeMode="contain"
      />

      <Animated.View
        style={{
          position: 'absolute',
          top: '50%',
          marginTop: LOGO_SIZE / 2 + 8,
          alignItems: 'center',
          opacity: text,
          transform: [{ translateY: text.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) }],
        }}
      >
        <Text style={{ color: colors.white, textShadowColor: 'rgba(0,0,0,0.35)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4, fontSize: 30, fontWeight: '800', letterSpacing: 0.5 }}>InvoiceSmarty</Text>
        <Text style={{ color: colors.white, textShadowColor: 'rgba(0,0,0,0.35)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4, fontSize: 15, fontWeight: '600', marginTop: 6, textAlign: 'center' }}>
          Smarter Invoicing for Your Business
        </Text>
      </Animated.View>
    </View>
  );
};

export default CustomSplashScreen;
