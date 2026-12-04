import React, { createContext, useContext, useEffect, useState } from 'react';
import type { UserRole } from '../types/user';

const STORAGE_KEY = 'kelas_kita_user_identity';

interface UserContextValue {
  userName: string;
  userRole: UserRole | null;
  isIdentified: boolean;
  setIdentity: (name: string, role: UserRole) => void;
  clearIdentity: () => void;
}

const UserContext = createContext<UserContextValue | undefined>(undefined);

interface StoredIdentity {
  userName: string;
  userRole: UserRole;
}

function readStoredIdentity(): StoredIdentity | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredIdentity>;
    if (
      typeof parsed.userName === 'string' &&
      parsed.userName.trim().length > 0 &&
      (parsed.userRole === 'teacher' || parsed.userRole === 'student')
    ) {
      return {
        userName: parsed.userName.trim(),
        userRole: parsed.userRole,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userName, setUserName] = useState<string>(() => readStoredIdentity()?.userName ?? '');
  const [userRole, setUserRole] = useState<UserRole | null>(() => readStoredIdentity()?.userRole ?? null);

  useEffect(() => {
    try {
      if (userName.trim() && userRole) {
        const payload: StoredIdentity = { userName: userName.trim(), userRole };
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } else {
        sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore sessionStorage errors in restricted environments
    }
  }, [userName, userRole]);

  const setIdentity = (name: string, role: UserRole) => {
    setUserName(name.trim());
    setUserRole(role);
  };

  const clearIdentity = () => {
    setUserName('');
    setUserRole(null);
  };

  const isIdentified = userName.trim().length > 0 && userRole !== null;

  return (
    <UserContext.Provider
      value={{
        userName,
        userRole,
        isIdentified,
        setIdentity,
        clearIdentity,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export function useUser(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error('useUser harus digunakan di dalam UserProvider');
  }
  return ctx;
}
