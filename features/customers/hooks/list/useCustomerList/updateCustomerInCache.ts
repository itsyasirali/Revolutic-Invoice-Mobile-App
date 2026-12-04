import { Customer } from '@/features/customers/types/customer';
import { state, publish } from './shared';

// Cache mutation helpers for instant in-place updates without refetch flicker
const updateCustomerInCache = (customer: Customer) => {
    state.lastCustomersFetchAt = 0; // next visit re-syncs with the server
    const idx = state.customerCache.findIndex(c => c.id === customer.id);
    if (idx >= 0) {
        // Merge: the server reply can omit computed fields such as receivables.
        const merged = { ...state.customerCache[idx], ...customer };
        state.customerCache = [...state.customerCache.slice(0, idx), merged, ...state.customerCache.slice(idx + 1)];
    } else {
        state.customerCache = [customer, ...state.customerCache];
    }
    publish();
};

export default updateCustomerInCache;
