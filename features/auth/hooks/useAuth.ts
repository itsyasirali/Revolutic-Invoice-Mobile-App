import { useProfile } from '@/features/auth/hooks/useProfile';

export const useAuth = () => {
    const { user, loading, refetch } = useProfile();

    return {
        user,
        loading,
        refreshAuth: refetch
    };
};
