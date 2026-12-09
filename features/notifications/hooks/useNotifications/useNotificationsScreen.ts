import { useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';
import useNotifications from '@/features/notifications/hooks/useNotifications/useNotifications';
import type { NotificationItem } from '@/features/notifications/types/hooks';
import useNotificationPrefs from '@/features/settings/hooks/useNotificationPrefs';

/** Marks notifications read and opens them */
const useNotificationsScreen = () => {
  const router = useRouter();
  const { items, loading, enabled, markAllRead } = useNotifications();
  const { setPref } = useNotificationPrefs();
  // Counted from the highlighted rows so the number stays while the badge is already cleared.
  const newCount = items.filter((n) => n.unread).length;
  const opened = useRef(false);

  // Opening the screen counts as reading: clear the badge once per visit.
  useEffect(() => {
    if (!opened.current && !loading && enabled) {
      opened.current = true;
      markAllRead();
    }
  }, [loading, enabled, markAllRead]);

  const handleBack = () => (router.canGoBack() ? router.back() : router.replace('/home'));

  const open = (n: NotificationItem) => {
    if (n.kind === 'invoice') {
      const template = n.raw?.templateId && typeof n.raw.templateId === 'object' ? n.raw.templateId : undefined;
      router.push({
        pathname: '/invoices/[id]',
        params: {
          invoiceData: JSON.stringify(n.raw),
          id: String(n.raw.id),
          template: template ? JSON.stringify(template) : undefined,
        },
      });
    } else {
      router.push({ pathname: '/payments/[id]', params: { id: String(n.raw.id), payment: JSON.stringify(n.raw) } });
    }
  };

  return { items, loading, enabled, setPref, newCount, handleBack, open };
};

export default useNotificationsScreen;
