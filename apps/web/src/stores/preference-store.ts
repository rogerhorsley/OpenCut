import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type PreferenceMode = 'straight' | 'gay';

interface PreferenceState {
  mode: PreferenceMode;
  setMode: (mode: PreferenceMode) => void;
  toggleMode: () => void;
}

export const usePreferenceStore = create<PreferenceState>()(
  persist(
    (set) => ({
      mode: 'straight',
      setMode: (mode) => set({ mode }),
      toggleMode: () =>
        set((state) => ({
          mode: state.mode === 'straight' ? 'gay' : 'straight',
        })),
    }),
    {
      name: 'preference-mode',
    }
  )
);
