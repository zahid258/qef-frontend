'use client';
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode
} from 'react';

interface TournamentContextType {
  tournamentId: number | undefined;
  officialFullName: string | null;
  setTournamentDetails: (id: number, name: string) => void;
}

const TournamentContext = createContext<TournamentContextType | undefined>(
  undefined
);

export const TournamentProvider = ({ children }: { children: ReactNode }) => {
  const [tournamentId, setTournamentId] = useState<number | undefined>();
  const [officialFullName, setOfficialFullName] = useState<string | null>(null);

  useEffect(() => {
    const savedTournamentId = localStorage.getItem('tournamentId');
    const savedOfficialFullName = localStorage.getItem('officialFullName');

    if (savedTournamentId) setTournamentId(Number(savedTournamentId));
    if (savedOfficialFullName) setOfficialFullName(savedOfficialFullName);
  }, []);

  const setTournamentDetails = (id: number, name: string) => {
    setTournamentId(id);
    setOfficialFullName(name);

    localStorage.setItem('tournamentId', id.toString());
    localStorage.setItem('officialFullName', name);
  };

  return (
    <TournamentContext.Provider
      value={{ tournamentId, officialFullName, setTournamentDetails }}
    >
      {children}
    </TournamentContext.Provider>
  );
};

export const useTournament = () => {
  const context = useContext(TournamentContext);

  if (!context) {
    throw new Error('useTournament must be used within a TournamentProvider');
  }
  return context;
};
