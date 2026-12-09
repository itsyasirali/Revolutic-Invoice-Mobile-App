import { Item } from '@/features/items/types/items';
import { state, publish } from './shared';

// Cache mutation helpers for instant in-place updates without refetch flicker
const updateItemInCache = (item: Item) => {
    state.lastItemsFetchAt = 0; // next visit re-syncs with the server
    const idx = state.itemCache.findIndex(i => i.id === item.id);
    if (idx >= 0) {
        state.itemCache = [...state.itemCache.slice(0, idx), { ...state.itemCache[idx], ...item }, ...state.itemCache.slice(idx + 1)];
    } else {
        state.itemCache = [item, ...state.itemCache];
    }
    publish();
};

export default updateItemInCache;
