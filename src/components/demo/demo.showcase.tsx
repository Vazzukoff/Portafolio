import { m, type Variants } from 'motion/react';
import { HiOutlineShoppingBag } from 'react-icons/hi2';
import { EASE_OUT, revealOnView, scaleInVariants, staggerVariants } from '@/animations/variants';
import BrowserFrame from '@/components/ui/browser.frame';
import Plate from '@/components/ui/plate';
import { demoRestaurant, formatPrice, sampleOrder, sampleOrderTotal } from '@/data/demo.data';
import { paymentLabels } from '@/data/offer.data';

/** El celular con el pago entra desde la derecha, un poco después que la web. */
const phoneVariants: Variants = {
  hidden: { opacity: 0, x: 48, y: 24 },
  visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.9, ease: EASE_OUT, delay: 0.25 } },
};

/** Web de un restaurante de ejemplo en computadora, con el pago abierto en el celular. */
export default function DemoShowcase() {
  const { name, domain, dishes, url } = demoRestaurant;

  return (
    <m.div
      variants={staggerVariants}
      {...revealOnView}
      role="img"
      aria-label={`Página de ejemplo del restaurante ${name}: carta con fotos y precios, y el pago del pedido en el celular`}
      className="relative pb-10 sm:pb-16"
    >
      <span className="absolute -top-3 left-6 z-10 rounded-full bg-espresso px-3 py-1 text-xs font-semibold text-crema">
        {url ? 'Restaurante de demostración' : 'Ejemplo de diseño'}
      </span>

      <m.div variants={scaleInVariants}>
        <BrowserFrame url={domain}>
          <div className="flex items-center justify-between px-5 py-3">
            <span className="font-title text-lg font-semibold">{name}</span>
            <span className="hidden gap-5 text-xs text-cafe sm:flex">
              <span>Carta</span>
              <span>Nosotros</span>
              <span>Ubicación</span>
            </span>
            <span className="relative grid size-9 place-items-center rounded-full bg-arena">
              <HiOutlineShoppingBag className="size-4" />
              <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-terracota text-[10px] font-bold text-white">
                {sampleOrder.length}
              </span>
            </span>
          </div>

          <div className="mx-4 rounded-2xl bg-[linear-gradient(120deg,#7C2D12,#C2410C_55%,#F59E0B)] p-6 text-white sm:p-8">
            <p className="font-title text-2xl font-semibold leading-tight sm:text-3xl">
              Sabor criollo,
              <br />
              directo a tu mesa
            </p>
            <span className="mt-4 inline-block rounded-full bg-white px-4 py-2 text-xs font-semibold text-terracota">
              Ver la carta
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-4">
            {dishes.map((dish) => (
              <div key={dish.name} className="rounded-2xl border border-borde p-3 text-center">
                <Plate colors={dish.colors} className="mx-auto size-16" />
                <p className="mt-2 text-xs font-semibold">{dish.shortName}</p>
                <p className="text-xs text-terracota">{formatPrice(dish.price, false)}</p>
              </div>
            ))}
          </div>
        </BrowserFrame>
      </m.div>

      <m.div
        variants={phoneVariants}
        className="absolute -bottom-2 right-2 w-[58%] max-w-[210px] rounded-[2rem] bg-espresso p-1.5 shadow-calida sm:right-[-4%] sm:w-[44%]"
      >
        <div className="rounded-[1.6rem] bg-white p-3.5 sm:p-4">
          <p className="font-title text-base font-semibold">Tu pedido</p>
          <div className="mt-2 space-y-1.5 text-[11px] text-cafe sm:text-xs">
            {sampleOrder.map((dish) => (
              <p key={dish.name} className="flex justify-between gap-2 whitespace-nowrap">
                <span>{dish.shortName} ×1</span>
                <span>{formatPrice(dish.price, false)}</span>
              </p>
            ))}
          </div>
          <p className="mt-2 flex justify-between border-t border-borde pt-2 text-xs font-semibold">
            <span>Total</span>
            <span>{formatPrice(sampleOrderTotal)}</span>
          </p>
          <p className="mt-3 text-[11px] font-medium text-cafe">Paga con</p>
          <div
            className="mt-1.5 grid gap-1 text-center text-[10px] font-semibold sm:text-[11px]"
            style={{ gridTemplateColumns: `repeat(${paymentLabels.length}, minmax(0, 1fr))` }}
          >
            {paymentLabels.map((label, index) => (
              <span
                key={label}
                className={`truncate rounded-lg py-1.5 ${
                  index === 0 ? 'border-2 border-terracota bg-terracota-suave' : 'border border-borde'
                }`}
              >
                {label}
              </span>
            ))}
          </div>
          <span className="mt-3 block rounded-xl bg-terracota py-2 text-center text-xs font-semibold text-white">
            Pagar {formatPrice(sampleOrderTotal)}
          </span>
        </div>
      </m.div>
    </m.div>
  );
}
