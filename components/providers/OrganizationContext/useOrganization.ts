import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import type { OrganizationContextType } from '@/types/components/layout';
import OrganizationProvider from './OrganizationProvider';
import OrganizationContext from './OrganizationContext';

const useOrganization = (): OrganizationContextType => {
  const context = useContext(OrganizationContext);
  if (!context) {
    throw new Error('useOrganization must be used within an OrganizationProvider');
  }
  return context;
};

export default useOrganization;
