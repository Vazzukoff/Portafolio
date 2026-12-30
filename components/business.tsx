"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { content } from "@/content";
import { trades, type TradeId } from "@/content/trades";

interface BusinessState {
  name: string;
  setName: (name: string) => void;
  tradeId: TradeId;
  setTradeId: (id: TradeId) => void;
}

const BusinessContext = createContext<BusinessState | null>(null);

/** Guarda el nombre y el rubro que escribe el visitante. No salen de su celular hasta que abre WhatsApp. */
export function BusinessProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState("");
  const [tradeId, setTradeId] = useState<TradeId>(content.defaultTrade);
  const value = useMemo(() => ({ name, setName, tradeId, setTradeId }), [name, tradeId]);
  return <BusinessContext value={value}>{children}</BusinessContext>;
}

export function useBusiness() {
  const state = useContext(BusinessContext);
  if (!state) throw new Error("useBusiness necesita estar dentro de BusinessProvider");
  const trade = trades.find((item) => item.id === state.tradeId) ?? trades[0];
  return { ...state, trade, typedName: state.name.trim().replace(/\s+/g, " ") };
}
