import type { DropdownOption } from '@/types/components/ui';

type CustomerSource = {
  id: string | number;
  customerName?: string;
  companyName?: string;
  email?: string;
  contacts?: { email?: string }[];
};

/** One customer as a clear dropdown row: avatar initials, name, then company and email. */
const toCustomerOption = (c: CustomerSource): DropdownOption => {
  const label = c.customerName || c.companyName || 'Unknown Customer';
  const email = c.email || c.contacts?.[0]?.email;
  const company = c.companyName && c.companyName !== label ? c.companyName : '';
  return {
    label,
    value: c.id,
    sublabel: [company, email].filter(Boolean).join(' • ') || undefined,
    initials: label.trim().slice(0, 1).toUpperCase(),
  };
};

export default toCustomerOption;
