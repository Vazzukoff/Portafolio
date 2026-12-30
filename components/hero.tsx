import { content } from "@/content";
import { site } from "@/content/site";
import { MiniSite } from "./mini-site";
import { NameForm } from "./name-form";
import { WhatsAppButton } from "./whatsapp-button";

const links = [
  { href: "#metodo", label: "Cómo trabajo" },
  { href: "#casos", label: "Casos" },
  { href: "#google-e-ia", label: "Google e IA" },
  { href: "#preguntas", label: "Preguntas" },
];

export function Hero() {
  const { title, text } = content.hero;
  return (
    <div className="overflow-hidden bg-terracota text-white">
      <header className="wrap flex min-h-16 items-center justify-between gap-6 pt-2 md:min-h-20">
        <a href="#inicio" className="flex min-h-11 items-center font-title text-xl font-extrabold tracking-tight">
          {site.name}
        </a>
        <nav aria-label="Secciones" className="hidden lg:block">
          <ul className="flex gap-8 font-semibold">
            {links.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="flex min-h-11 items-center underline-offset-8 hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contacto" className="flex min-h-11 items-center font-bold underline underline-offset-4 lg:hidden">
          Contacto
        </a>
      </header>

      <section
        id="inicio"
        aria-labelledby="inicio-titulo"
        className="wrap grid grid-cols-1 gap-8 pt-6 lg:grid-cols-[1.6fr_1fr] lg:gap-14 lg:pt-8"
      >
        <div className="min-w-0 lg:pb-16">
          <h1 id="inicio-titulo" className="text-[clamp(2.6rem,12.4vw,3.5rem)] md:text-7xl lg:text-[clamp(3rem,4.9vw,4.4rem)] lg:whitespace-nowrap">
            <span className="block">{title[0]}</span>{" "}
            <span className="block text-ambar">{title[1]}</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-snug md:text-xl md:leading-normal">{text}</p>
          <div className="mt-7 max-w-[40rem]">
            <NameForm />
          </div>
          <WhatsAppButton tone="ambar" className="mt-7 max-lg:hidden" />
        </div>
        {/* El celular sobresale por abajo a propósito: la franja lo recorta. */}
        <div className="mx-auto aspect-[390/660] min-h-0 w-[min(19.5rem,82vw)] lg:aspect-auto lg:h-0 lg:w-full lg:max-w-[21rem]">
          <div className="lg:rotate-3">
            <MiniSite animated />
          </div>
        </div>
      </section>
    </div>
  );
}
