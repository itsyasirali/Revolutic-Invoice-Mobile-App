import { Stack, router, useSegments, useGlobalSearchParams, SplashScreen } from 'expo-router';
import { LogBox, StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { useEffect, useState } from 'react';
import '../global.css';
import useAuth from '@/features/auth/hooks/session/useAuth';
import useIntroSeen from '@/hooks/common/ui/useIntroSeen';
import OrganizationProvider from '@/components/providers/OrganizationContext/OrganizationProvider';
import useOrganization from '@/components/providers/OrganizationContext/useOrganization';
import {
  useFonts,
  Roboto_400Regular,
  Roboto_500Medium,
  Roboto_700Bold,
} from '@expo-google-fonts/roboto';

LogBox.ignoreLogs([
  "Couldn't find a navigation context",
  "Couldn't find a navigation context. Have you wrapped your app with 'NavigationContainer'?",
  "CssInterop upgrade warning",
  "Converting View to Pressable",
  "setLayoutAnimationEnabledExperimental",
]);

// Keep native splash screen visible while loading resources
SplashScreen.preventAutoHideAsync().catch(() => {});

const RootLayoutNav = () => {
  const { user, loading: authLoading } = useAuth();
  const { organization, loading: orgLoading } = useOrganization();
  const segments = useSegments();
  const params = useGlobalSearchParams<{ mode?: string }>();
  const { introSeen, introReady } = useIntroSeen();
  const [isReady, setIsReady] = useState(false);

  const [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_500Medium,
    Roboto_700Bold,
  });

  const loading = authLoading || (user ? orgLoading : false) || !fontsLoaded || !introReady;

  // Only the native splash is used: it stays up until the session, fonts and routing are ready.
  useEffect(() => {
    if (!loading && isReady) SplashScreen.hideAsync().catch(() => {});
  }, [loading, isReady]);

  useEffect(() => {
    if (loading) return;

    const performRouting = () => {
      setIsReady(true);

      const inAuthGroup = segments[0] === 'auth';
      const inScreensGroup = (segments[0] as string) === '(main)';
      const isOrgSetup =
        (segments[0] as string) === '(main)' && (segments[1] as string) === 'organization-setup';
      const atOnboarding =
        segments[0] === undefined || (segments[0] as string) === 'index';
      const isExplicitlyAddingNewOrg = isOrgSetup && params?.mode === 'new';

      if (!user) {
        if (!introSeen) {
          // First launch after install: show the intro once.
          if (!atOnboarding) router.replace('/');
        } else if (!inAuthGroup) {
          // Intro already seen: signed-out users go straight to login.
          router.replace('/auth');
        }
      } else {
        const activeOrg = organization || (user as any)?.organization;
        if (!activeOrg) {
          // Authenticated but no organization set up yet
          if (!isOrgSetup) {
            router.replace('/organization-setup' as any);
          }
        } else {
          // Authenticated and has organization
          // If on onboarding, auth, or org-setup without mode=new -> go to Dashboard
          if (!inScreensGroup || inAuthGroup || (isOrgSetup && !isExplicitlyAddingNewOrg)) {
            router.replace('/home');
          }
        }
      }
    };

    performRouting();
  }, [user, organization, loading, segments, isReady, params?.mode, introSeen]);

  // Native splash is still visible while loading, so render nothing yet
  if (loading || !isReady) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }} />
  );
};

const RootLayout = () => {
  return (
    <KeyboardProvider>
      <SafeAreaProvider>
        {/* Dark status bar icons for the light screens; a screen with a dark top overrides this while it is open */}
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
        <OrganizationProvider>
          <RootLayoutNav />
        </OrganizationProvider>
      </SafeAreaProvider>
    </KeyboardProvider>
  );
};

export default RootLayout;
