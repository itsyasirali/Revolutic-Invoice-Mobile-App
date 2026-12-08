import React, { useState } from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import useCustomerPortal from '@/features/customers/hooks/details/useCustomerPortal';
import { colors } from '@/lib/colors';

/** Shown when the customer has a contact email, like the web card. */
const CustomerPortalCard: React.FC<{ customerId: number | string; emails: string[] }> = ({ customerId, emails }) => {
  const { users, busy, invite, remove } = useCustomerPortal(customerId);
  const [choosing, setChoosing] = useState(false);
  // Same as the web: once a contact is invited or active, no second one can be enabled
  const enabled = users.some((u) => u.status !== 'Disabled');

  if (emails.length === 0 && users.length === 0) return null;

  return (
    <View className="bg-white p-4 rounded-md border border-slate-100 mb-4">
      <Text className="text-lg font-semibold text-ink mb-2">Customer Portal</Text>
      {users.map((u) => (
        <View key={u.id} className="flex-row items-center py-2 border-b border-slate-50">
          <View className="flex-1 pr-2">
            <Text className="text-ink" numberOfLines={1}>{u.email}</Text>
            <Text className="text-xs text-muted">{u.status}</Text>
          </View>
          {u.status !== 'Active' && (
            <Pressable onPress={() => invite(u.email)} disabled={busy} hitSlop={8} className="mr-4">
              <Text className="text-primary font-semibold">Resend</Text>
            </Pressable>
          )}
          {u.status !== 'Disabled' && (
            <Pressable onPress={() => remove(u)} hitSlop={8}>
              <Text className="text-danger-dark font-semibold">Remove</Text>
            </Pressable>
          )}
        </View>
      ))}

      {!enabled && emails.length > 0 && (
        <>
          {choosing &&
            emails.map((email) => (
              <Pressable
                key={email}
                disabled={busy}
                onPress={async () => {
                  await invite(email);
                  setChoosing(false);
                }}
                className="py-3 px-3 mt-2 rounded-md border border-slate-200"
              >
                <Text className="text-ink">Send invitation to {email}</Text>
              </Pressable>
            ))}

          <Pressable onPress={() => setChoosing((v) => !v)} disabled={busy} className="mt-3 py-3 rounded-md items-center bg-primary">
            {busy ? (
              <ActivityIndicator size="small" color={colors.white} />
            ) : (
              <Text className="text-white font-bold">{choosing ? 'Cancel' : 'Enable Portal'}</Text>
            )}
          </Pressable>
        </>
      )}
    </View>
  );
};

export default CustomerPortalCard;
