import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Alert, DeviceEventEmitter } from 'react-native';
import axios from '@/lib/api';
import clearStoredToken from '@/lib/native/authToken/clearStoredToken';
import getErrorMessage from '@/lib/utils/errors/getErrorMessage';

const useLogout = () => {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const logout = async () => {
        setLoading(true);
        try {
            await axios.post('/api/auth/logout');
            DeviceEventEmitter.emit('auth.changed');
            Alert.alert('Success', 'Logged out successfully');
            router.replace('/auth');
        } catch (error) {
            console.error('Logout failed:', error);
            Alert.alert('Error', getErrorMessage(error, 'Failed to logout'));
        } finally {
            await clearStoredToken();
            setLoading(false);
        }
    };

    return { logout, loading };
};

export default useLogout;
