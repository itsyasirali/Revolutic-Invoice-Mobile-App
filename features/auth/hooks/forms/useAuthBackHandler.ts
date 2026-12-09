import { useCallback } from 'react';
import { Alert, BackHandler } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { Router } from 'expo-router';
import type { Step } from '@/features/auth/types';

/** Android back button: leave the code step first, then go back or ask to exit */
const useAuthBackHandler = (step: Step, router: Router, onLeaveStep: () => void) => {
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (step !== 'form') {
          onLeaveStep();
          return true;
        }
        if (router.canGoBack()) {
          router.back();
          return true;
        }
        Alert.alert('Exit App', 'Are you sure you want to exit?', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'OK', onPress: () => BackHandler.exitApp() },
        ]);
        return true;
      };
      const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => backHandler.remove();
    }, [router, step, onLeaveStep]),
  );
};

export default useAuthBackHandler;
