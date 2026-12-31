'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { MotionConfig } from 'motion/react';
import { auth, authFetch, logOut, signInWithGoogle } from '@/src/lib/firebase';

export interface AppUserProfile {
  id: number;
  email: string;
  name: string;
  phone: string;
  state: string;
  city: string;
  qualification: string;
  role: 'student' | 'admin' | string;
}

interface AppContextValue {
  firebaseUser: User | null;
  profile: AppUserProfile | null;
  authLoading: boolean;
  signIn: () => Promise<void>;
  signOutUser: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  compareSlugs: string[];
  toggleCompare: (slug: string) => void;
  clearCompare: () => void;
  savedIds: number[];
  toggleSaveCollege: (collegeId: number) => Promise<boolean>;
}

const AppContext = createContext<AppContextValue | null>(null);

const COMPARE_KEY = 'rudra_campus_compare_slugs';

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AppUserProfile | null>(null);
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [authLoading, setAuthLoading] = useState(true);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(COMPARE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((s): s is string => typeof s === 'string').slice(0, 3);
          queueMicrotask(() => setCompareSlugs(valid));
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!auth.currentUser) {
      setProfile(null);
      setSavedIds([]);
      return;
    }
    try {
      const res = await authFetch('/api/student/me');
      if (res.ok) {
        const data = await res.json();
        setProfile(data.user ?? null);
        setSavedIds(
          Array.isArray(data.savedColleges)
            ? data.savedColleges.map((c: { id: number }) => c.id)
            : [],
        );
      }
    } catch {
      // Keep graceful state
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setFirebaseUser(u);
      if (u) {
        await refreshProfile();
      } else {
        setProfile(null);
        setSavedIds([]);
      }
      setAuthLoading(false);
    });
    return () => unsub();
  }, [refreshProfile]);

  const signIn = useCallback(async () => {
    await signInWithGoogle();
    await refreshProfile();
  }, [refreshProfile]);

  const signOutUser = useCallback(async () => {
    await logOut();
    setProfile(null);
    setSavedIds([]);
  }, []);

  const toggleCompare = useCallback((slug: string) => {
    setCompareSlugs((prev) => {
      let next: string[];
      if (prev.includes(slug)) {
        next = prev.filter((item) => item !== slug);
      } else {
        next = prev.length >= 3 ? [...prev.slice(1), slug] : [...prev, slug];
      }
      try {
        window.localStorage.setItem(COMPARE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  const clearCompare = useCallback(() => {
    setCompareSlugs([]);
    try {
      window.localStorage.removeItem(COMPARE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const toggleSaveCollege = useCallback(
    async (collegeId: number): Promise<boolean> => {
      if (!auth.currentUser) return false;
      const isSaved = savedIds.includes(collegeId);
      const res = isSaved
        ? await authFetch(`/api/student/saved?collegeId=${collegeId}`, {
            method: 'DELETE',
          })
        : await authFetch('/api/student/saved', {
            method: 'POST',
            body: JSON.stringify({ collegeId }),
          });
      if (res.ok) {
        setSavedIds((prev) =>
          isSaved ? prev.filter((id) => id !== collegeId) : [...prev, collegeId],
        );
        return true;
      }
      return false;
    },
    [savedIds],
  );

  return (
    <MotionConfig reducedMotion="user">
      <AppContext.Provider
        value={{
          firebaseUser,
          profile,
          authLoading,
          signIn,
          signOutUser,
          refreshProfile,
          compareSlugs,
          toggleCompare,
          clearCompare,
          savedIds,
          toggleSaveCollege,
        }}
      >
        {children}
      </AppContext.Provider>
    </MotionConfig>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProviders');
  return ctx;
}
