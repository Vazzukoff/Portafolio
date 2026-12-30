"use client";

import { useRef } from "react";
import { content } from "@/content";
import { trades } from "@/content/trades";
import { useBusiness } from "./business";

/** Nombre y rubro del negocio: lo que se escribe aquí aparece en el celular de muestra. */
export function NameForm() {
  const { name, setName, tradeId, setTradeId } = useBusiness();
  const form = useRef<HTMLFormElement>(null);

  // En el celular el teclado tapa media pantalla: se sube el campo para que la web de muestra siga a la vista.
  const keepPreviewVisible = () => {
    if (window.matchMedia("(max-width: 63.99rem)").matches) {
      window.setTimeout(() => form.current?.scrollIntoView({ block: "start" }), 250);
    }
  };

  return (
    <form
      ref={form}
      className="scroll-mt-4"
      onSubmit={(event) => {
        event.preventDefault();
        (document.activeElement as HTMLElement | null)?.blur();
      }}
    >
      <label htmlFor="negocio" className="block text-lg font-bold">
        {content.hero.nameLabel}
      </label>
      <input
        id="negocio"
        name="negocio"
        type="text"
        value={name}
        maxLength={40}
        autoComplete="organization"
        autoCapitalize="words"
        enterKeyHint="done"
        onFocus={keepPreviewVisible}
        onChange={(event) => setName(event.target.value)}
        className="mt-2 h-14 w-full rounded-[0.875rem] bg-white px-4 text-xl font-semibold text-espresso caret-terracota focus-visible:outline-ambar"
      />
      <fieldset className="mt-4 min-w-0">
        <legend className="sr-only">{content.hero.tradeLabel}</legend>
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          {trades.map((trade) => (
            <label
              key={trade.id}
              className="relative flex min-h-11 shrink-0 cursor-pointer items-center rounded-[0.875rem] bg-terracota-oscuro px-3.5 font-semibold transition-colors has-checked:bg-white has-checked:text-terracota-oscuro has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ambar"
            >
              <input
                type="radio"
                name="rubro"
                value={trade.id}
                checked={tradeId === trade.id}
                onChange={() => setTradeId(trade.id)}
                className="sr-only"
              />
              {trade.label}
            </label>
          ))}
        </div>
      </fieldset>
    </form>
  );
}
