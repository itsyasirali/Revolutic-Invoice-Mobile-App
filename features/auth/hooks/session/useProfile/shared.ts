import type { User, UseProfileReturn } from '@/features/auth/types/hooks';

export const state: { cachedUser: User | null; hasFetchedProfileOnce: boolean; lastProfileFetchAt: number; inflightProfile: Promise<any> | null } = { cachedUser: null, hasFetchedProfileOnce: false, lastProfileFetchAt: 0, inflightProfile: null };
