
export const isActive = (status?: string) => !String(status || '').toLowerCase().includes('inactive');
