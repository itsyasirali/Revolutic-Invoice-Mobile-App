import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { SidebarContext } from './shared';

const useSidebar = () => useContext(SidebarContext);

export default useSidebar;
