'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'barfi_matching_preferences';
const CHANGE_EVENT = 'barfi:matching-preferences-change';
const DEFAULT_PREFERENCES = { gender: '', preference: 'both' };
const VALID_GENDERS = new Set(['male', 'female']);
const VALID_PREFERENCES = new Set(['male', 'female', 'both']);

let memorySnapshot = null;
let storageWarningShown = false;

function warnStorageFailure(error) {
  if (storageWarningShown) return;
  storageWarningShown = true;
  console.warn('Could not access Barfi matching preferences in local storage.', error);
}

function getSnapshot() {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored !== null) memorySnapshot = stored;
    return stored ?? memorySnapshot;
  } catch (error) {
    warnStorageFailure(error);
    return memorySnapshot;
  }
}

function getServerSnapshot() {
  return null;
}

function subscribe(onChange) {
  if (typeof window === 'undefined') return () => {};
  const onStorage = (event) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      memorySnapshot = event.newValue;
    }
    onChange();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function readPreferences(snapshot) {
  if (!snapshot) return DEFAULT_PREFERENCES;

  try {
    const saved = JSON.parse(snapshot);
    return {
      gender: VALID_GENDERS.has(saved?.gender) ? saved.gender : '',
      preference: VALID_PREFERENCES.has(saved?.preference) ? saved.preference : 'both',
    };
  } catch (error) {
    console.warn('Could not parse saved Barfi matching preferences.', error);
    return DEFAULT_PREFERENCES;
  }
}

export default function useMatchPreferences() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const preferences = useMemo(() => readPreferences(snapshot), [snapshot]);

  const updatePreference = useCallback((key, value) => {
    const validValue = key === 'gender'
      ? VALID_GENDERS.has(value)
      : key === 'preference' && VALID_PREFERENCES.has(value);
    if (!validValue) {
      throw new Error(`Invalid Barfi matching preference for "${key}".`);
    }

    const next = { ...preferences, [key]: value };
    memorySnapshot = JSON.stringify(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, memorySnapshot);
    } catch (error) {
      warnStorageFailure(error);
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, [preferences]);

  const setGender = useCallback((gender) => updatePreference('gender', gender), [updatePreference]);
  const setPreference = useCallback((preference) => updatePreference('preference', preference), [updatePreference]);

  return { ...preferences, setGender, setPreference };
}
