import { state, publish } from './shared';

const removeCustomerFromCache = (id: string) => {
    state.customerCache = state.customerCache.filter(c => c.id !== id);
    publish();
};

export default removeCustomerFromCache;
