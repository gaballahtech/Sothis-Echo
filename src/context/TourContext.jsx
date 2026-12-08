import { createContext, useCallback, useContext, useState } from 'react';

/**
 * Lets any section request the guided tour without prop drilling.
 * A counter is used instead of a boolean so repeated clicks always restart it.
 * `tourOpen` tracks whether the tour prompt or spotlight is currently on screen,
 * so other overlays (coachmarks) can step aside instead of stacking.
 */
const TourContext = createContext(null);

export function TourProvider({ children }) {
  const [request, setRequest] = useState(0);
  const [tourOpen, setTourOpen] = useState(false);
  const startTour = useCallback(() => setRequest((value) => value + 1), []);

  return (
    <TourContext.Provider value={{ request, startTour, tourOpen, setTourOpen }}>
      {children}
    </TourContext.Provider>
  );
}

export function useTour() {
  const ctx = useContext(TourContext);
  if (!ctx) throw new Error('useTour must be used inside TourProvider');
  return ctx;
}
