"use client";

import type { CSSProperties } from "react";
import { useBusiness } from "./business";
import { LockIcon } from "./icons";
import { Phone } from "./phone";
import { TradeArt } from "./trade-art";
import styles from "./phone.module.css";

const SAMPLE_NAME = "Tu negocio";

/** Tamaño del nombre según su palabra más larga, para que entre siempre en la pantalla. */
function nameSize(name: string) {
  const longestWord = Math.max(...name.split(" ").map((word) => word.length));
  const limit = name.length > 26 ? 10 : name.length > 16 ? 12.5 : 16;
  return `${Math.max(6, Math.min(limit, 88 / (longestWord * 0.64)))}cqw`;
}

interface MiniSiteProps {
  /** Arma la web por partes al aparecer y al cambiar de rubro. */
  animated?: boolean;
  /** Muestra la barra de dirección del navegador. */
  online?: boolean;
}

/** Web de muestra con el nombre y el rubro que escribió el visitante. */
export function MiniSite({ animated = false, online = false }: MiniSiteProps) {
  const { typedName, trade } = useBusiness();
  const name = typedName || SAMPLE_NAME;
  const { bg, ink, accent, onAccent, soft } = trade.colors;
  const colors = { "--bg": bg, "--ink": ink, "--accent": accent, "--on-accent": onAccent, "--soft": soft } as CSSProperties;

  return (
    <div role="img" aria-label={`Web de muestra para ${name}, vista en un celular`}>
      <Phone>
        <div key={trade.id} style={colors} className={`${styles.site} ${animated ? styles.build : ""}`}>
          <div className={styles.bar}>
            <span>{name}</span>
            <i className={styles.menu} />
          </div>
          <TradeArt trade={trade.id} className={styles.art} />
          <p className={`${styles.name} ${styles[trade.face]}`} style={{ fontSize: nameSize(name) }}>
            {name}
          </p>
          <p className={styles.line}>{trade.line}</p>
          <span className={styles.action}>{trade.button}</span>
          <div className={styles.list}>
            {trade.sections.map((section) => (
              <div key={section} className={styles.row}>
                <i className={styles.thumb} />
                {section}
              </div>
            ))}
          </div>
        </div>
        {online && (
          <div className={styles.address}>
            <LockIcon />
            Ya está en internet
          </div>
        )}
      </Phone>
    </div>
  );
}
