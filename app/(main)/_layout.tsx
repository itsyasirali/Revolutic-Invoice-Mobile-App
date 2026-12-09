import React, { useEffect } from 'react';
import { Stack, usePathname, useRouter } from 'expo-router';
import { View, BackHandler } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/lib/colors';
import Sidebar from '@/components/layout/Sidebar';
import SidebarProvider from '@/components/providers/SidebarContext/SidebarProvider';

const TAB_LIST_PATHS = [
  '/customers',
  '/customers',
  '/items',
  '/items',
  '/projects',
  '/expenses',
  '/time-tracking',
  '/quotes',
  '/reports',
  '/invoices',
  '/invoices',
  '/payments',
];

const ScreensLayout = () => {
  const pathname = usePathname();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const onBackPress = () => {
      // 1. If we are on Home/Dashboard, allow default Android back behavior (exit app)
      if (pathname === '/home') {
        return false;
      }

      // 2. If on any main tab list screen, return to Home/Dashboard
      if (TAB_LIST_PATHS.some((p) => pathname === p || pathname.startsWith(p + '?'))) {
        router.replace('/home');
        return true;
      }

      // 3. If on organization setup, allow back navigation or let system exit
      if (pathname.includes('/organization-setup')) {
        if (router.canGoBack()) {
          router.back();
          return true;
        }
        return false;
      }

      // 4. For detail or sub-screens, go back in stack if possible
      if (router.canGoBack()) {
        router.back();
        return true;
      }

      // 5. Fallback: navigate to Home
      router.replace('/home');
      return true;
    };

    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => subscription.remove();
  }, [pathname, router]);

  const hideSidebar = pathname.includes('/organization-setup');

  return (
    <SidebarProvider>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        {/* Keeps every screen above the Android 3-button navigation bar */}
        <View style={{ flex: 1, paddingBottom: insets.bottom, backgroundColor: colors.background }}>
          <Stack screenOptions={{ headerShown: false }} />
        </View>
        {!hideSidebar && <Sidebar />}
      </View>
    </SidebarProvider>
  );
};

export default ScreensLayout;
