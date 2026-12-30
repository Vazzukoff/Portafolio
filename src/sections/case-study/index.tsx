import { m } from 'motion/react';
import { HiArrowUpRight } from 'react-icons/hi2';
import { fadeUpVariants, revealOnView, scaleInVariants, staggerVariants } from '@/animations/variants';
import Section from '@/components/section';
import SectionHeader from '@/components/section.header';
import BrowserFrame from '@/components/ui/browser.frame';
import ButtonLink from '@/components/ui/button.link';
import { featuredProject as project } from '@/data/project.data';

/** Prueba social: un proyecto real ya publicado. */
export default function CaseStudy() {
  const host = new URL(project.url).host.replace(/^www\./, '');
  const { desktop, mobile } = project.screenshots;

  return (
    <Section id="caso" labelledBy="caso-title">
      <SectionHeader id="caso-title" eyebrow="Proyecto real" title="Ya en línea y" highlight="recibiendo contactos" />

      <m.article
        variants={scaleInVariants}
        {...revealOnView}
        aria-label={project.title}
        className="card mt-12 grid grid-cols-1 overflow-hidden lg:grid-cols-2"
      >
        <div className="flex items-center bg-arena/70 px-6 pb-14 pt-6 sm:px-10 sm:pb-16 sm:pt-10">
          <div className="relative w-full">
            <BrowserFrame url={host}>
              <img
                src={desktop.src}
                srcSet={desktop.srcSet}
                sizes="(min-width: 1152px) 500px, (min-width: 1024px) 42vw, 86vw"
                width={desktop.width}
                height={desktop.height}
                alt={desktop.alt}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </BrowserFrame>
            <img
              src={mobile.src}
              srcSet={mobile.srcSet}
              sizes="120px"
              width={mobile.width}
              height={mobile.height}
              alt={mobile.alt}
              loading="lazy"
              decoding="async"
              className="absolute -bottom-10 -right-2 w-[24%] max-w-[120px] rounded-2xl border-4 border-espresso shadow-calida sm:-right-4"
            />
          </div>
        </div>

        <m.div variants={staggerVariants} {...revealOnView} className="p-7 sm:p-10">
          <m.p variants={fadeUpVariants} className="text-sm font-semibold text-terracota">
            {project.category}
          </m.p>
          <m.h3 variants={fadeUpVariants} className="mt-2 font-title text-3xl font-semibold">
            {project.title}
          </m.h3>
          <m.p variants={fadeUpVariants} className="mt-4 leading-relaxed text-cafe">
            {project.description}
          </m.p>

          <m.ul variants={staggerVariants} className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="Resultados">
            {project.results.map((result) => (
              <m.li key={result.value} variants={fadeUpVariants} className="rounded-2xl bg-salvia-suave p-4">
                <p className="font-title text-xl font-semibold leading-tight text-salvia">{result.value}</p>
                <p className="mt-1 text-xs leading-snug text-cafe">{result.label}</p>
              </m.li>
            ))}
          </m.ul>

          {project.testimonial && (
            <m.figure variants={fadeUpVariants} className="mt-7 rounded-2xl border border-borde p-5">
              <blockquote className="font-title text-lg italic leading-snug">“{project.testimonial.quote}”</blockquote>
              <figcaption className="mt-3 text-sm text-cafe">
                {project.testimonial.author}
                {project.testimonial.role ? `, ${project.testimonial.role}` : ''} · {project.title}
              </figcaption>
            </m.figure>
          )}

          <m.div variants={fadeUpVariants} className="mt-7">
            <ButtonLink href={project.url} external variant="secondary" className="group">
              Ver el sitio en vivo
              <HiArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </ButtonLink>
          </m.div>
        </m.div>
      </m.article>
    </Section>
  );
}
