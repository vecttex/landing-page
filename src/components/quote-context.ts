import { createContext, useContext } from "react";

/* Contexto da janelinha de orçamento — mesmo padrão de theme/context.ts:
   o provider (QuoteModal.tsx) monta uma vez no Layout e qualquer CTA do
   site abre o fluxo com `openQuote()`, sem navegar para outra página. */

export type QuoteContextValue = {
  /** Abre a janelinha de pedido de orçamento. */
  openQuote: () => void;
};

export const QuoteContext = createContext<QuoteContextValue>({
  openQuote: () => {},
});

export function useQuote() {
  return useContext(QuoteContext);
}
