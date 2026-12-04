import { createContext } from 'react';
import type { SidebarContextValue } from '@/types/components/layout';

export const SidebarContext = createContext<SidebarContextValue>({
  open: false,
  openSidebar: () => {},
  closeSidebar: () => {},
});
