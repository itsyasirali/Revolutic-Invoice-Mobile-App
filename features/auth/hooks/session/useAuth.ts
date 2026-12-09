import useProfile from '@/features/auth/hooks/session/useProfile/useProfile';

const useAuth = () => {
    const { user, loading, refetch } = useProfile();

    return {
        user,
        loading,
        refreshAuth: refetch
    };
};

export default useAuth;
