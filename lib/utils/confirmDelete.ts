import { Alert } from 'react-native';
import type { ConfirmDeleteOptions } from '@/types/lib';

// One delete confirmation for every feature (Cancel / Delete).
const confirmDelete = ({ title = 'Delete', message = 'Are you sure?', onConfirm }: ConfirmDeleteOptions) =>
  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: onConfirm },
  ]);

export default confirmDelete;
