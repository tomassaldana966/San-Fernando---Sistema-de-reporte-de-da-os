'use client';

import { useState, useEffect, useCallback } from 'react';
import type { UserRole } from '@/lib/definitions';

const ROLE_STORAGE_KEY = 'damage-report-role';

export const useRole = () => {
  const [role, setRoleState] = useState<UserRole | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedRole = window.localStorage.getItem(ROLE_STORAGE_KEY) as UserRole | null;
      if (storedRole) {
        setRoleState(storedRole);
      }
    } catch (error) {
      console.error('Failed to read role from localStorage', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const setRole = useCallback((newRole: UserRole | null) => {
    try {
      setRoleState(newRole);
      if (newRole) {
        window.localStorage.setItem(ROLE_STORAGE_KEY, newRole);
      } else {
        window.localStorage.removeItem(ROLE_STORAGE_KEY);
      }
    } catch (error) {
      console.error('Failed to save role to localStorage', error);
    }
  }, []);

  return { role, setRole, isLoading };
};
