import React, { createContext, useContext, useState, ReactNode } from "react";

type HeaderData = {
  title?: string;
  left?: ReactNode;
  right?: ReactNode;
};

type HeaderContextType = {
  header: HeaderData;
  setHeader: (data: HeaderData) => void;
};

const HeaderContext = createContext<HeaderContextType | undefined>(undefined);

export function HeaderProvider({ children }: { children: ReactNode }) {
  const [header, setHeader] = useState<HeaderData>({});

  return (
    <HeaderContext.Provider value={{ header, setHeader }}>
      {children}
    </HeaderContext.Provider>
  );
}

export function useHeader() {
  const context = useContext(HeaderContext);
  if (!context) {
    throw new Error("useHeader must be used inside HeaderProvider");
  }
  return context;
}
