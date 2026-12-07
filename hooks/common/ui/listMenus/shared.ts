
// Sort fields and export columns per list, mirroring the web (hooks/common/listMenus.tsx).
export const time = (v: unknown) => {
  const t = v ? new Date(String(v)).getTime() : NaN;
  return Number.isNaN(t) ? null : t;
};

export const customerLabel = (c?: { customerName?: string; companyName?: string } | null) => c?.customerName || c?.companyName || '';
