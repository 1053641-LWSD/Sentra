// src/context/AppContext.tsx
import React, {createContext, useContext, useState, ReactNode} from 'react';

interface Contact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
}

interface AppState {
  user: {name: string; phone: string} | null;
  trustedContacts: Contact[];
  locationSharing: boolean;
  sosPinCode: string;
}

interface AppContextType extends AppState {
  setUser: (user: AppState['user']) => void;
  addContact: (contact: Contact) => void;
  removeContact: (id: string) => void;
  toggleLocationSharing: () => void;
  setSosPinCode: (pin: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({children}: {children: ReactNode}) => {
  const [state, setState] = useState<AppState>({
    user: {name: 'Sarah', phone: '555-0100'},
    trustedContacts: [
      {id: '1', name: 'Mom', phone: '555-0101', relationship: 'Family'},
      {id: '2', name: 'Jessica', phone: '555-0102', relationship: 'Friend'},
    ],
    locationSharing: false,
    sosPinCode: '1234',
  });

  const setUser = (user: AppState['user']) => setState(s => ({...s, user}));
  const addContact = (contact: Contact) =>
    setState(s => ({...s, trustedContacts: [...s.trustedContacts, contact]}));
  const removeContact = (id: string) =>
    setState(s => ({
      ...s,
      trustedContacts: s.trustedContacts.filter(c => c.id !== id),
    }));
  const toggleLocationSharing = () =>
    setState(s => ({...s, locationSharing: !s.locationSharing}));
  const setSosPinCode = (sosPinCode: string) =>
    setState(s => ({...s, sosPinCode}));

  return (
    <AppContext.Provider
      value={{
        ...state,
        setUser,
        addContact,
        removeContact,
        toggleLocationSharing,
        setSosPinCode,
      }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
