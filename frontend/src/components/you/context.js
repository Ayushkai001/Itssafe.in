import { createContext, useContext } from 'react';

export const YouContext = createContext({
  name: '',
  displayName: '',
  day: null,
  goals: [],
  personalised: false,
  setName: () => {},
  setDay: () => {},
  toggleGoal: () => {},
  forget: () => {},
});

export function useYou() {
  return useContext(YouContext);
}
