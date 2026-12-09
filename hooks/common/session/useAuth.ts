import useProfile from '@/hooks/common/session/useProfile/useProfile';

const useAuth = () => {
    const { user, loading, refetch } = useProfile();

    return {
        user,
        loading,
        refreshAuth: refetch
    };
};

export default useAuth;
