import React from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import InputField from '@/components/ui/InputField';
import ToggleRow from '@/components/records/FormParts/ToggleRow';
import useRecordComments, { type CommentEntity } from '@/hooks/common/data/useRecordComments';
import { colors } from '@/lib/colors';

// Web comments are rich text; show them as plain text here.
const plain = (html: string) =>
  html
    .replace(/<\/(p|div)>|<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();

const CommentsCard: React.FC<{ entityType: CommentEntity; entityId: number | string }> = ({ entityType, entityId }) => {
  const { comments, text, setText, visible, setVisible, busy, send } = useRecordComments(entityType, entityId);

  return (
    <View className="bg-white p-4 rounded-md border border-slate-200 mb-4">
      <Text className="text-lg font-semibold text-ink mb-2">Comments</Text>
      {comments.length === 0 && <Text className="text-muted mb-3">No comments yet.</Text>}
      {comments.map((c) => (
        <View key={c.id} className={`rounded-md px-3 py-2 mb-2 ${c.authorType === 'business' ? 'bg-primary/10' : 'bg-slate-100'}`}>
          <Text className="text-xs text-muted">
            {c.authorType === 'business' ? 'You' : c.authorName || 'Customer'} · {new Date(c.createdAt).toLocaleString()}
            {c.visibleToCustomer === false ? ' · Private' : ''}
          </Text>
          <Text className="text-ink mt-1">{plain(c.message)}</Text>
        </View>
      ))}
      <InputField value={text} onChangeText={setText} placeholder="Write a comment..." multiline maxLength={2000} containerStyle="mb-2" />
      <ToggleRow label="Visible to customer" value={visible} onChange={setVisible} />
      <Pressable onPress={send} disabled={busy || !text.trim()} className={`py-3 rounded-md items-center bg-primary ${!text.trim() ? 'opacity-40' : ''}`}>
        {busy ? <ActivityIndicator size="small" color={colors.white} /> : <Text className="text-white font-bold">Add Comment</Text>}
      </Pressable>
    </View>
  );
};

export default CommentsCard;
