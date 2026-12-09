import type { User, UseProfileReturn } from '@/features/auth/types/hooks';
import type { AxiosResponse } from 'axios';

export const state: { cachedUser: User | null; hasFetchedProfileOnce: boolean; lastProfileFetchAt: number; inflightProfile: Promise<AxiosResponse> | null } = { cachedUser: null, hasFetchedProfileOnce: false, lastProfileFetchAt: 0, inflightProfile: null };
