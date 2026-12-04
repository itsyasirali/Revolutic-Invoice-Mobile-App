export const ACTIVE_ORG_KEY = 'active_org_id';

// Kept in memory too, so the active organization still works if the secure store throws.
export const state: { activeOrgId: string | null } = { activeOrgId: null };
