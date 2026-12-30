import { content } from "@/content";

export function Faq() {
  const { title, items } = content.faq;
  return (
    <section id="preguntas" aria-labelledby="preguntas-titulo" className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <h2 id="preguntas-titulo" className="text-4xl md:text-5xl">
        {title}
      </h2>
      <div className="border-t-2 border-espresso">
        {items.map(({ question, answer }) => (
          <details key={question} className="faq-item border-b border-borde">
            <summary className="flex min-h-16 items-center justify-between gap-6 py-4 text-lg leading-snug font-bold md:text-xl">
              {question}
              <span aria-hidden="true" className="faq-sign shrink-0 text-3xl leading-none font-normal text-terracota">
                +
              </span>
            </summary>
            <p className="max-w-2xl pb-6 text-lg leading-normal text-cafe">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
