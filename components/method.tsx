import type { ReactNode } from "react";
import { content } from "@/content";
import { CheckIcon } from "./icons";
import { MiniSite } from "./mini-site";
import { Phone } from "./phone";
import styles from "./phone.module.css";

function Notes() {
  return (
    <div className={styles.phone}>
      <div className={styles.sheet}>
        <p>Sobre tu negocio</p>
        <ul>
          {content.method.notes.map((note) => (
            <li key={note}>
              <CheckIcon />
              {note}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Draft() {
  return (
    <Phone>
      <div className={styles.draft}>
        {Array.from({ length: 7 }, (_, index) => (
          <i key={index} />
        ))}
      </div>
    </Phone>
  );
}

function InHand() {
  return (
    <div className="relative">
      <div className="rotate-6">
        <MiniSite />
      </div>
      <p className="absolute -left-3 top-[74%] w-max max-w-[9.5rem] -rotate-3 rounded-2xl rounded-bl-none bg-terracota px-4 py-3 font-title text-lg leading-tight font-extrabold text-white lg:-left-8 lg:max-w-[11rem] lg:text-xl">
        {content.method.bubble}
      </p>
    </div>
  );
}

const visuals: ReactNode[] = [<Notes key="notas" />, <Draft key="boceto" />, <MiniSite key="web" online />, <InHand key="mano" />];

/** El método como una sola historia: de los apuntes a la web en la mano del cliente. */
export function Method() {
  const { title, text, steps, closing } = content.method;
  return (
    <section id="metodo" aria-labelledby="metodo-titulo" className="wrap py-20 md:py-28">
      <h2 id="metodo-titulo" className="max-w-3xl text-4xl md:text-6xl">
        {title}
      </h2>
      <p className="mt-5 max-w-xl text-lg text-cafe md:text-xl">{text}</p>

      <ol className="mt-14 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-4 lg:gap-10">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)] items-center gap-7 md:grid-cols-[12rem_minmax(0,26rem)] lg:grid-cols-1 lg:grid-rows-[1fr_auto] lg:content-end lg:items-end lg:gap-8"
          >
            <div className="w-full lg:max-w-[13.5rem]">{visuals[index]}</div>
            <div className="lg:min-h-52">
              <h3 className="text-2xl md:text-[1.7rem]">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-2.5 leading-normal text-cafe">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-x-16 gap-y-3 border-t-4 border-terracota pt-8 md:grid-cols-[1fr_1.6fr] lg:mt-10">
        <h3 className="text-3xl">{closing.title}</h3>
        <p className="max-w-2xl text-lg md:text-xl">{closing.text}</p>
      </div>
    </section>
  );
}
