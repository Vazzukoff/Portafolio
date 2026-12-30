import { content } from "@/content";

/** El mismo color une cada parte de la pregunta con lo que la web debe responder. */
const marks = ["bg-terracota-suave", "bg-salvia-suave", "bg-[#cfe3f7]"];

export function Search() {
  const { title, text, question, questionCaption, answers, places, honest } = content.search;
  return (
    <section id="google-e-ia" aria-labelledby="google-titulo" className="bg-ambar">
      <div className="wrap py-20 md:py-28">
        <h2 id="google-titulo" className="max-w-3xl text-4xl md:text-6xl">
          {title}
        </h2>
        <p className="mt-5 max-w-2xl text-lg md:text-xl">{text}</p>

        <figure className="mt-12 md:mt-16">
          <blockquote className="rounded-[1.75rem] bg-white px-6 py-7 font-title text-[1.7rem] leading-[1.45] font-bold tracking-tight md:px-10 md:py-9 md:text-[2.6rem]">
            {question.map((part) =>
              part.mark === undefined ? (
                part.text
              ) : (
                <mark key={part.text} className={`rounded-md box-decoration-clone px-1.5 md:whitespace-nowrap py-0.5 text-espresso ${marks[part.mark]}`}>
                  {part.text}
                </mark>
              ),
            )}
          </blockquote>
          <figcaption className="mt-8 text-lg font-semibold">{questionCaption}</figcaption>
          <dl className="mt-4 grid gap-6 md:grid-cols-3 md:gap-10">
            {answers.map(({ label, text: answer }, index) => (
              <div key={label}>
                <dt className={`inline-block rounded-md px-2 py-0.5 font-title text-xl font-bold ${marks[index]}`}>{label}</dt>
                <dd className="mt-2 leading-normal">{answer}</dd>
              </div>
            ))}
          </dl>
        </figure>

        <div className="mt-16 grid gap-10 border-t-4 border-espresso pt-10 md:grid-cols-2 md:gap-16">
          {places.map((place) => (
            <div key={place.title}>
              <h3 className="text-2xl md:text-3xl">{place.title}</h3>
              <p className="mt-3 text-lg leading-normal">{place.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-espresso px-6 py-8 text-white md:px-10 md:py-10">
          <h3 className="text-2xl md:text-3xl">{honest.title}</h3>
          <p className="mt-3 max-w-3xl text-lg leading-normal">{honest.text}</p>
        </div>
      </div>
    </section>
  );
}
