import React from 'react';
import { AppProvider } from '../context/DuLichContext';


const LayoutDuLich: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <AppProvider>
      {children}
    </AppProvider>
  );
};
export default LayoutDuLich;
