import { Item } from '@/features/items/types/items';

export const state: { itemCache: Item[]; hasFetchedItemsOnce: boolean; lastItemsFetchAt: number } = { itemCache: [], hasFetchedItemsOnce: false, lastItemsFetchAt: 0 };

// Screens showing the list subscribe here, so a change made anywhere appears at once.
export const listeners = new Set<(list: Item[]) => void>();

export const publish = () => listeners.forEach((fn) => fn(state.itemCache));
