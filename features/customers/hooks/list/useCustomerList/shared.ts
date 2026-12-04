import { Customer } from '@/features/customers/types/customer';

export const state: { customerCache: Customer[]; hasFetchedCustomersOnce: boolean; lastCustomersFetchAt: number } = { customerCache: [], hasFetchedCustomersOnce: false, lastCustomersFetchAt: 0 };

// Screens showing the list subscribe here, so a change made anywhere (details,
// edit form, delete) appears at once without a manual refresh.
export const listeners = new Set<(list: Customer[]) => void>();

export const publish = () => listeners.forEach((fn) => fn(state.customerCache));
