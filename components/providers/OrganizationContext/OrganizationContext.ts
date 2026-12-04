import { createContext } from 'react';
import type { OrganizationContextType } from '@/types/components/layout';

const OrganizationContext = createContext<OrganizationContextType | undefined>(
  undefined
);

export default OrganizationContext;
