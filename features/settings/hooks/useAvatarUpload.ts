import { useState } from 'react';
import { Alert, DeviceEventEmitter } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import axios from '@/lib/api';
import getCachedUser from '@/features/auth/hooks/session/useProfile/getCachedUser';
import updateCachedUser from '@/features/auth/hooks/session/useProfile/updateCachedUser';
import showToast from '@/lib/utils/toast';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';
import appendFile from '@/lib/utils/formData/appendFile';

const MAX_BYTES = 2 * 1024 * 1024; // same limit as the server

/** Pick a photo from the phone and upload it as the profile picture. */
const useAvatarUpload = () => {
  const [uploading, setUploading] = useState(false);

  const pickAndUpload = async () => {
    const res = await DocumentPicker.getDocumentAsync({ type: 'image/*', copyToCacheDirectory: true, multiple: false });
    if (res.canceled || !res.assets?.[0]) return;
    const asset = res.assets[0];

    if (asset.size && asset.size > MAX_BYTES) {
      return Alert.alert('Image too large', 'Please choose an image that is 2 MB or smaller.');
    }

    setUploading(true);
    try {
      const form = new FormData();
      appendFile(form, 'image', { uri: asset.uri, name: asset.name || 'profile.jpg', type: asset.mimeType || 'image/jpeg' });
      const { data } = await axios.post('/api/auth/profile/avatar', form, { headers: { 'Content-Type': 'multipart/form-data' } });

      // Update the shared profile so Settings, the sidebar and this screen change at once.
      const current = getCachedUser();
      if (current && data?.image) {
        const next = { ...current, image: data.image };
        updateCachedUser(next);
        DeviceEventEmitter.emit('auth.changed', { user: next });
      }
      showToast('success', 'Profile picture updated');
    } catch (e) {
      Alert.alert('Upload failed', getErrorMessage(e, 'Could not upload the image.'));
    } finally {
      setUploading(false);
    }
  };

  return { uploading, pickAndUpload };
};

export default useAvatarUpload;
