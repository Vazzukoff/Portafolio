export default function Footer() {
  return (
    <footer className="border-t border-borde px-4 pb-28 pt-10 md:px-8 md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center text-sm text-cafe sm:flex-row sm:text-left">
        <p>
          <span className="font-title font-semibold text-espresso">Sebastián Vallejo</span> · Páginas web para restaurantes
        </p>
        <p>
          © {new Date().getFullYear()} ·{' '}
          <a href="#inicio" className="rounded transition-colors hover:text-terracota">
            Volver arriba
          </a>
        </p>
      </div>
    </footer>
  );
}
