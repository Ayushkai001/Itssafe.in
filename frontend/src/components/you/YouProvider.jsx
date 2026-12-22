import { useCallback, useEffect, useMemo, useState } from 'react';
import { YouContext } from './context';
import { DAY_BY_KEY, GOAL_KEYS, firstName } from '../../lib/you';

const STORAGE_KEY = 'itssafe.you';
const MAX_NAME = 24;
const EMPTY = { name: '', day: null, goals: [] };

/** What the visitor told us last time. Lives only in this browser; it is never sent anywhere. */
function readStored() {
  try {
    const s = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    return {
      name: typeof s.name === 'string' ? s.name.slice(0, MAX_NAME) : '',
      day: DAY_BY_KEY[s.day] ? s.day : null,
      goals: Array.isArray(s.goals) ? s.goals.filter((g) => GOAL_KEYS.includes(g)) : [],
    };
  } catch {
    return EMPTY;
  }
}

export default function YouProvider({ children }) {
  const [state, setState] = useState(readStored);

  useEffect(() => {
    try {
      if (state.name || state.day || state.goals.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage blocked (private mode): the page still personalises for this visit.
    }
  }, [state]);

  const setName = useCallback((name) => setState((s) => ({ ...s, name: name.slice(0, MAX_NAME) })), []);
  const setDay = useCallback((day) => setState((s) => ({ ...s, day: s.day === day ? null : day })), []);
  const toggleGoal = useCallback(
    (goal) =>
      setState((s) => ({
        ...s,
        goals: s.goals.includes(goal) ? s.goals.filter((g) => g !== goal) : [...s.goals, goal],
      })),
    [],
  );
  const forget = useCallback(() => setState(EMPTY), []);

  const value = useMemo(() => {
    const displayName = firstName(state.name);
    return {
      ...state,
      displayName,
      personalised: Boolean(displayName || state.day || state.goals.length),
      setName,
      setDay,
      toggleGoal,
      forget,
    };
  }, [state, setName, setDay, toggleGoal, forget]);

  return <YouContext.Provider value={value}>{children}</YouContext.Provider>;
}
