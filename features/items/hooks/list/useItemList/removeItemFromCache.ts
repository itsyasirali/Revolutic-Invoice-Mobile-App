import { state, publish } from './shared';

const removeItemFromCache = (id: string) => {
    state.itemCache = state.itemCache.filter(i => i.id !== id);
    publish();
};

export default removeItemFromCache;
