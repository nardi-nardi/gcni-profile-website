import { createContext, useContext } from 'react';

export const AdminUIContext = createContext(null);
export const useAdminUI = () => useContext(AdminUIContext);
