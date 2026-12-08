import React from 'react';
import { View, Text, Pressable, Linking } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Ionicons } from '@expo/vector-icons';
import IP from '@/lib/native/IP';
import { colors } from '@/lib/colors';
import type { PickedDocument } from '@/features/customers/types/props';

interface Props {
  saved: string[];
  added: PickedDocument[];
  onSaved: (next: string[]) => void;
  onAdded: (next: PickedDocument[]) => void;
}

const fileName = (url: string) => decodeURIComponent(url.split('?')[0].split('/').pop() || 'Document');
const fileUrl = (url: string) => (/^https?:/i.test(url) ? url : `${IP}/${url.replace(/^\//, '')}`);

/** A customer's PDF documents: view, remove and add. */
const CustomerDocumentsField: React.FC<Props> = ({ saved, added, onSaved, onAdded }) => {
  const pick = async () => {
    const res = await DocumentPicker.getDocumentAsync({ type: 'application/pdf', multiple: true, copyToCacheDirectory: true });
    if (res.canceled) return;
    onAdded([...added, ...res.assets.map((a) => ({ uri: a.uri, name: a.name || 'document.pdf', type: a.mimeType || 'application/pdf' }))]);
  };

  const row = (key: string, label: string, onRemove: () => void, onOpen?: () => void) => (
    <View key={key} className="flex-row items-center p-3 mb-2 rounded-md bg-slate-50">
      <Ionicons name="document-text-outline" size={18} color={colors.primary} />
      <Pressable onPress={onOpen} className="flex-1 mx-3">
        <Text className="text-ink" numberOfLines={1}>{label}</Text>
      </Pressable>
      <Pressable onPress={onRemove} hitSlop={8} accessibilityLabel={`Remove ${label}`}>
        <Ionicons name="close" size={20} color={colors.icon} />
      </Pressable>
    </View>
  );

  return (
    <View className="rounded-md p-3 mb-6 bg-white border border-slate-200">
      <Text className="text-lg font-bold mb-3 text-ink">Documents</Text>
      {saved.map((url, i) =>
        row(url, fileName(url), () => onSaved(saved.filter((_, x) => x !== i)), () => Linking.openURL(fileUrl(url))),
      )}
      {added.map((doc, i) => row(`${doc.uri}-${i}`, doc.name, () => onAdded(added.filter((_, x) => x !== i))))}
      <Pressable onPress={pick} className="flex-row items-center justify-center py-3 rounded-md border border-dashed border-line">
        <Ionicons name="attach-outline" size={18} color={colors.primary} />
        <Text className="text-primary font-semibold ml-2">Choose PDF Files</Text>
      </Pressable>
    </View>
  );
};

export default CustomerDocumentsField;
