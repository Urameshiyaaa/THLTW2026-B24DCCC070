import React, { createContext, useContext } from 'react';
import  {useQuanLyVanBang} from '@/models/useQuanLyVanBang';


type AppContextType = ReturnType<typeof useQuanLyVanBang>;
const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const quanLyVanBangStore = useQuanLyVanBang();

  return (
    <AppContext.Provider value={quanLyVanBangStore}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext phải nằm trong AppProvider");
  return context;
};