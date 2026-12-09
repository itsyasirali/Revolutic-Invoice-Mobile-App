import type { OrganizationData } from '@/features/organization/types/organization';
export interface User {
    id: string | number;
    name?: string;
    firstName?: string;
    lastName?: string;
    email: string;
    companyName?: string;
    organizationId?: number | null;
    organization?: OrganizationData | null;
    /** Profile picture: an https URL or a path on the server. */
    image?: string | null;
}

export interface UseProfileReturn {
    user: User | null;
    loading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}
