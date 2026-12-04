import React, { useEffect, useRef } from 'react';
import { View, Text, Pressable, FlatList, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import useNotifications from '@/features/notifications/hooks/useNotifications/useNotifications';
import formatTimeAgo from '@/features/notifications/hooks/useNotifications/formatTimeAgo';
import type { NotificationItem } from '@/features/notifications/types/hooks';
import useNotificationPrefs from '@/features/settings/hooks/useNotificationPrefs';
import DetailPageHeader from '@/components/ui/DetailPageHeader';
import { colors } from '@/lib/colors';

const NotificationsScreen: React.FC = () => {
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
        pathname: '/invoices/[id]' as any,
        params: { invoiceData: JSON.stringify(n.raw), id: String(n.raw.id), template: template ? JSON.stringify(template) : undefined },
      });
    } else {
      router.push({ pathname: '/payments/[id]' as any, params: { id: String(n.raw.id), payment: JSON.stringify(n.raw) } });
    }
  };

  return (
    <View className="flex-1 bg-slate-100">
      <DetailPageHeader title="Notifications" onBack={handleBack} />

      {!enabled ? (
        <View className="flex-1 items-center justify-center px-8">
          <Ionicons name="notifications-off-outline" size={52} color={colors.icon} />
          <Text className="text-lg mt-3 text-slate-600 font-semibold">Notifications are off</Text>
          <Text className="text-sm mt-1 text-icon text-center">Turn them on to see invoice and payment activity here.</Text>
          <Pressable onPress={() => setPref('enabled', true)} className="mt-5 bg-primary px-6 py-3 rounded-md">
            <Text className="text-white font-bold">Turn on notifications</Text>
          </Pressable>
        </View>
      ) : loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(n) => n.id}
          contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
          ListHeaderComponent={
            items.length > 0 ? (
              <Text className="text-xs font-bold text-icon uppercase tracking-wider mb-2 px-1">
                Recent activity{newCount > 0 ? ` • ${newCount} new` : ''}
              </Text>
            ) : null
          }
          ListEmptyComponent={
            <View className="py-16 items-center">
              <Ionicons name="notifications-off-outline" size={48} color={colors.icon} />
              <Text className="text-lg mt-3 text-muted">You&apos;re all caught up</Text>
              <Text className="text-sm mt-1 text-icon text-center px-8">
                New invoice and payment activity will show up here.
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <Pressable
              onPress={() => open(item)}
              className={`flex-row items-center bg-white rounded-md mb-3 p-4 border shadow-sm ${item.unread ? 'border-primary/30' : 'border-slate-100'}`}
            >
              <View className={`w-11 h-11 rounded-full items-center justify-center mr-3 ${item.kind === 'payment' ? 'bg-emerald-50' : 'bg-primary/10'}`}>
                <Ionicons
                  name={item.kind === 'payment' ? 'cash-outline' : 'receipt-outline'}
                  size={20}
                  color={item.kind === 'payment' ? colors.success : colors.primary}
                />
              </View>
              <View className="flex-1 pr-2">
                <Text className={`text-base ${item.unread ? 'font-bold text-slate-900' : 'font-semibold text-ink'}`} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text className="text-xs text-muted mt-0.5" numberOfLines={1}>
                  {item.description}
                </Text>
                <Text className="text-[11px] text-icon mt-1">{formatTimeAgo(item.time)}</Text>
              </View>
              {item.unread && <View className="w-2.5 h-2.5 rounded-full bg-primary" />}
            </Pressable>
          )}
        />
      )}
    </View>
  );
};

export default NotificationsScreen;
