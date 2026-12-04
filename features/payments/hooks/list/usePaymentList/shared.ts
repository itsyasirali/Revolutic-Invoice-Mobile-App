export const paymentsKey = (filter: string) => {
    const params = new URLSearchParams();
    if (filter !== 'all') params.append('status', filter.toLowerCase());
    return `/api/payments?${params.toString()}`;
};
